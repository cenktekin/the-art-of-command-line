# Fork notes

This repository is a mirror fork of
[jlevy/the-art-of-command-line](https://github.com/jlevy/the-art-of-command-line)
("Master the command line, in one page").

## What this fork is

A pinned, read-only mirror of the upstream guide. The content is upstream's work;
this fork adds only infrastructure files that do not change the guide's text.

## Upstream status (verified 2026-11-09)

| Item | Value |
|------|-------|
| Upstream default branch | `master` |
| Upstream HEAD | `6b50745` — 2023-07-12 |
| Fork HEAD | `b16107b` (2 local commits ahead) |
| Divergence | `2` ahead / `0` behind |
| Upstream `LICENSE` file | none (license declared in `README.md` only) |

The upstream repository has not received a commit on `master` since 2023-07-12 —
still true as of 2026-11-09, roughly 19 months later. This fork is **at parity, not
behind**. Earlier audit notes described the fork as "3+ years stale"; the accurate
statement is that upstream itself is dormant. Upstream's `pushed_at` shows 2024-06-25,
but that push was to the `jlevy-patch-1` branch, not `master`.

## Local additions (all content-neutral)

| File | Why |
|------|-----|
| `LICENSE` | `README.md` declares CC BY-SA 4.0 but no license file existed. |
| `.gitattributes` | Pins `eol=lf` so line endings stay stable across platforms. |
| `.gitignore` | Keeps local notes and archives out of a public repository. |
| `tools/check.js` | Offline gate: relative links, code-fence balance, path/secret scan. |
| `tools/link-rot.js` | Manual external-link liveness scan. Never wired into CI. |
| `.github/workflows/ci.yml` | Runs the gate above on every push. |
| `FORK-NOTES.md` | This file. |

## Attribution

The guide text is the work of Joshua Levy and
[the upstream contributors](https://github.com/jlevy/the-art-of-command-line/graphs/contributors),
licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
See `AUTHORS.md` for the upstream contributor list.

## What this fork deliberately does not do

- **No upstream content edits.** Typo fixes, new sections and translations belong
  upstream as pull requests; local divergence here would turn every future sync into a
  conflict.
- **No upstream pull requests (decided 2026-11-09).** Three concrete upstream defects
  are documented below instead of filed. Upstream has taken no `master` commit in
  ~19 months and carries 256 open issues, so a PR would sit unreviewed; see
  "Upstream contribution candidates".
- **No project-management docs.** There is no build, no runtime and no dependency
  surface, so tracker/changelog/state files would be empty ceremony.

## Upstream contribution candidates (documented, not filed)

Found by the 2026-11-09 external link scan (`node tools/link-rot.js`). Kept here so a
PR can be opened later with one command if upstream wakes up.

| # | Defect | Evidence | Scope |
|---|--------|----------|-------|
| 1 | `sar` link host is dead (DNS gone, TLS cert invalid) | `http://sebastien.godard.pagesperso-orange.fr/` → ENOTFOUND; successor is `https://github.com/sysstat/sysstat` | 18 files × 2 occurrences |
| 2 | `dtach` repository moved/deleted | `https://github.com/bogner/dtach` → 404; live fork is `https://github.com/crigler/dtach` | 11 files |
| 3 | Typo host `stackoverflow.cmm` | `README-fr.md:398` → ENOTFOUND; should be `stackoverflow.com` | 1 file |
| 4 | Missing `LICENSE` file though `README.md:624` declares CC BY-SA 4.0 | GitHub license API on upstream → `license: null`, 404 | repo root |
| 5 | `README-sl.md` double-paren link (fixed here only) | line 229 opens the link with two `(` before the `shyaml` URL | 1 file |

Not defects: five `https://github.com/<user>` 404s in `AUTHORS.md` are deleted accounts
of past contributors. The generated file should not be hand-edited.

## Sync procedure

```sh
git fetch upstream
git log --oneline master..upstream/master        # expect: empty today
git merge --ff-only upstream/master
```

If the merge is **not** a fast-forward, stop: upstream history was rewritten or local
commits exist. Decide between `git rebase upstream/master` and dropping the local
commits; do not force-push over a public fork without inspecting what would be lost.

Local additions are content-neutral, so an upstream fast-forward should never conflict.
If one does, the conflict is a signal that upstream added a file this fork also owns
(`LICENSE`, `.gitignore`, `FORK-NOTES.md`) — resolve by keeping upstream's version and
re-documenting the local need in this file.

## Checks

```sh
node tools/check.js        # offline gate — every push and CI
node tools/link-rot.js     # external link rot — manual, per maintenance round
```

`tools/check.js` is the gate. Zero dependencies, zero network. It fails on: a relative
link or image pointing at a missing file, an unbalanced code fence, invalid UTF-8, and
any committed absolute developer path, credential or note identifier. External
(http/https) links are not fetched — remote rot cannot be judged deterministically from
a CI run, and a flaky network gate teaches people to ignore the gate.

`tools/link-rot.js` covers that blind spot without touching CI. It resolves every
external URL in the tracked markdown (550 as of 2026-11-09) and reports dead hosts and
404s with the files they appear in. `--strict` exits non-zero; `--json` emits
machine-readable output. It is expected to report `blocked` entries (401/403/429) for
sites that reject scripted clients — those are not failures.

## Turkish translation (landed 2026-11-26)

`README-tr.md` **is carried in this fork** rather than filed upstream. Rationale:
19 translations exist upstream and Turkish was not one of them, which makes it this
fork's only real value-add; upstream has been dormant since 2023-07-12, so an upstream
PR would stall, while the sync-conflict risk that normally argues against local content
is close to zero against a branch that never moves.

Rules it was written under: commands and examples stay byte-identical to `README.md`;
only prose is translated; code-block content — including comments inside code blocks —
is copied verbatim; a `[Türkçe](README-tr.md)` entry was added to the language list at
the top of `README.md`.

Verification (2026-11-26): 20/20 code blocks identical, 506/506 inline code spans
present, 16/16 headings, 234/234 top-level bullets, 83/83 URLs, 14/14 table-of-contents
anchors resolve. `node tools/check.js` reports 0 problems across 28 files.

This is the single sanctioned exception to "no content edits" above.
