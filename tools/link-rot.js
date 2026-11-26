#!/usr/bin/env node
'use strict';

// External link rot scanner. Manual, opt-in, network-dependent.
// Deliberately NOT wired into CI: a network gate is flaky and teaches people
// to ignore red builds. Run it once per maintenance round instead.
//
//   node tools/link-rot.js            # report, exit 0
//   node tools/link-rot.js --strict   # exit 1 when anything looks dead
//   node tools/link-rot.js --json     # machine-readable output

const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TIMEOUT_MS = 15000;
const CONCURRENCY = 8;
const UA = 'Mozilla/5.0 (compatible; the-art-of-command-line link-rot/1.0)';
const RETRYABLE = new Set([429, 503]);
const SOFT_BLOCK = new Set([401, 403, 429, 451]);
const GET_FALLBACK = new Set([400, 403, 405, 406, 501]);

function trackedMarkdown() {
  const out = execFileSync('git', ['ls-files', '-z', '*.md'], { cwd: ROOT, encoding: 'utf8' });
  return out.split('\0').filter(Boolean);
}

// Markdown link target after "](" keeps balanced parentheses, so
// .../Perf_(Linux) is captured whole instead of being truncated.
function extractTargets(text, push) {
  let i = 0;
  while ((i = text.indexOf('](', i)) !== -1) {
    let j = i + 2;
    while (text[j] === ' ' || text[j] === '\t') j++;
    if (text[j] === '<') j++;
    let depth = 0;
    let out = '';
    while (j < text.length) {
      const ch = text[j];
      if (/\s/.test(ch) || ch === '>') break;
      if (ch === '(') depth++;
      if (ch === ')') {
        if (depth === 0) break;
        depth--;
      }
      out += ch;
      j++;
    }
    push(out);
    i += 2;
  }
}

function collect() {
  const seen = new Map();
  for (const file of trackedMarkdown()) {
    const text = execFileSync('git', ['show', `:${file}`], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 32 * 1024 * 1024,
    });
    extractTargets(text, (raw) => {
      const url = raw.replace(/[.,;]+$/, '');
      if (!/^https?:\/\//i.test(url)) return;
      if (!seen.has(url)) seen.set(url, new Set());
      seen.get(url).add(file.split(path.sep).join('/'));
    });
  }
  return seen;
}

async function probe(url) {
  const attempt = async (method, headers) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(url, { method, redirect: 'follow', headers, signal: ctrl.signal });
      if (method === 'GET' && res.body) res.body.cancel().catch(() => {});
      return res;
    } finally {
      clearTimeout(timer);
    }
  };

  const base = { 'User-Agent': UA, Accept: '*/*' };
  try {
    let res = await attempt('HEAD', base);
    if (GET_FALLBACK.has(res.status)) {
      res = await attempt('GET', { ...base, Range: 'bytes=0-2048' });
    }
    if (RETRYABLE.has(res.status)) {
      await new Promise((r) => setTimeout(r, 1500));
      res = await attempt('GET', { ...base, Range: 'bytes=0-2048' });
    }
    return { url, status: res.status, kind: classify(res.status) };
  } catch (err) {
    const code = err.cause && err.cause.code ? err.cause.code : err.name;
    return { url, status: 'ERR', code, kind: 'unreachable' };
  }
}

function classify(status) {
  if (status >= 500) return 'server-error';
  if (status === 404 || status === 410) return 'dead';
  if (SOFT_BLOCK.has(status)) return 'blocked';
  if (status >= 400) return 'dead';
  return 'ok';
}

async function pool(urls, worker) {
  const out = [];
  let next = 0;
  const runners = Array.from({ length: Math.min(CONCURRENCY, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      out.push(await worker(url));
      await new Promise((r) => setTimeout(r, 50));
    }
  });
  await Promise.all(runners);
  return out;
}

function report(results, byUrl, asJson) {
  const bad = results.filter((r) => r.kind === 'dead' || r.kind === 'server-error' || r.kind === 'unreachable');
  const blocked = results.filter((r) => r.kind === 'blocked');

  if (asJson) {
    console.log(JSON.stringify({ total: results.length, bad, blocked }, null, 2));
    return bad.length;
  }

  console.log(`checked ${results.length} external URLs · dead/unreachable ${bad.length} · blocked ${blocked.length}`);
  for (const r of bad) {
    const where = [...(byUrl.get(r.url) || [])].join(', ');
    const detail = r.status === 'ERR' ? r.code : `HTTP ${r.status}`;
    console.log(`  DEAD  ${detail.padEnd(10)} ${r.url}\n        in: ${where}`);
  }
  return bad.length;
}

async function main() {
  const args = process.argv.slice(2);
  const strict = args.includes('--strict');
  const asJson = args.includes('--json');

  const byUrl = collect();
  const results = await pool([...byUrl.keys()], probe);
  const badCount = report(results, byUrl, asJson);

  if (strict && badCount > 0) process.exit(1);
}

main().catch((err) => {
  console.error(`link-rot failed: ${err.message}`);
  process.exit(2);
});
