🌍
*[Čeština](README-cs.md) ∙ [Deutsch](README-de.md) ∙ [Ελληνικά](README-el.md) ∙ [English](README.md) ∙ [Español](README-es.md) ∙ [Français](README-fr.md) ∙ [Indonesia](README-id.md) ∙ [Italiano](README-it.md) ∙ [日本語](README-ja.md) ∙ [한국어](README-ko.md) ∙ [polski](README-pl.md) ∙ [Português](README-pt.md) ∙ [Română](README-ro.md) ∙ [Русский](README-ru.md) ∙ [Slovenščina](README-sl.md) ∙ [Türkçe](README-tr.md) ∙ [Українська](README-uk.md) ∙ [简体中文](README-zh.md) ∙ [繁體中文](README-zh-Hant.md)*


# The Art of Command Line

*Not: Bunu gözden geçirmeyi planlıyorum ve bunu daha kapsamlı bir rehbere genişletmeye yardımcı olacak yeni bir ortak yazar arıyorum. Çok popüler olsa da daha geniş ve biraz daha derin olabilirdi. Yazmayı seviyorsanız, bu konuda uzman olmaya yakınsanız ve yardım etmeyi düşünürseniz, lütfen josh (0x40) holloway.com adresine bir not bırakın. –[jlevy](https://github.com/jlevy), [Holloway](https://www.holloway.com). Teşekkürler!*

- [Meta](#meta)
- [Temel Bilgiler](#temel-bilgiler)
- [Günlük Kullanım](#günlük-kullanım)
- [Dosyaları ve Verileri İşleme](#dosyaları-ve-verileri-işleme)
- [Sistem Hata Ayıklama](#sistem-hata-ayıklama)
- [Tek Satırlıklar](#tek-satırlıklar)
- [Az Bilinen Ama Faydalı](#az-bilinen-ama-faydalı)
- [Yalnızca macOS](#yalnızca-macos)
- [Yalnızca Windows](#yalnızca-windows)
- [Daha Fazla Kaynak](#daha-fazla-kaynak)
- [Sorumluluk Reddi](#sorumluluk-reddi)


![curl -s 'https://raw.githubusercontent.com/jlevy/the-art-of-command-line/master/README.md' | egrep -o '`\w+`' | tr -d '`' | cowsay -W50](cowsay.png)

Komut satırında akıcılık, çoğu zaman ihmal edilen ya da gizemli sayılan bir beceridir; ancak bir mühendis olarak esnekliğinizi ve üretkenliğinizi hem bariz hem de ince yollarla artırır. Bu, Linux üzerinde çalışırken faydalı bulduğumuz komut satırı kullanımına dair not ve ipuçlarından bir seçkidir. Bazı ipuçları temeldir, bazıları ise oldukça spesifik, sofistike ya da az bilinir. Bu sayfa uzun değil; ama buradaki tüm maddeleri kullanabiliyor ve hatırlayabiliyorsanız, çok şey biliyorsunuz demektir.

Bu çalışma [birçok yazar ve çevirmenin](AUTHORS.md) eseridir.
Bunun bir kısmı
[başlangıçta](http://www.quora.com/What-are-some-lesser-known-but-useful-Unix-commands)
[şurada](http://www.quora.com/What-are-the-most-useful-Swiss-army-knife-one-liners-on-Unix)
[Quora](http://www.quora.com/What-are-some-time-saving-tips-that-every-Linux-user-should-know)'da
yayınlandı, ancak o zamandan beri GitHub'a taşındı; burada orijinal yazardan daha yetenekli insanlar sayısız iyileştirme yaptı.
Komut satırıyla ilgili bir sorunuz varsa [**lütfen bir soru gönderin**](https://airtable.com/shrzMhx00YiIVAWJg). Bir hata ya da daha iyi olabilecek bir şey görürseniz [**lütfen katkıda bulunun**](/CONTRIBUTING.md)!

## Meta

Kapsam:

- Bu rehber hem yeni başlayanlar hem de deneyimli kullanıcılar içindir. Hedefler *genişlik* (önemli olan her şey), *belirginlik* (en yaygın durum için somut örnekler vermek) ve *kısalık*tır (zorunlu olmayan şeylerden ya da başka yerde kolayca bulabileceğiniz konu dışı sapmalardan kaçınmak). Her ipucu bir durumda gereklidir ya da alternatiflere kıyasla zamandan önemli ölçüde tasarruf sağlar.
- Bu rehber Linux için yazılmıştır; "[Yalnızca macOS](#yalnızca-macos)" ve "[Yalnızca Windows](#yalnızca-windows)" bölümleri hariç. Diğer maddelerin çoğu diğer Unix sistemlerinde veya macOS'ta (hatta Cygwin'de) geçerlidir ya da kurulabilir.
- Odak, etkileşimli Bash'tir; ancak birçok ipucu diğer kabuklar ve genel Bash betikleme (scripting) için de geçerlidir.
- Hem "standart" Unix komutlarını hem de özel paket kurulumu gerektiren komutları içerir -- yeterince önemli oldukları ve dahil edilmeyi hak ettikleri sürece.

Notlar:

- Tek sayfada tutmak için içerik zımnen referansla dahil edilmiştir. Fikri veya aranacak komutu öğrendikten sonra ayrıntıları başka yerde araştıracak kadar akıllısınız. Yeni programlar kurmak için (uygun olanı) `apt`, `yum`, `dnf`, `pacman`, `pip` veya `brew` kullanın.
- Komutların, seçeneklerin, boru hatlarının (pipe) vb. ne yaptığına dair faydalı bir dökümü için [Explainshell](http://explainshell.com/) kullanın.


## Temel Bilgiler

- Temel Bash öğrenin. Hatta `man bash` yazın ve en azından tümünü gözden geçirin; izlemesi oldukça kolaydır ve o kadar da uzun değildir. Alternatif kabuklar güzel olabilir, ama Bash güçlüdür ve her zaman mevcuttur (*yalnızca* zsh, fish vb. öğrenmek, kendi dizüstü bilgisayarınızda cazip gelse de, mevcut sunucuları kullanmak gibi birçok durumda sizi kısıtlar).

- En az bir metin tabanlı düzenleyiciyi iyi öğrenin. `nano` düzenleyici, temel düzenleme (açma, düzenleme, kaydetme, arama) için en basit olanlardan biridir. Ancak bir metin terminalindeki güçlü kullanıcı için Vim'in (`vi`) yerini dolduracak bir şey yoktur; öğrenmesi zor ama saygın, hızlı ve tam donanımlı bir düzenleyicidir. Birçok kişi, özellikle daha büyük düzenleme görevleri için klasik Emacs'i de kullanır. (Elbette, kapsamlı bir projede çalışan herhangi bir modern yazılım geliştiricisinin yalnızca saf bir metin tabanlı düzenleyici kullanması pek olası değildir; modern grafik IDE'lere ve araçlara da aşina olmalıdır.)

- Belgeleri bulma:
  - Resmî belgeleri `man` ile nasıl okuyacağınızı bilin (meraklısı için, `man man` bölüm numaralarını listeler; örneğin 1 "normal" komutlar, 5 dosyalar/gelenekler ve 8 yönetim içindir). Man sayfalarını `apropos` ile bulun.
  - Bazı komutların çalıştırılabilir dosya değil, Bash yerleşikleri (builtin) olduğunu ve bunlar hakkında `help` ve `help -d` ile yardım alabileceğinizi bilin. Bir komutun çalıştırılabilir dosya, kabuk yerleşiği mi yoksa takma ad (alias) mı olduğunu `type command` kullanarak öğrenebilirsiniz.
  - `curl cheat.sh/command`, bir kabuk komutunun nasıl kullanılacağına dair yaygın örnekler içeren kısa bir "cheat sheet" verir.

- `>` ve `<` ile çıktı ve girdi yönlendirmeyi (redirection) ve `|` ile boru hatlarını (pipe) öğrenin. `>`'in çıktı dosyasının üzerine yazdığını, `>>`'in ise eklediğini bilin. stdout ve stderr'i öğrenin.

- `*` ile (ve belki `?` ve `[`...`]` ile) dosya glob genişletmeyi, alıntılamayı (quoting) ve çift `"` ile tek `'` tırnak arasındaki farkı öğrenin. (Değişken genişletme hakkında daha fazlası için aşağıya bakın.)

- Bash iş yönetimine aşina olun: `&`, **ctrl-z**, **ctrl-c**, `jobs`, `fg`, `bg`, `kill`, vb.

- `ssh`'i ve `ssh-agent`, `ssh-add` vb. aracılığıyla parolasız kimlik doğrulamanın temellerini bilin.

- Temel dosya yönetimi: `ls` ve `ls -l` (özellikle `ls -l` çıktısındaki her sütunun ne anlama geldiğini öğrenin), `less`, `head`, `tail` ve `tail -f` (hatta daha iyisi, `less +F`), `ln` ve `ln -s` (sabit ve sembolik bağlantılar arasındaki farkları ve avantajları öğrenin), `chown`, `chmod`, `du` (disk kullanımına hızlı bir özet için: `du -hs *`). Dosya sistemi yönetimi için `df`, `mount`, `fdisk`, `mkfs`, `lsblk`. inode'un ne olduğunu öğrenin (`ls -i` veya `df -i`).

- Temel ağ yönetimi: `ip` veya `ifconfig`, `dig`, `traceroute`, `route`.

- `git` gibi bir sürüm kontrol yönetim sistemi öğrenin ve kullanın.

- Düzenli ifadeleri (regular expressions) ve `grep`/`egrep` için çeşitli bayrakları iyi bilin. `-i`, `-o`, `-v`, `-A`, `-B` ve `-C` seçenekleri bilmeye değerdir.

- Paketleri bulmak ve kurmak için `apt-get`, `yum`, `dnf` veya `pacman` (dağıtıma göre) kullanmayı öğrenin. Ve Python tabanlı komut satırı araçlarını kurmak için `pip`'e sahip olduğunuzdan emin olun (aşağıdakilerden birkaçı `pip` ile kurulması en kolay olanlardır).


## Günlük Kullanım

- Bash'te argümanları tamamlamak veya mevcut tüm komutları listelemek için **Tab**'ı ve komut geçmişinde arama yapmak için **ctrl-r**'ı kullanın (bastıktan sonra aramak için yazın, daha fazla eşleşme arasında döngü yapmak için tekrar tekrar **ctrl-r**'a basın, bulunan komutu çalıştırmak için **Enter**'a basın veya düzenlemeye izin vermek için sonucu mevcut satıra koymak üzere sağ oka basın).

- Bash'te son kelimeyi silmek için **ctrl-w** ve imlecin bulunduğu yerden satır başına kadar olan içeriği silmek için **ctrl-u** kullanın. Kelime kelime ilerlemek için **alt-b** ve **alt-f**, imleci satır başına taşımak için **ctrl-a**, imleci satır sonuna taşımak için **ctrl-e**, satır sonuna kadar silmek için **ctrl-k**, ekranı temizlemek için **ctrl-l** kullanın. Bash'teki tüm varsayılan tuş atamaları için `man readline`'a bakın. Birçoğu var. Örneğin **alt-.** önceki argümanlar arasında döner ve **alt-*** bir glob'u genişletir.


- Alternatif olarak, vi tarzı tuş atamalarını seviyorsanız `set -o vi` kullanın (geri almak için `set -o emacs`).

- Uzun komutları düzenlemek için, düzenleyicinizi ayarladıktan sonra (örneğin `export EDITOR=vim`), **ctrl-x** **ctrl-e** mevcut komutu çok satırlı düzenleme için bir düzenleyicide açar. Veya vi tarzında **escape-v**.

- Son komutları görmek için `history` kullanın. Yeniden çalıştırmak için `!n` (burada `n` komut numarasıdır) ile devam edin. Kullanabileceğiniz birçok kısaltma da vardır; muhtemelen en faydalısı son argüman için `!$` ve son komut için `!!`'dir (man sayfasındaki "HISTORY EXPANSION" bölümüne bakın). Ancak bunlar genellikle kolayca **ctrl-r** ve **alt-.** ile değiştirilebilir.

- `cd` ile ev dizininize gidin. Ev dizininize göre dosyalara `~` öneki ile erişin (örneğin `~/.bashrc`). `sh` betiklerinde ev dizinine `$HOME` olarak başvurun.

- Önceki çalışma dizinine dönmek için: `cd -`.

- Bir komutu yazarken yarıda fikrinizi değiştirirseniz, başına bir `#` eklemek ve yorum olarak girmek için **alt-#**'a basın (veya **ctrl-a**, **#**, **enter** kullanın). Daha sonra komut geçmişi aracılığıyla buna geri dönebilirsiniz.

- `xargs` (veya `parallel`) kullanın. Çok güçlüdür. Satır başına kaç öğenin yürütüleceğini (`-L`) ve paralelliği (`-P`) kontrol edebileceğinizi unutmayın. Doğru şeyi yapıp yapmayacağından emin değilseniz, önce `xargs echo` kullanın. Ayrıca `-I{}` kullanışlıdır. Örnekler:
```bash
      find . -name '*.py' | xargs grep some_function
      cat hosts | xargs -I{} ssh root@{} hostname
```

- `pstree -p`, süreç ağacının faydalı bir gösterimidir.

- Süreçleri adına göre bulmak veya sinyal göndermek için `pgrep` ve `pkill` kullanın (`-f` faydalıdır).

- Süreçlere gönderebileceğiniz çeşitli sinyalleri bilin. Örneğin, bir süreci askıya almak için `kill -STOP [pid]` kullanın. Tam liste için `man 7 signal`'a bakın

- Arka planda bir sürecin sonsuza kadar çalışmaya devam etmesini istiyorsanız `nohup` veya `disown` kullanın.

- Hangi süreçlerin dinlediğini `netstat -lntp` veya `ss -plat` (TCP için; UDP için `-u` ekleyin) ya da `lsof -iTCP -sTCP:LISTEN -P -n` (macOS'ta da çalışır) ile kontrol edin.

- Açık soketler ve dosyalar için ayrıca `lsof` ve `fuser`'a bakın.

- Sistemin ne zamandır çalıştığını bilmek için `uptime` veya `w`'ye bakın.

- Sık kullanılan komutlar için kısayollar oluşturmak üzere `alias` kullanın. Örneğin, `alias ll='ls -latr'` yeni bir `ll` takma adı oluşturur.

- Sık kullandığınız takma adları, kabuk ayarlarını ve fonksiyonları `~/.bashrc` içine kaydedin ve [giriş kabuklarının bunu okumasını sağlayın](http://superuser.com/a/183980/7106). Bu, kurulumunuzu tüm kabuk oturumlarınızda kullanılabilir kılar.

- Ortam değişkenlerinin ayarlarını ve oturum açtığınızda çalıştırılması gereken komutları `~/.bash_profile` içine koyun. Grafik ortam oturum açmalarından başlattığınız kabuklar ve `cron` işleri için ayrı yapılandırma gerekir.

- Yapılandırma dosyalarınızı (örneğin `.bashrc` ve `.bash_profile`) çeşitli bilgisayarlar arasında Git ile eşitleyin.

- Değişkenler ve dosya adları boşluk içerdiğinde dikkatli olunması gerektiğini anlayın. Bash değişkenlerinizi tırnak içine alın, örneğin `"$FOO"`. Dosya adlarını sınırlamak için null karakterleri etkinleştirmek üzere `-0` veya `-print0` seçeneklerini tercih edin, örneğin `locate -0 pattern | xargs -0 ls -al` veya `find / -print0 -type d | xargs -0 ls -al`. Bir for döngüsünde boşluk içeren dosya adları üzerinde döngü kurmak için IFS'i yalnızca yeni satır olacak şekilde `IFS=$'\n'` ile ayarlayın.

- Bash betiklerinde, hata ayıklama çıktısı için `set -x` (veya genişletilmemiş değişkenler ve yorumlar dahil ham girdiyi kaydeden `set -v` varyantını) kullanın. İyi bir gerekçeniz yoksa katı modları kullanın: Hatalarda (sıfır olmayan çıkış kodu) iptal etmek için `set -e` kullanın. Atanmamış değişken kullanımlarını yakalamak için `set -u` kullanın. Boru hatları (pipe) içindeki hatalarda da iptal etmek için `set -o pipefail`'i de düşünün (ancak bunu yaparsanız konu biraz ince olduğu için hakkında daha fazla okuma yapın). Daha karmaşık betikler için EXIT veya ERR üzerinde `trap` de kullanın. Yararlı bir alışkanlık, bir betiği şöyle başlatmaktır; bu, yaygın hataları tespit edip iptal etmesini ve bir mesaj yazdırmasını sağlar:
```bash
      set -euo pipefail
      trap "echo 'error: Script failed: see failed command above'" ERR
```

- Bash betiklerinde alt kabuklar (parantezle yazılan) komutları gruplamak için kullanışlı yollardır. Yaygın bir örnek, geçici olarak farklı bir çalışma dizinine geçmektir, örneğin
```bash
      # do something in current dir
      (cd /some/other/dir && other-command)
      # continue in original dir
```

- Bash'te birçok değişken genişletme türü olduğunu unutmayın. Bir değişkenin var olduğunu kontrol etme: `${name:?error message}`. Örneğin, bir Bash betiği tek bir argüman gerektiriyorsa, sadece `input_file=${1:?usage: $0 input_file}` yazın. Bir değişken boşsa varsayılan bir değer kullanma: `${name:-default}`. Önceki örneğe ek (isteğe bağlı) bir parametre eklemek istiyorsanız, `output_file=${2:-logfile}` gibi bir şey kullanabilirsiniz. `$2` atlanır ve dolayısıyla boş olursa, `output_file` `logfile` olarak ayarlanır. Aritmetik genişletme: `i=$(( (i + 1) % 5 ))`. Diziler: `{1..10}`. Dizeleri kırpma: `${var%suffix}` ve `${var#prefix}`. Örneğin `var=foo.pdf` ise, o zaman `echo ${var%.pdf}.txt` `foo.txt` yazdırır.

- `{`...`}` ile küme parantezi genişletmesi, benzer metni yeniden yazma ihtiyacını azaltabilir ve öğe kombinasyonlarını otomatikleştirebilir. Bu, `mv foo.{txt,pdf} some-dir` (her iki dosyayı da taşır), `cp somefile{,.bak}` (`cp somefile somefile.bak` olarak genişler) veya `mkdir -p test-{a,b,c}/subtest-{1,2,3}` (olası tüm kombinasyonları genişletir ve bir dizin ağacı oluşturur) gibi örneklerde faydalıdır. Küme parantezi genişletmesi, diğer tüm genişletmelerden önce yapılır.

- Genişletmelerin sırası şöyledir: küme parantezi genişletmesi; tilde genişletmesi, parametre ve değişken genişletmesi, aritmetik genişletme ve komut ikamesi (soldan sağa doğru yapılır); kelime bölme; ve dosya adı genişletmesi. (Örneğin, `{1..20}` gibi bir aralık `{$a..$b}` kullanılarak değişkenlerle ifade edilemez. Bunun yerine `seq` veya bir `for` döngüsü kullanın, örneğin `seq $a $b` veya `for((i=a; i<=b; i++)); do ... ; done`.)

- Bir komutun çıktısı `<(some command)` aracılığıyla bir dosya gibi ele alınabilir (süreç ikamesi -- process substitution -- olarak bilinir). Örneğin, yerel `/etc/hosts` dosyasını uzaktaki biriyle karşılaştırın:
```sh
      diff /etc/hosts <(ssh somehost cat /etc/hosts)
```

- Betik yazarken, tüm kodunuzu küme parantezleri içine koymak isteyebilirsiniz. Kapanış parantezi eksikse, betiğiniz bir sözdizimi hatası nedeniyle yürütülmekten alıkonur. Bu, betiğiniz web'den indirilecekse mantıklıdır, çünkü kısmen indirilmiş betiklerin yürütülmesini önler:
```bash
{
      # Your code here
}
```

- Bir "here document", [birden çok satırın girdisini](https://www.tldp.org/LDP/abs/html/here-docs.html) sanki bir dosyadan geliyormuş gibi yönlendirmeye izin verir:
```
cat <<EOF
input
on multiple lines
EOF
```

- Bash'te hem standart çıktıyı hem de standart hatayı şöyle yönlendirin: `some-command >logfile 2>&1` veya `some-command &>logfile`. Çoğu zaman, bir komutun standart girdiye açık bir dosya tanıtıcısı bırakmamasını ve sizi içinde bulunduğunuz terminale bağlamamasını sağlamak için `</dev/null` eklemek de iyi bir uygulamadır.

- Onaltılık ve ondalık değerleriyle iyi bir ASCII tablosu için `man ascii` kullanın. Genel kodlama bilgisi için `man unicode`, `man utf-8` ve `man latin1` faydalıdır.

- Ekranı çoklamak için `screen` veya [`tmux`](https://tmux.github.io/) kullanın; özellikle uzak ssh oturumlarında ve bir oturumdan kopup yeniden bağlanmak için kullanışlıdır. `byobu`, daha fazla bilgi sağlayarak ve yönetimi kolaylaştırarak screen veya tmux'u geliştirebilir. Yalnızca oturum kalıcılığı için daha minimal bir alternatif [`dtach`](https://github.com/bogner/dtach)'tır.

- ssh'te `-L` veya `-D` (ve bazen `-R`) ile bağlantı noktası tünellemesinin (port tunnel) nasıl yapılacağını bilmek faydalıdır, örneğin uzak bir sunucudan web sitelerine erişmek için.

- ssh yapılandırmanızda birkaç optimizasyon yapmak faydalı olabilir; örneğin, bu `~/.ssh/config` belirli ağ ortamlarında düşen bağlantıları önlemek için ayarlar içerir, sıkıştırma kullanır (düşük bant genişlikli bağlantılarda scp ile faydalıdır) ve yerel bir kontrol dosyasıyla aynı sunucuya kanalları çoklar:
```
      TCPKeepAlive=yes
      ServerAliveInterval=15
      ServerAliveCountMax=6
      Compression=yes
      ControlMaster auto
      ControlPath /tmp/%r@%h:%p
      ControlPersist yes
```

- ssh ile ilgili birkaç başka seçenek güvenlik açısından hassastır ve dikkatli bir şekilde etkinleştirilmelidir, örneğin alt ağ veya ana bilgisayar başına ya da güvenilen ağlarda: `StrictHostKeyChecking=no`, `ForwardAgent=yes`

- UDP kullanan, düşen bağlantıları önleyen ve yolda kolaylık sağlayan ssh'a bir alternatif olan [`mosh`](https://mosh.org/)'u düşünün (sunucu tarafında kurulum gerektirir).

- `ls`'te bulunmayan ve kolayca karıştırılabilen, sistem yapılandırması için faydalı olan bir dosyanın izinlerini sekizlik biçimde almak için şöyle bir şey kullanın
```sh
      stat -c '%A %a %n' /etc/timezone
```

- Başka bir komutun çıktısından değerleri etkileşimli olarak seçmek için [`percol`](https://github.com/mooz/percol) veya [`fzf`](https://github.com/junegunn/fzf) kullanın.

- Başka bir komutun (örneğin `git`) çıktısına dayalı olarak dosyalarla etkileşim kurmak için `fpp` ([PathPicker](https://github.com/facebook/PathPicker)) kullanın.

- Geçerli dizindeki (ve alt dizinlerdeki) tüm dosyalar için, ağınızdaki herkesin erişebileceği basit bir web sunucusu için şunu kullanın:
`python -m SimpleHTTPServer 7777` (7777 numaralı bağlantı noktası ve Python 2 için) ve `python -m http.server 7777` (7777 numaralı bağlantı noktası ve Python 3 için).

- Bir komutu başka bir kullanıcı olarak çalıştırmak için `sudo` kullanın. Varsayılan olarak root olarak çalışır; başka bir kullanıcı belirtmek için `-u` kullanın. O kullanıcı olarak oturum açmak için `-i` kullanın (_sizin_ parolanız istenecektir).

- Kabuğu başka bir kullanıcıya geçirmek için `su username` veya `su - username` kullanın. "-" ile yazılan ikincisi, sanki başka bir kullanıcı yeni oturum açmış gibi bir ortam sağlar. Kullanıcı adının atlanması varsayılan olarak root'a döner. _Geçiş yaptığınız kullanıcının_ parolası istenecektir.

- Komut satırlarındaki [128K sınırını](https://wiki.debian.org/CommonErrorMessages/ArgumentListTooLong) bilin. Bu "Argument list too long" hatası, çok sayıda dosya joker karakterle eşleştirildiğinde yaygındır. (Bu olduğunda `find` ve `xargs` gibi alternatifler yardımcı olabilir.)

- Temel bir hesap makinesi (ve elbette genel olarak Python'a erişim) için `python` yorumlayıcısını kullanın. Örneğin,
```
>>> 2+3
5
```


## Dosyaları ve Verileri İşleme

- Geçerli dizinde ada göre bir dosya bulmak için `find . -iname '*something*'` (veya benzeri). Ada göre herhangi bir yerde bir dosya bulmak için `locate something` kullanın (ancak `updatedb`'nin yeni oluşturulan dosyaları dizinlememiş olabileceğini unutmayın).

- Kaynak veya veri dosyalarında genel arama için `grep -r`'den daha gelişmiş veya daha hızlı birkaç seçenek vardır; bunlar (kabaca eskiden yeniye doğru) [`ack`](https://github.com/beyondgrep/ack2), [`ag`](https://github.com/ggreer/the_silver_searcher) ("the silver searcher") ve [`rg`](https://github.com/BurntSushi/ripgrep) (ripgrep).

- HTML'i metne dönüştürmek için: `lynx -dump -stdin`

- Markdown, HTML ve her türlü belge dönüşümü için [`pandoc`](http://pandoc.org/)'u deneyin. Örneğin, bir Markdown belgesini Word biçimine dönüştürmek için: `pandoc README.md --from markdown --to docx -o temp.docx`

- XML ile uğraşmanız gerekiyorsa, `xmlstarlet` eskidir ama iyidir.

- JSON için [`jq`](http://stedolan.github.io/jq/) kullanın. Etkileşimli kullanım için [`jid`](https://github.com/simeji/jid) ve [`jiq`](https://github.com/fiatjaf/jiq)'a da bakın.

- YAML için [`shyaml`](https://github.com/0k/shyaml) kullanın.

- Excel veya CSV dosyaları için [csvkit](https://github.com/onyxfish/csvkit) `in2csv`, `csvcut`, `csvjoin`, `csvgrep` vb. sağlar.

- Amazon S3 için [`s3cmd`](https://github.com/s3tools/s3cmd) kullanışlıdır ve [`s4cmd`](https://github.com/bloomreach/s4cmd) daha hızlıdır. Amazon'un [`aws`](https://github.com/aws/aws-cli) ve geliştirilmiş [`saws`](https://github.com/donnemartin/saws)'ı diğer AWS ile ilgili görevler için vazgeçilmezdir.

- `sort` ve `uniq`'i bilin; uniq'in `-u` ve `-d` seçenekleri dahil -- aşağıdaki tek satırlıklara bakın. Ayrıca `comm`'a bakın.

- Metin dosyalarını işlemek için `cut`, `paste` ve `join`'i bilin. Birçok kişi `cut` kullanır ama `join`'i unutur.

- Yeni satırları (`-l`), karakterleri (`-m`), kelimeleri (`-w`) ve baytları (`-c`) saymak için `wc`'yi bilin.

- `ls -al | tee file.txt`'te olduğu gibi, stdin'den bir dosyaya ve ayrıca stdout'a kopyalamak için `tee`'yi bilin.

- Gruplama, alanları ters çevirme ve istatistiksel hesaplamalar dahil daha karmaşık hesaplamalar için [`datamash`](https://www.gnu.org/software/datamash/)'ı düşünün.

- Yerel ayarın (locale) sıralama düzeni (collation) ve performans dahil olmak üzere birçok komut satırı aracını ince şekillerde etkilediğini bilin. Çoğu Linux kurulumu `LANG`'i veya diğer yerel ayar değişkenlerini ABD İngilizcesi gibi yerel bir ayara ayarlar. Ancak yerel ayarı değiştirirseniz sıralamanın değişeceğini unutmayın. Ve i18n rutinlerinin sıralamayı veya diğer komutları *birçok kez* yavaşlatabileceğini bilin. Bazı durumlarda (aşağıdaki küme işlemleri veya benzersizlik işlemleri gibi) yavaş i18n rutinlerini tamamen güvenle yok sayabilir ve `export LC_ALL=C` kullanarak geleneksel bayt tabanlı sıralama düzenini kullanabilirsiniz.

- Belirli bir komutun ortamını, çağrısını ortam değişkeni ayarlarıyla önekleyerek ayarlayabilirsiniz; örneğin `TZ=Pacific/Fiji date`.

- Basit veri işleme için temel `awk` ve `sed` bilin. Örnekler için [Tek Satırlıklar](#tek-satırlıklar) bölümüne bakın.

- Bir dizenin tüm geçtiği yerleri yerinde, bir veya daha fazla dosyada değiştirmek için:
```sh
      perl -pi.bak -e 's/old-string/new-string/g' my-files-*.txt
```

- Birden çok dosyayı yeniden adlandırmak ve/veya dosyalar içinde arayıp değiştirmek için [`repren`](https://github.com/jlevy/repren)'i deneyin. (Bazı durumlarda `rename` komutu da birden çok yeniden adlandırmaya izin verir, ancak işlevselliği tüm Linux dağıtımlarında aynı olmadığı için dikkatli olun.)
```sh
      # Full rename of filenames, directories, and contents foo -> bar:
      repren --full --preserve-case --from foo --to bar .
      # Recover backup files whatever.bak -> whatever:
      repren --renames --from '(.*)\.bak' --to '\1' *.bak
      # Same as above, using rename, if available:
      rename 's/\.bak$//' *.bak
```

- Man sayfasının dediği gibi, `rsync` gerçekten de hızlı ve son derece çok yönlü bir dosya kopyalama aracıdır. Makineler arasında eşitleme ile tanınır ama yerel olarak da aynı derecede faydalıdır. Güvenlik kısıtlamaları izin verdiğinde, `scp` yerine `rsync` kullanmak bir aktarımı sıfırdan yeniden başlatmadan kurtarmaya izin verir. Aynı zamanda çok sayıda dosyayı silmenin [en hızlı yollarından](https://web.archive.org/web/20130929001850/http://linuxnote.net/jianingy/en/linux/a-fast-way-to-remove-huge-number-of-files.html) biridir:
```sh
mkdir empty && rsync -r --delete empty/ some-dir && rmdir some-dir
```

- Dosyaları işlerken ilerlemeyi izlemek için [`pv`](http://www.ivarch.com/programs/pv.shtml), [`pycp`](https://github.com/dmerejkowsky/pycp), [`pmonitor`](https://github.com/dspinellis/pmonitor), [`progress`](https://github.com/Xfennec/progress), `rsync --progress` veya blok düzeyinde kopyalama için `dd status=progress` kullanın.

- Bir dosyadan satırları karıştırmak veya rastgele seçmek için `shuf` kullanın.

- `sort`'un seçeneklerini bilin. Sayılar için `-n` veya insan tarafından okunabilir sayıları (örneğin `du -h`'den) işlemek için `-h` kullanın. Anahtarların (key) nasıl çalıştığını bilin (`-t` ve `-k`). Özellikle, yalnızca ilk alana göre sıralamak için `-k1,1` yazmanız gerektiğine dikkat edin; `-k1` tüm satıra göre sıralamak anlamına gelir. Kararlı sıralama (`sort -s`) faydalı olabilir. Örneğin, önce alan 2'ye, sonra ikincil olarak alan 1'e göre sıralamak için `sort -k1,1 | sort -s -k2,2` kullanabilirsiniz.

- Bash'te bir komut satırına asla gerçek bir sekme karakteri yazmanız gerekirse (örneğin sort'un -t argümanı için), **ctrl-v** **[Tab]** tuşlarına basın veya `$'\t'` yazın (kopyala/yapıştır yapabildiğiniz için ikincisi daha iyidir).

- Kaynak kodunu yamalamanın standart araçları `diff` ve `patch`'tir. Bir diff'in özet istatistikleri için `diffstat`'a ve yan yana bir diff için `sdiff`'e de bakın. `diff -r`'nin tüm dizinler için çalıştığını unutmayın. Değişikliklerin bir özeti için `diff -r tree1 tree2 | diffstat` kullanın. Dosyaları karşılaştırmak ve düzenlemek için `vimdiff` kullanın.

- İkili (binary) dosyalar için basit onaltılık dökümler için `hd`, `hexdump` veya `xxd` ve ikili düzenleme için `bvi`, `hexedit` veya `biew` kullanın.

- Yine ikili dosyalar için, `strings` (artı `grep`, vb.) metin parçalarını bulmanızı sağlar.

- İkili diff'ler (delta sıkıştırma) için `xdelta3` kullanın.

- Metin kodlamalarını dönüştürmek için `iconv`'u deneyin. Daha gelişmiş kullanım için `uconv` kullanın; bazı gelişmiş Unicode özelliklerini destekler. Örneğin:
```sh
      # Displays hex codes or actual names of characters (useful for debugging):
      uconv -f utf-8 -t utf-8 -x '::Any-Hex;' < input.txt
      uconv -f utf-8 -t utf-8 -x '::Any-Name;' < input.txt
      # Lowercase and removes all accents (by expanding and dropping them):
      uconv -f utf-8 -t utf-8 -x '::Any-Lower; ::Any-NFD; [:Nonspacing Mark:] >; ::Any-NFC;' < input.txt > output.txt
```

- Dosyaları parçalara bölmek için `split` (boyuta göre bölmek için) ve `csplit` (bir kalıba göre bölmek için) bölümlerine bakın.

- Tarih ve saat: Geçerli tarih ve saati kullanışlı [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) biçiminde almak için `date -u +"%Y-%m-%dT%H:%M:%SZ"` kullanın (diğer seçenekler [sorunludur](https://stackoverflow.com/questions/7216358/date-command-on-os-x-doesnt-have-iso-8601-i-option) [ve problemlidir](https://unix.stackexchange.com/questions/164826/date-command-iso-8601-option)). Tarih ve saat ifadelerini işlemek için [`dateutils`](http://www.fresse.org/dateutils/)'ten `dateadd`, `datediff`, `strptime` vb. kullanın.

- Sıkıştırılmış dosyalar üzerinde işlem yapmak için `zless`, `zmore`, `zcat` ve `zgrep` kullanın.

- Dosya öznitelikleri `chattr` ile ayarlanabilir ve dosya izinlerine daha alt düzey bir alternatif sunar. Örneğin, yanlışlıkla dosya silinmesine karşı korunmak için değiştirilemez bayrağı (immutable flag):  `sudo chattr +i /critical/directory/or/file`

- Dosya izinlerini kaydetmek ve geri yüklemek için `getfacl` ve `setfacl` kullanın. Örneğin:
```sh
   getfacl -R /some/path > permissions.txt
   setfacl --restore=permissions.txt
```

- Boş dosyaları hızlıca oluşturmak için `truncate` ([seyrek dosya](https://en.wikipedia.org/wiki/Sparse_file) oluşturur), `fallocate` (ext4, xfs, btrfs ve ocfs2 dosya sistemleri), `xfs_mkfile` (neredeyse tüm dosya sistemleri, xfsprogs paketinde gelir), `mkfile` (Solaris, Mac OS gibi Unix benzeri sistemler için) kullanın.

## Sistem Hata Ayıklama

- Web hata ayıklama için `curl` ve `curl -I` kullanışlıdır, veya bunların `wget` karşılıkları, ya da daha modern [`httpie`](https://github.com/jkbrzt/httpie).

- Geçerli cpu/disk durumunu bilmek için klasik araçlar `top` (veya daha iyisi `htop`), `iostat` ve `iotop`'tur. Temel CPU ve ayrıntılı bölüm başına disk istatistikleri ve performans içgörüsü için `iostat -mxz 15` kullanın.

- Ağ bağlantısı ayrıntıları için `netstat` ve `ss` kullanın.

- Bir sistemde neler olduğuna dair hızlı bir genel bakış için `dstat` özellikle faydalıdır. Ayrıntılarla en geniş genel bakış için [`glances`](https://github.com/nicolargo/glances) kullanın.

- Bellek durumunu bilmek için `free` ve `vmstat` komutlarını çalıştırın ve çıktılarını anlayın. Özellikle, "cached" değerinin Linux çekirdeği tarafından dosya önbelleği olarak tutulan bellek olduğunu, yani fiilen "free" değerine sayıldığını unutmayın.

- Java sistem hata ayıklama başka bir âlemdir, ancak Oracle'ın ve bazı diğer JVM'lerin basit bir püf noktası, `kill -3 <pid>` çalıştırabilmenizdir; tam bir yığın izi (stack trace) ve yığın özeti (nesil bazlı çöp toplama ayrıntıları dahil, ki bunlar çok bilgilendirici olabilir) stderr/loglara dökülür. JDK'nın `jps`, `jstat`, `jstack`, `jmap` araçları faydalıdır. [SJK araçları](https://github.com/aragozin/jvm-tools) daha gelişmiştir.

- Ağ sorunlarını belirlemek için daha iyi bir traceroute olarak [`mtr`](http://www.bitwizard.nl/mtr/) kullanın.

- Bir diskin neden dolu olduğuna bakmak için [`ncdu`](https://dev.yorhel.nl/ncdu), `du -sh *` gibi olağan komutlara kıyasla zaman kazandırır.

- Bant genişliğini hangi soketin veya sürecin kullandığını bulmak için [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) veya [`nethogs`](https://github.com/raboof/nethogs) deneyin.

- `ab` aracı (Apache ile gelir) web sunucusu performansının hızlı ve kaba kontrolü için faydalıdır. Daha karmaşık yük testleri için `siege` deneyin.

- Daha ciddi ağ hata ayıklama için [`wireshark`](https://wireshark.org/), [`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html) veya [`ngrep`](http://ngrep.sourceforge.net/).

- `strace` ve `ltrace`'i bilin. Bir program başarısız oluyor, takılıyor veya çöküyorsa ve nedenini bilmiyorsanız ya da performans hakkında genel bir fikir edinmek istiyorsanız bunlar faydalı olabilir. Profil oluşturma seçeneğine (`-c`) ve çalışan bir sürece bağlanma yeteneğine (`-p`) dikkat edin. Önemli çağrıları kaçırmamak için alt süreç izleme seçeneğini (`-f`) kullanın.

- Paylaşılan kütüphaneleri vb. kontrol etmek için `ldd`'yi bilin — ancak [asla güvenilmeyen dosyalar üzerinde çalıştırmayın](http://www.catonmat.net/blog/ldd-arbitrary-code-execution/).

- Çalışan bir sürece `gdb` ile nasıl bağlanacağınızı ve yığın izlerini nasıl alacağınızı bilin.

- `/proc` kullanın. Canlı sorunlarda hata ayıklarken bazen şaşırtıcı derecede faydalıdır. Örnekler: `/proc/cpuinfo`, `/proc/meminfo`, `/proc/cmdline`, `/proc/xxx/cwd`, `/proc/xxx/exe`, `/proc/xxx/fd/`, `/proc/xxx/smaps` (burada `xxx` süreç kimliği veya pid'dir).

- Geçmişte bir şeyin neden yanlış gittiğinde hata ayıklarken [`sar`](http://sebastien.godard.pagesperso-orange.fr/) çok faydalı olabilir. CPU, bellek, ağ vb. üzerine geçmiş istatistikleri gösterir.

- Daha derin sistem ve performans analizleri için `stap` ([SystemTap](https://sourceware.org/systemtap/wiki)), [`perf`](https://en.wikipedia.org/wiki/Perf_%28Linux%29) ve [`sysdig`](https://github.com/draios/sysdig) araçlarına bakın.

- Hangi işletim sisteminde olduğunuzu `uname` veya `uname -a` (genel Unix/çekirdek bilgisi) ya da `lsb_release -a` (Linux dağıtım bilgisi) ile kontrol edin.

- Bir şey gerçekten tuhaf davrandığında `dmesg` kullanın (donanım veya sürücü sorunları olabilir).

- Bir dosyayı silerseniz ve `du`'nun bildirdiği beklenen disk alanını boşaltmazsa, dosyanın bir süreç tarafından kullanımda olup olmadığını kontrol edin:
`lsof | grep deleted | grep "filename-of-my-big-file"`


## Tek Satırlıklar

Komutları bir araya getirmeye dair birkaç örnek:

- Metin dosyalarının küme kesişimini, birleşimini ve farkını `sort`/`uniq` aracılığıyla yapabilmeniz bazen şaşırtıcı derecede faydalıdır. Diyelim ki `a` ve `b` zaten benzersizleştirilmiş metin dosyaları olsun. Bu hızlıdır ve birçok gigabayta kadar keyfi boyuttaki dosyalarda çalışır. (Sort bellekle sınırlı değildir, ancak `/tmp` küçük bir kök bölümdeyse `-T` seçeneğini kullanmanız gerekebilir.) Yukarıdaki `LC_ALL` hakkındaki nota ve `sort`'un `-u` seçeneğine de bakın (aşağıda netlik için atlanmıştır).
```sh
      sort a b | uniq > c   # c is a union b
      sort a b | uniq -d > c   # c is a intersect b
      sort a b b | uniq -u > c   # c is set difference a - b
```

- İki JSON dosyasını sözdizimlerini normalleştirerek güzelce yazdırın, ardından sonucu renklendirip sayfalayın:
```
      diff <(jq --sort-keys . < file1.json) <(jq --sort-keys . < file2.json) | colordiff | less -R
```

- Bir dizindeki tüm dosyaların içeriğini hızlıca incelemek için `grep . *` kullanın (böylece her satır dosya adıyla eşleştirilir) veya `head -100 *` (böylece her dosyanın bir başlığı olur). Bu, `/sys`, `/proc`, `/etc` gibi yapılandırma ayarlarıyla dolu dizinler için faydalı olabilir.


- Bir metin dosyasının üçüncü sütunundaki tüm sayıları toplamak (bu muhtemelen eşdeğer Python'dan 3 kat daha hızlı ve 3 kat daha az koddur):
```sh
      awk '{ x += $3 } END { print x }' myfile
```

- Bir dosya ağacındaki boyutları/tarihleri görmek için, bu özyinelemeli bir `ls -l` gibidir ama `ls -lR`'den okunması daha kolaydır:
```sh
      find . -type f -ls
```

- Diyelim ki bir web sunucusu günlüğü gibi bir metin dosyanız ve bazı satırlarda görünen belirli bir değeriniz var; örneğin URL'de bulunan bir `acct_id` parametresi. Her `acct_id` için kaç istek olduğunun bir sayımını istiyorsanız:
```sh
      egrep -o 'acct_id=[0-9]+' access.log | cut -d= -f2 | sort | uniq -c | sort -rn
```

- Değişiklikleri sürekli izlemek için `watch` kullanın; örneğin bir dizindeki dosyaların değişikliklerini `watch -d -n 2 'ls -rtlh | tail'` ile veya wifi ayarlarınızda sorun giderirken ağ ayarlarını `watch -d -n 2 ifconfig` ile kontrol edin.

- Bu belgeden rastgele bir ipucu almak için şu fonksiyonu çalıştırın (Markdown'ı ayrıştırır ve bir öğe çıkarır):
```sh
      function taocl() {
        curl -s https://raw.githubusercontent.com/jlevy/the-art-of-command-line/master/README.md |
          sed '/cowsay[.]png/d' |
          pandoc -f markdown -t html |
          xmlstarlet fo --html --dropdtd |
          xmlstarlet sel -t -v "(html/body/ul/li[count(p)>0])[$RANDOM mod last()+1]" |
          xmlstarlet unesc | fmt -80 | iconv -t US
      }
```


## Az Bilinen Ama Faydalı

- `expr`: aritmetik veya boolean işlemler yapın ya da düzenli ifadeleri değerlendirin

- `m4`: basit makro işlemcisi

- `yes`: bir dizeyi çok kez yazdır

- `cal`: güzel takvim

- `env`: bir komut çalıştır (betiklerde faydalı)

- `printenv`: ortam değişkenlerini yazdır (hata ayıklama ve betiklerde faydalı)

- `look`: bir dizeyle başlayan İngilizce kelimeleri (veya bir dosyadaki satırları) bul

- `cut`, `paste` ve `join`: veri işleme

- `fmt`: metin paragraflarını biçimlendir

- `pr`: metni sayfalara/sütunlara biçimlendir

- `fold`: metin satırlarını sar

- `column`: metin alanlarını hizalı, sabit genişlikli sütunlara veya tablolara biçimlendir

- `expand` ve `unexpand`: sekmeler ve boşluklar arasında dönüştür

- `nl`: satır numaraları ekle

- `seq`: sayıları yazdır

- `bc`: hesap makinesi

- `factor`: tam sayıları çarpanlarına ayır

- [`gpg`](https://gnupg.org/): dosyaları şifrele ve imzala

- `toe`: terminfo girdileri tablosu

- `nc`: ağ hata ayıklama ve veri transferi

- `socat`: soket aktarıcı ve tcp bağlantı noktası yönlendirici (`netcat`'e benzer)

- [`slurm`](https://github.com/mattthias/slurm): ağ trafiği görselleştirme

- `dd`: dosyalar veya aygıtlar arasında veri taşıma

- `file`: bir dosyanın türünü tanımla

- `tree`: dizinleri ve alt dizinleri iç içe bir ağaç olarak göster; `ls` gibi ama özyinelemeli

- `stat`: dosya bilgisi

- `time`: bir komutu yürüt ve zamanla

- `timeout`: bir komutu belirtilen süre boyunca yürüt ve belirtilen süre dolduğunda süreci durdur.

- `lockfile`: yalnızca `rm -f` ile kaldırılabilen bir semafor dosyası oluştur

- `logrotate`: günlükleri döndür, sıkıştır ve postala.

- `watch`: bir komutu tekrar tekrar çalıştır, sonuçları göster ve/veya değişiklikleri vurgula

- [`when-changed`](https://github.com/joh/when-changed): bir dosyanın değiştiğini gördüğünde belirttiğiniz herhangi bir komutu çalıştırır. `inotifywait` ve `entr`'e de bakın.

- `tac`: dosyaları ters sırada yazdır

- `comm`: sıralanmış dosyaları satır satır karşılaştır

- `strings`: ikili dosyalardan metin çıkar

- `tr`: karakter çevirisi veya işleme

- `iconv` veya `uconv`: metin kodlamaları için dönüşüm

- `split` ve `csplit`: dosyaları bölme

- `sponge`: yazmadan önce tüm girdiyi oku; aynı dosyadan okuyup aynı dosyaya yazmak için faydalı, örneğin `grep -v something some-file | sponge some-file`

- `units`: birim dönüşümleri ve hesaplamaları; furlong/hafta'yı twip/göz kırpma'ya çevirir (ayrıca `/usr/share/units/definitions.units`'e bakın)

- `apg`: rastgele parolalar üretir

- `xz`: yüksek oranlı dosya sıkıştırma

- `ldd`: dinamik kütüphane bilgisi

- `nm`: nesne dosyalarından semboller

- `ab` veya [`wrk`](https://github.com/wg/wrk): web sunucularını kıyaslama

- `strace`: sistem çağrısı hata ayıklama

- [`mtr`](http://www.bitwizard.nl/mtr/): ağ hata ayıklama için daha iyi traceroute

- `cssh`: görsel eşzamanlı kabuk

- `rsync`: dosyaları ve klasörleri SSH üzerinden veya yerel dosya sisteminde eşitle

- [`wireshark`](https://wireshark.org/) ve [`tshark`](https://www.wireshark.org/docs/wsug_html_chunked/AppToolstshark.html): paket yakalama ve ağ hata ayıklama

- [`ngrep`](http://ngrep.sourceforge.net/): ağ katmanı için grep

- `host` ve `dig`: DNS sorguları

- `lsof`: süreç dosya tanıtıcısı ve soket bilgisi

- `dstat`: faydalı sistem istatistikleri

- [`glances`](https://github.com/nicolargo/glances): üst düzey, çok alt sistemli genel bakış

- `iostat`: Disk kullanım istatistikleri

- `mpstat`: CPU kullanım istatistikleri

- `vmstat`: Bellek kullanım istatistikleri

- `htop`: top'un geliştirilmiş sürümü

- `last`: oturum açma geçmişi

- `w`: kim oturum açmış

- `id`: kullanıcı/grup kimlik bilgisi

- [`sar`](http://sebastien.godard.pagesperso-orange.fr/): geçmiş sistem istatistikleri

- [`iftop`](http://www.ex-parrot.com/~pdw/iftop/) veya [`nethogs`](https://github.com/raboof/nethogs): soket veya süreç başına ağ kullanımı

- `ss`: soket istatistikleri

- `dmesg`: önyükleme ve sistem hata mesajları

- `sysctl`: Linux çekirdek parametrelerini çalışma zamanında görüntüle ve yapılandır

- `hdparm`: SATA/ATA disk işleme/performansı

- `lsblk`: blok aygıtları listele: disklerinizin ve disk bölümlerinizin ağaç görünümü

- `lshw`, `lscpu`, `lspci`, `lsusb`, `dmidecode`: CPU, BIOS, RAID, grafik, aygıtlar vb. dahil donanım bilgisi

- `lsmod` ve `modinfo`: Çekirdek modüllerini listele ve ayrıntılarını göster.

- `fortune`, `ddate` ve `sl`: şey, buhar lokomotiflerini ve Zippy alıntılarını "faydalı" sayıp saymamanıza bağlı


## Yalnızca macOS

Bunlar *yalnızca* macOS'ta geçerli olan maddelerdir.

- `brew` (Homebrew) ve/veya `port` (MacPorts) ile paket yönetimi. Bunlar yukarıdaki komutların birçoğunu macOS'a kurmak için kullanılabilir.

- Herhangi bir komutun çıktısını `pbcopy` ile bir masaüstü uygulamasına kopyalayın ve ondan girdiyi `pbpaste` ile yapıştırın.

- macOS Terminal'de Option tuşunu bir alt tuşu olarak (yukarıdaki komutlarda **alt-b**, **alt-f** vb. gibi kullanılan) etkinleştirmek için Preferences -> Profiles -> Keyboard'u açın ve "Use Option as Meta key"i seçin.

- Bir dosyayı bir masaüstü uygulamasıyla açmak için `open` veya `open -a /Applications/Whatever.app` kullanın.

- Spotlight: `mdfind` ile dosyaları arayın ve `mdls` ile meta verileri (fotoğraf EXIF bilgisi gibi) listeleyin.

- macOS'un BSD Unix tabanlı olduğunu ve birçok komutun (örneğin `ps`, `ls`, `tail`, `awk`, `sed`) büyük ölçüde System V tarzı Unix ve GNU araçlarından etkilenen Linux'tan birçok ince farkı olduğunu unutmayın. Genellikle farkı, bir man sayfasının "BSD General Commands Manual" başlığı taşıdığını fark ederek anlayabilirsiniz. Bazı durumlarda GNU sürümleri de kurulabilir (örneğin GNU awk ve sed için `gawk` ve `gsed`). Platformlar arası Bash betikleri yazıyorsanız, bu tür komutlardan kaçının (örneğin Python veya `perl` düşünün) ya da dikkatli bir şekilde test edin.

- macOS sürüm bilgisini almak için `sw_vers` kullanın.

## Yalnızca Windows

Bunlar *yalnızca* Windows'ta geçerli olan maddelerdir.

### Windows Altında Unix Araçlarını Edinme Yolları

- [Cygwin](https://cygwin.com/)'i kurarak Microsoft Windows altında Unix kabuğunun gücüne erişin. Bu belgede anlatılan şeylerin çoğu kutudan çıktığı gibi çalışacaktır.

- Windows 10'da, Unix komut satırı yardımcı programlarıyla tanıdık bir Bash ortamı sağlayan [Windows Subsystem for Linux (WSL)](https://msdn.microsoft.com/commandline/wsl/about)'i kullanabilirsiniz.

- Esas olarak Windows'ta GNU geliştirici araçlarını (örneğin GCC) kullanmak istiyorsanız, bash, gawk, make ve grep gibi yardımcı programlar sağlayan [MinGW](http://www.mingw.org/) ve onun [MSYS](http://www.mingw.org/wiki/msys) paketini düşünün. MSYS, Cygwin'e kıyasla tüm özelliklere sahip değildir. MinGW, Unix araçlarının yerel Windows portlarını oluşturmak için özellikle faydalıdır.

- Windows altında Unix görünümünü ve hissini elde etmek için bir başka seçenek [Cash](https://github.com/dthree/cash)'tir. Bu ortamda yalnızca çok az sayıda Unix komutu ve komut satırı seçeneğinin mevcut olduğunu unutmayın.

### Faydalı Windows Komut Satırı Araçları

- `wmic`'i öğrenip kullanarak çoğu Windows sistem yönetimi görevini komut satırından gerçekleştirebilir ve betikleyebilirsiniz.

- Faydalı bulabileceğiniz yerel komut satırı Windows ağ araçları arasında `ping`, `ipconfig`, `tracert` ve `netstat` bulunur.

- `Rundll32` komutunu çağırarak [birçok faydalı Windows görevini](http://www.thewindowsclub.com/rundll32-shortcut-commands-windows) gerçekleştirebilirsiniz.

### Cygwin İpuçları ve Püf Noktaları

- Cygwin'in paket yöneticisiyle ek Unix programları kurun.

- Komut satırı pencereniz olarak `mintty` kullanın.

- Windows panosuna `/dev/clipboard` aracılığıyla erişin.

- Rastgele bir dosyayı kayıtlı uygulaması aracılığıyla açmak için `cygstart` çalıştırın.

- Windows kayıt defterine `regtool` ile erişin.

- Bir `C:\` Windows sürücü yolunun Cygwin altında `/cygdrive/c` olduğunu ve Cygwin'in `/`'ünün Windows'ta `C:\cygwin` altında göründüğünü unutmayın. Cygwin ve Windows tarzı dosya yolları arasında `cygpath` ile dönüştürün. Bu, en çok Windows programlarını çağıran betiklerde faydalıdır.

## Daha Fazla Kaynak

- [awesome-shell](https://github.com/alebcay/awesome-shell): Kabuk araçları ve kaynaklarından oluşan derlenmiş bir liste.
- [awesome-osx-command-line](https://github.com/herrbischoff/awesome-osx-command-line): macOS komut satırı için daha ayrıntılı bir rehber.
- [Strict mode](http://redsymbol.net/articles/unofficial-bash-strict-mode/): daha iyi kabuk betikleri yazmak için.
- [shellcheck](https://github.com/koalaman/shellcheck): Bir kabuk betiği statik analiz aracı. Esasen bash/sh/zsh için lint.
- [Filenames and Pathnames in Shell](http://www.dwheeler.com/essays/filenames-in-shell.html): Kabuk betiklerinde dosya adlarının doğru şekilde nasıl ele alınacağına dair ne yazık ki karmaşık ayrıntılar.
- [Data Science at the Command Line](http://datascienceatthecommandline.com/#tools): Aynı adlı kitaptan, veri bilimi yapmak için faydalı daha fazla komut ve araç

## Sorumluluk Reddi

Çok küçük görevler hariç, kod başkaları okuyabilsin diye yazılır. Güçle birlikte sorumluluk gelir. Bash'te bir şeyi *yapabiliyor* olmanız, onu yapmanız gerektiği anlamına gelmez! ;)


## Lisans

[![Creative Commons License](https://i.creativecommons.org/l/by-sa/4.0/88x31.png)](http://creativecommons.org/licenses/by-sa/4.0/)

Bu eser [Creative Commons Attribution-ShareAlike 4.0 International License](http://creativecommons.org/licenses/by-sa/4.0/) altında lisanslanmıştır.
