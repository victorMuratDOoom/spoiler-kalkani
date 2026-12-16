const TEMEL = ["avengers", "doomsday", "yenilmezler", "doctor doom", "doktor doom", "dr. doom", "victor von doom", "russo brothers", "russo kardeşler"];
const SIKI = ["marvel", "mcu", "thor", "loki", "steve rogers", "captain america", "kaptan amerika", "chris evans", "chris hemsworth", "robert downey", "tom hiddleston", "anthony mackie", "fantastic four", "fantastik dörtlü", "x-men", "thunderbolts", "wakanda", "shuri", "deadpool", "wolverine"];
const KUTULAR = [
  "ytd-rich-item-renderer", "ytd-video-renderer", "ytd-compact-video-renderer", "yt-lockup-view-model",
  "ytd-comment-thread-renderer", "ytm-shorts-lockup-view-model", "ytd-reel-video-renderer",
  "article", "shreddit-post", "shreddit-comment", "div.g", "div.MjjYud", "li", "figure"
].join(",");

let ultra = false, secici, ekstraDesen, desen = null, zamanlayici;

const stil = document.createElement("style");
stil.textContent = `[data-kalkan]:not(img){overflow:hidden!important}
[data-kalkan]:not(img)::after{content:"Şşşş! Görmek için tıkla";position:absolute;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;box-sizing:border-box;padding-bottom:4px;cursor:pointer;color:#e8f5ee;font:600 13px system-ui;background:#10231c url("${chrome.runtime.getURL("ikon128.png")}") center/auto 60% no-repeat}
img[data-kalkan]{filter:brightness(0)!important}`;
document.documentElement.append(stil);
const ultraStil = document.createElement("style");
ultraStil.textContent = '[data-kalkan]:not(img){isolation:isolate!important} [data-kalkan]:not(img) *{visibility:hidden!important} html[data-ultra] [data-kalkan]:not(img)::after{content:"Ultra Protection — koruma etkin";cursor:default}';
document.documentElement.append(ultraStil);
addEventListener("play", e => { if (ultra && xSitesi && e.target instanceof HTMLVideoElement && e.target.closest("[data-kalkan]")) e.target.pause(); }, true);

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
  if (ultra) return;
  acilanlar.add(ortuler.get(kutu));
  if (acilanlar.size > 500) acilanlar.delete(acilanlar.values().next().value);
  tara();
}, true);

const kacir = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const derle = liste => liste.length ? new RegExp(
  `(?<![\\p{L}\\p{N}])(${liste.map(kacir).join("|")})(?![\\p{L}\\p{N}])`, "u") : null;
const risk = /\b(?:spoiler\w*|spoyler\w*|sizinti\w*|sizdi\w*|sizdir\w*|leak\w*|final(?:i\w*|de\w*|e|den)?|ending\w*|ends? with|post credits?\w*|mid credits?\w*|jenerik sonrasi\w*|kredi sonrasi\w*|son sahne\w*|ilk \d+ dakika\w*|plot\w*|olay orgusu\w*|senaryo\w*|cameo\w*|surpriz karakter\w*|twist\w*|dies|death\w*|kills?|killed|ihanet\w*|betray\w*|geri donuyor\w*|hayatta kaliyor\w*|setten goruntu\w*|set photos?|revealed)\b/;
const cokDil = ["复仇者联盟","復仇者聯盟","毁灭博士","毀滅博士","末日之战","末日之戰","漫威","剧透","劇透","アベンジャーズ","ドゥームズデイ","マーベル","ネタバレ","어벤져스","둠스데이","마블","스포일러","المنتقمون","مارفل","دكتور دوم","حرق الأحداث","мстители","марвел","доктор дум","спойлер","судный день","एवेंजर्स","मार्वल","डॉक्टर डूम","স্পয়লার","অ্যাভেঞ্জার্স","মার্ভেল","ডক্টর ডুম","vengadores","vingadores","vengeurs","docteur fatalis","doctor muerte","doutor destino","filtración","filtraciones","fuite","vazamento","bocoran","pembocoran","kiamat"];
function eslesir(m) {
  if (ultra && cokDil.some(k => m.normalize("NFKC").toLowerCase().includes(k))) return true;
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
let vision = true, scanning = false, retryAfter = 0;
const hits = new Set(), seen = new Map(), cleared = new WeakMap();
const frameKey = v => (v.currentSrc || v.src || "") + ":" + Math.floor(v.currentTime/4);
const safeVideo = v => !!(v.currentSrc || v.src) && cleared.get(v) === frameKey(v);
const safeImages = new WeakMap();
function mediaKey(video) {
  const post = video.closest("article");
  const id = post?.querySelector("time")?.closest("a[href]")?.pathname?.match(/\/status\/(\d+)/)?.[1];
  const src = video.currentSrc || video.src || video.poster;
  return id ? "video:"+id+":"+[...post.querySelectorAll("video")].indexOf(video) : src ? "video:"+src : null;
}
function snapshot(video) {
  const canvas = document.createElement("canvas");
  const scale = Math.min(1,512/Math.max(video.videoWidth,video.videoHeight));
  canvas.width = Math.max(1,Math.round(video.videoWidth*scale));
  canvas.height = Math.max(1,Math.round(video.videoHeight*scale));
  canvas.getContext("2d").drawImage(video,0,0,canvas.width,canvas.height);
  return canvas.toDataURL("image/jpeg",0.8);
}
async function scanVideos() {
  if ((!vision && !ultra) || !desen || document.hidden || scanning || Date.now()<retryAfter || !chrome.runtime.id) return;
  scanning=true;
  try {
    for (const v of document.querySelectorAll("article video")) {
      const id=mediaKey(v);
      if (!id || hits.has(id) || acilanlar.has(id) || v.readyState<2 || !v.videoWidth) continue;
      const box=v.getBoundingClientRect();
      if (box.width<110 || box.height<70 || box.bottom<0 || box.top>innerHeight || box.right<0 || box.left>innerWidth) continue;
      const bucket=Math.floor(v.currentTime/4);
      if (seen.get(id)===bucket && (!ultra || safeVideo(v))) continue;
      let frame;
      try { frame=snapshot(v); } catch { seen.set(id,bucket); continue; }
      const result=await chrome.runtime.sendMessage({type:"checkFrame",frame});
      if (result==="busy") return;
      if (result!=="hit" && result!=="clear") {retryAfter=Date.now()+30000; return;}
      seen.set(id,bucket);
      if (seen.size>500) seen.delete(seen.keys().next().value);
      if (result==="clear" && ultra && v.isConnected && mediaKey(v)===id && Math.floor(v.currentTime/4)===bucket) { cleared.set(v,frameKey(v)); tara(); }
      if (result==="hit" && (vision || ultra) && desen && v.isConnected && mediaKey(v)===id) {
        hits.add(id);
        if (hits.size>500) hits.delete(hits.values().next().value);
        tara();
      }
      return;
    }
    if (ultra) for (const img of document.querySelectorAll('article [data-testid="tweetPhoto"] img,[data-testid="tweet"] [data-testid="tweetPhoto"] img')) {
      const src=img.currentSrc || img.src;
      if (!src || !img.complete || !img.naturalWidth || safeImages.get(img)===src) continue;
      const box=img.getBoundingClientRect();
      if (box.bottom<0 || box.top>innerHeight) continue;
      try {
        const canvas=document.createElement("canvas"), scale=Math.min(1,512/Math.max(img.naturalWidth,img.naturalHeight));
        canvas.width=Math.max(1,Math.round(img.naturalWidth*scale)); canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
        canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
        const result=await chrome.runtime.sendMessage({type:"checkFrame",frame:canvas.toDataURL("image/jpeg",0.8)});
        if(result==="clear" && (img.currentSrc || img.src)===src) {safeImages.set(img,src);tara();}
        else if(result!=="hit") retryAfter=Date.now()+10000;
      } catch {retryAfter=Date.now()+10000;}
      return;
    }
  } catch { retryAfter=Date.now()+10000; }
  finally { scanning=false; }
}
if (xSitesi) { setInterval(scanVideos,1400); addEventListener("timeupdate",e=>{if(ultra && e.target instanceof HTMLVideoElement && !safeVideo(e.target)) tara();},true); }

function tara() {
  // Belge sırasıyla tara. Açılmış bir kartın içini ikinci kez kapatma.
  const hedef = new Map(), islenen = new Set();
  function ekle(el, id) {
    islenen.add(el);
    if (ultra || !acilanlar.has(id)) hedef.set(el, id);
  }
  if (desen) {
    if (xSitesi) {
      for (const post of document.querySelectorAll('article,[data-testid="tweet"]')) {
        if (post.parentElement?.closest('article,[data-testid="tweet"]')) continue;
        const m = metni(post);
        const medya = post.querySelector('video,iframe,[data-testid="tweetPhoto"],[data-testid="videoPlayer"],[data-testid="videoComponent"],[data-testid="card.wrapper"]');
        const hit = [...post.querySelectorAll("video")].some(v => hits.has(mediaKey(v)));
        const videos=[...post.querySelectorAll("video")], images=[...post.querySelectorAll('[data-testid="tweetPhoto"] img')];
        const pending=medya && (post.querySelector('iframe,[data-testid="card.wrapper"]') || (!videos.length && !images.length) || videos.some(v=>!safeVideo(v)) || images.some(img=>safeImages.get(img)!==(img.currentSrc || img.src)));
        if (eslesir(m) || hit || (ultra && pending)) ekle(post,kimlik(post,m));
      }
    }
    if (!xSitesi && vision && hits.size) {
      for (const video of document.querySelectorAll("article video")) {
        const id=mediaKey(video);
        const player=video.closest('[data-testid="videoPlayer"],[data-testid="videoComponent"]') || video.parentElement;
        if (player && !player.matches("article") && hits.has(id)) ekle(player,id);
      }
    }
    document.querySelectorAll(KUTULAR + ",h1,h2,h3,p,img").forEach(el => {
      if (xSitesi && (el.closest('article,[data-testid="tweet"]') || el.querySelector('article,[data-testid="tweet"]'))) return;
      if (ultra && el.matches(KUTULAR) && eslesir(metni(el))) { ekle(el,kimlik(el,metni(el))); return; }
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
    el.querySelectorAll("video").forEach(v=>v.pause());
    if (ortuler.get(el) === id && el.hasAttribute("data-kalkan")) return;
    ortuler.set(el,id);
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    el.setAttribute("data-kalkan", "");
    if (id.startsWith("video:")) el.querySelectorAll("video").forEach(v=>v.pause());

  });
}

async function ayarla() {
  const a = await chrome.storage.sync.get({ vision: true, acik: true, secici: true, siki: false, ultra: false, ekstra: "" });
  vision = a.vision;
  if (ultra !== (a.acik && a.ultra)) seen.clear();
  ultra = a.acik && a.ultra;
  document.documentElement.toggleAttribute("data-ultra", ultra && xSitesi);
  secici = ultra ? false : a.secici;
  ekstraDesen = derle(a.ekstra.split(",").flatMap(k => [k.trim().toLowerCase(), k.trim().toLocaleLowerCase("tr")]).filter(Boolean));
  desen = a.acik ? derle([...TEMEL, ...((a.siki || ultra) ? SIKI : []), ...(ultra ? ["doom","steve","strange","doctor strange","fantasticfour","secret wars","secretwars","rdj","spoiler","spoilers","sızıntı","fragman","leak","trailer"] : [])]) : null;
  tara();
}

new MutationObserver(() => {
  if (!zamanlayici) zamanlayici = setTimeout(() => { zamanlayici = null; tara(); }, 0);
}).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href","alt","title"] });
chrome.storage.onChanged.addListener(ayarla);
ayarla();
