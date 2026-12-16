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

const acilanlar = new WeakMap(); // kutu -> açıldığı andaki yazı
addEventListener("click", e => {
  const kutu = e.target.closest?.("[data-kalkan]");
  if (!kutu) return;
  e.preventDefault(); e.stopImmediatePropagation();
  acilanlar.set(kutu, metni(kutu));
  tara();
}, true);

function ort(el) {
  if (acilanlar.get(el) === metni(el) || el.parentElement?.closest("[data-kalkan]")) return;
  el.querySelectorAll("[data-kalkan]").forEach(e => e.removeAttribute("data-kalkan"));
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  el.setAttribute("data-kalkan", "");
  el.querySelectorAll("video").forEach(v => v.pause());
}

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
  return risk.test(metin) || /(?:^|[^\p{L}])(?:öldür|ölüm|ölüyor|öldü|ölür|ölecek|ölen|ölmüş)\p{L}*/u.test(tr);
}
const metni = el => [el.textContent, ...[el, ...el.querySelectorAll("[alt],[title],[aria-label]")]
  .flatMap(e => [e.getAttribute("alt"), e.getAttribute("title"), e.getAttribute("aria-label")])].join(" ");

function tara() {
  document.querySelectorAll("[data-kalkan]").forEach(e => e.removeAttribute("data-kalkan"));
  if (!desen) return;
  document.querySelectorAll(KUTULAR + ",h1,h2,h3,p,img").forEach(el => {
    const m = metni(el);
    if (m.length < 3000 && eslesir(m)) ort(el);
  });
  // Başlığı eşleşen sayfada yalnızca video oynatıcıyı ört
  if (eslesir(document.title)) document.querySelectorAll("video").forEach(v =>
    ort(v.closest("#movie_player") || v.parentElement));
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
}).observe(document.body, { childList: true, subtree: true, characterData: true });
chrome.storage.onChanged.addListener(ayarla);
ayarla();
