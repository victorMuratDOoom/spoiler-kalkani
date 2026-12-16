const TEMEL = ["avengers", "doomsday", "yenilmezler", "doctor doom", "doktor doom", "dr. doom", "victor von doom", "russo brothers", "russo kardeşler"];
const SIKI = ["marvel", "mcu", "thor", "loki", "steve rogers", "captain america", "kaptan amerika", "chris evans", "chris hemsworth", "robert downey", "tom hiddleston", "anthony mackie", "fantastic four", "fantastik dörtlü", "x-men", "thunderbolts", "wakanda", "shuri", "deadpool", "wolverine"];
const KUTULAR = [
  "ytd-rich-item-renderer", "ytd-video-renderer", "ytd-compact-video-renderer", "yt-lockup-view-model",
  "ytd-comment-thread-renderer", "ytm-shorts-lockup-view-model", "ytd-reel-video-renderer",
  "article", "shreddit-post", "shreddit-comment", "div.g", "div.MjjYud", "li", "figure"
].join(",");

let secici, ekstraDesen, desen = null, zamanlayici;

const stil = document.createElement("style");
stil.textContent = `[data-kalkan]:not(img){overflow:hidden!important}
[data-kalkan]:not(img)::after{content:"Şşşş! Görmek için tıkla";position:absolute;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;box-sizing:border-box;padding-bottom:4px;cursor:pointer;color:#e8f5ee;font:600 13px system-ui;background:#10231c url("${chrome.runtime.getURL("ikon128.png")}") center/auto 60% no-repeat}
img[data-kalkan]{filter:brightness(0)!important}`;
document.documentElement.append(stil);

const acilanlar = new Set();
const ortuler = new WeakMap();
const sosyal = "article,shreddit-post,shreddit-comment,ytd-comment-thread-renderer";
const xSitesi = /(^|\.)(x|twitter)\.com$/.test(location.hostname);

function kimlik(el, m) {
  if (xSitesi && el.matches("article")) {
    const yol = el.querySelector("time")?.closest("a[href]")?.pathname || el.querySelector('a[href*="/status/"][href*="/analytics"]')?.pathname;
    const id = yol?.match(/\/status\/(\d+)/);
    if (id) return "x:" + id[1];
  }
  if (el.matches("ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,yt-lockup-view-model,ytd-reel-video-renderer")) {
    const link = el.querySelector('a[href*="/watch?"],a[href*="/shorts/"]');
    if (link) {
      const u = new URL(link.href, location.href);
      const id = u.searchParams.get("v") || u.pathname.split("/shorts/")[1];
      if (id) return "yt:" + id;
    }
  }
  return "metin:" + m.replace(/\b\d+:\d\d(?::\d\d)?\b/g,"").replace(/\s+/g," ").trim();
}

addEventListener("click", e => {
  const kutu = e.target.closest?.("[data-kalkan]");
  if (!kutu || !ortuler.has(kutu)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  acilanlar.add(ortuler.get(kutu));
  if (acilanlar.size > 500) acilanlar.delete(acilanlar.values().next().value);
  tara();
}, true);

const kacir = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const derle = liste => liste.length ? new RegExp(
  `(?<![\\p{L}\\p{N}])(${liste.map(kacir).join("|")})(?![\\p{L}\\p{N}])`, "u") : null;
const risk = /\b(?:spoiler\w*|spoyler\w*|sizinti\w*|sizdi\w*|sizdir\w*|leak\w*|final(?:i\w*|de\w*|e|den)?|ending\w*|ends? with|post credits?\w*|mid credits?\w*|jenerik sonrasi\w*|kredi sonrasi\w*|son sahne\w*|ilk \d+ dakika\w*|plot\w*|olay orgusu\w*|senaryo\w*|cameo\w*|surpriz karakter\w*|twist\w*|dies|death\w*|kills?|killed|ihanet\w*|betray\w*|geri donuyor\w*|hayatta kaliyor\w*|setten goruntu\w*|set photos?|revealed)\b/;
function eslesir(m) {
  const en = m.toLowerCase(), tr = m.toLocaleLowerCase("tr");
  if (ekstraDesen && (ekstraDesen.test(en) || ekstraDesen.test(tr))) return true;
  const konu = tr.replace(/avengersdoomsday/g, "avengers doomsday").replace(/doomsday(spoiler|leak)/g, "doomsday $1");
  if (!desen.test(konu) && !desen.test(en)) return false;
  if (!secici) return true;
  const metin = konu.normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(?:final (?:trailer|fragman\w*)|spoilers? free|spoilerfree|no spoilers?|without spoilers?|spoilersiz\w*|spoylersiz\w*|spoiler (?:yok\w*|icermiyor|icermez|icermeyen|vermeden|bulunmuyor))\b/g, " ");
  // Spoiler hakkında tepki veya kaçınma ifadesini çıkar, diğer ipuçlarını koru.
  const kalan = metin.replace(/\b(?:spoiler|spoyler)(?:lar|dan|lardan)? (?:verildigini (?:duyunca|gorunce|duydum)|verme(?:yin|senize)?|yememek|yemeden|yemekten|yedigim(?:de)?|yiyince|yedim|istemiyorum|kacinmak|korunmak|engellemek|uyarisi yok)\b/g, " ");
  return risk.test(kalan) || /(?:^|[^\p{L}])(?:öldür|ölüm|ölüyor|öldü|ölür|ölecek|ölen|ölmüş)\p{L}*/u.test(tr);
}
const metni = el => [el.textContent, ...[el, ...el.querySelectorAll("[alt],[title],[aria-label]")]
  .flatMap(e => [e.getAttribute("alt"), e.getAttribute("title"), e.getAttribute("aria-label")])].join(" ");

const videoAlan = 'video,iframe,[data-testid="videoPlayer"],[data-testid="videoComponent"],#movie_player,ytd-thumbnail,yt-thumbnail-view-model';
const yaziAlan = '[data-testid="tweetText"],#video-title,.yt-lockup-metadata-view-model__title,h1,h2,h3,p,figcaption,[slot="title"],[slot="text-body"]';
function tara() {
  // Belge sırasıyla tara. Açılmış bir kartın içini ikinci kez kapatma.
  const hedef = new Map(), islenen = new Set();
  function ekle(el, id) {
    islenen.add(el);
    if (!acilanlar.has(id)) hedef.set(el, id);
  }
  if (desen) {
    document.querySelectorAll(KUTULAR + ",h1,h2,h3,p,img").forEach(el => {
      for (let p = el.parentElement; p; p = p.parentElement)
        if (islenen.has(p)) return;
      if (!el.matches(sosyal) && el.querySelector(sosyal)) return;
      if (el.querySelector(videoAlan) || el.matches("ytd-rich-item-renderer,ytd-video-renderer,ytd-compact-video-renderer,yt-lockup-view-model,ytd-reel-video-renderer")) {
        islenen.add(el);
        for (const yazi of el.querySelectorAll(yaziAlan)) {
          if (yazi.querySelector(videoAlan) || yazi.closest(videoAlan)) continue;
          const m = yazi.textContent.trim();
          if (m && m.length < 3000 && eslesir(m)) ekle(yazi, kimlik(el,m));
        }
        return;
      }
      if (el.closest(videoAlan)) return;
      let m;
      if (xSitesi && el.matches("article")) {
        const yazilar = [...el.querySelectorAll('[data-testid="tweetText"]')];
        m = yazilar.length ? yazilar.map(x => x.textContent).join(" ") : metni(el);
      } else m = metni(el);
      if (m.length < 3000 && eslesir(m)) ekle(el, kimlik(el,m));
    });
  }
  document.querySelectorAll("[data-kalkan]").forEach(el => {
    if (!hedef.has(el)) {
      el.removeAttribute("data-kalkan");
      ortuler.delete(el);
    }
  });
  hedef.forEach((id, el) => {
    if (ortuler.get(el) === id && el.hasAttribute("data-kalkan")) return;
    ortuler.set(el,id);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.setAttribute("data-kalkan", "");

  });
}

async function ayarla() {
  const a = await chrome.storage.sync.get({ acik: true, secici: true, siki: false, ekstra: "" });
  secici = a.secici;
  ekstraDesen = derle(a.ekstra.split(",").flatMap(k => [k.trim().toLowerCase(), k.trim().toLocaleLowerCase("tr")]).filter(Boolean));
  desen = a.acik ? derle([...TEMEL, ...(a.siki ? SIKI : [])]) : null;
  tara();
}

new MutationObserver(() => {
  if (!zamanlayici) zamanlayici = setTimeout(() => { zamanlayici = null; tara(); }, 300);
}).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href","alt","title"] });
chrome.storage.onChanged.addListener(ayarla);
ayarla();
