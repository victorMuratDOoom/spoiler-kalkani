const TEMEL = ["avengers", "doomsday", "yenilmezler", "doctor doom", "doktor doom", "dr. doom", "victor von doom", "russo brothers", "russo kardeşler"];
const SIKI = ["marvel", "mcu", "thor", "loki", "steve rogers", "captain america", "kaptan amerika", "chris evans", "chris hemsworth", "robert downey", "tom hiddleston", "anthony mackie", "fantastic four", "fantastik dörtlü", "x-men", "thunderbolts", "wakanda", "shuri", "deadpool", "wolverine"];
const KUTULAR = [
  "ytd-rich-item-renderer", "ytd-video-renderer", "ytd-compact-video-renderer", "yt-lockup-view-model",
  "ytd-comment-thread-renderer", "ytm-shorts-lockup-view-model", "ytd-reel-video-renderer",
  "article", "shreddit-post", "shreddit-comment", "div.g", "div.MjjYud", "li", "figure"
].join(",");

let ultra = false, secici, ekstraDesen, desen = null, zamanlayici;

const stil = document.createElement("style");
stil.textContent = `[data-kalkan][data-sk-relative]{position:relative!important}
[data-kalkan]:not(img){overflow:hidden!important}
[data-kalkan]:not(img)::after{content:"Şşşş! Görmek için tıkla";position:absolute;inset:0;z-index:2147483646;display:flex;align-items:flex-end;justify-content:center;box-sizing:border-box;padding-bottom:4px;cursor:pointer;color:#e8f5ee;font:600 13px system-ui;background:#10231c url("${chrome.runtime.getURL("ikon128.png")}") center/auto 60% no-repeat}
img[data-kalkan]{filter:brightness(0)!important}`;
document.documentElement.append(stil);
const ultraStil = document.createElement("style");
ultraStil.textContent = '[data-kalkan]:not(img){isolation:isolate!important} [data-kalkan]:not(img) *{visibility:hidden!important} html[data-ultra] [data-kalkan]:not(img)::after{content:"Ultra Protection — koruma etkin";cursor:default}';
document.documentElement.append(ultraStil);
addEventListener("play", e => { if ((ultra || (strictMode && desen && avengersSearch())) && xSitesi && e.target instanceof HTMLVideoElement && e.target.closest("[data-kalkan],[data-sk-wait]")) e.target.pause(); }, true);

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
const risk = /\b(?:spoiler\w*|spoyler\w*|sizinti\w*|sizdi\w*|sizdir\w*|leak\w*|final(?:i\w*|de\w*|e|den)?|ending\w*|ends? with|post credits?\w*|mid credits?\w*|jenerik sonrasi\w*|kredi sonrasi\w*|son sahne\w*|ilk \d+ dakika\w*|plot\w*|olay orgusu\w*|senaryo\w*|cameo\w*|surpriz karakter\w*|twist\w*|dies|died|dead|death\w*|kills?|killed|ihanet\w*|betray\w*|geri donuyor\w*|hayatta kaliyor\w*|setten goruntu\w*|set photos?|revealed)\b/;
let strictMode, exactExtras, extraGlobal;
const direct = /d[o0][o0]ms[ _-]?day|avengers[ _-]?5\b|(?:doctor|doktor|dr\.?)\s*d[o0][o0]m\b|victor von doom|毁灭博士|毀滅博士|ドゥームズデイ|둠스데이|دكتور دوم|доктор дум|डॉक्टर डूम|ডক্টর ডুম|docteur fatalis|doctor muerte|doutor destino/u;
const related = derle([...TEMEL,...SIKI,"rdj","doom","secret wars","secretwars","steve","strange","fantasticfour"]);
const intl = /复仇者联盟|復仇者聯盟|漫威|アベンジャーズ|マーベル|어벤져스|마블|المنتقمون|مارفل|мстители|марвел|एवेंजर्स|मार्वल|অ্যাভেঞ্জার্স|মার্ভেল|vengadores|vingadores|vengeurs/u;
const clues = /剧透|劇透|末日之战|末日之戰|ネタバレ|스포일러|حرق الأحداث|спойлер|судный день|स्पॉइलर|স্পয়লার|filtraci[oó]n|fuite|vazamento|bocoran|kiamat|\b(?:fragman|trailer|teaser|leaks?|leaked|sızıntı|sızdırıldı)\b/u;
// Keep Turkish vowels distinct: "oluyor" is usually unrelated.
const deathCue = /(?<![\p{L}\p{N}])(?:ölüyo(?:r\p{L}*|muş|du|m|sun)?|ölüy[oö]+|öl(?:ecek|cek|ücek|müş|dür|üm|dü|ür|en)\p{L}*|ol(?:ucek|cek|duruldu))(?![\p{L}\p{N}])/u;
const asciiQuestion = /(?<!\p{L})oluyo\s+mu(?!\p{L})/u;
const characterCue = derle(SIKI);
function riskText(konu) {
  const metin = konu.normalize("NFD").replace(/\p{M}/gu, "").replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(?:final (?:trailer|fragman\w*)|spoilers? free|spoilerfree|no spoilers?|without spoilers?|spoilersiz\w*|spoylersiz\w*|spoiler (?:yok\w*|icermiyor|icermez|icermeyen|vermeden|bulunmuyor))\b/g, " ");
  // Spoiler hakkında tepki veya kaçınma ifadesini çıkar, diğer ipuçlarını koru.
  const kalan = metin.replace(/\b(?:spoiler|spoyler)(?:lar|dan|lardan)? (?:verildigini (?:duyunca|gorunce|duydum)|verme(?:yin|senize)?|yememek|yemeden|yemekten|yedigim(?:de)?|yiyince|yedim|istemiyorum|kacinmak|korunmak|engellemek|uyarisi yok)\b/g, " ");
  return kalan;
}
function eslesir(m) {
  m = m.normalize("NFKC").replace(/\p{Cf}/gu,"");
  const en = m.toLowerCase(), tr = m.toLocaleLowerCase("tr");
  const extra = ekstraDesen && (ekstraDesen.test(en) || ekstraDesen.test(tr));
  if (extra && (exactExtras || !(strictMode || ultra))) return true;
  const death = deathCue.test(tr) || asciiQuestion.test(tr);
  if (death && (characterCue.test(en) || extra)) return true;
  const konu = tr.replace(/avengersdoomsday/g, "avengers doomsday").replace(/doomsday(spoiler|leak)/g, "doomsday $1");
  if (ultra || strictMode) {
    if (direct.test(en)) return true;
    const topic = related.test(en) || intl.test(en);
    if (!topic && !extra) return false;
    // Generic words from imported lists cannot supply their own context.
    const context = topic ? en : en.replace(extraGlobal," ");
    if (clues.test(context)) return true;
    if (!topic) return risk.test(riskText(context));
  } else {
    if (!direct.test(en) && !desen.test(konu) && !desen.test(en)) return false;
    if (!secici) return true;
  }
  const kalan = riskText(konu);
  return risk.test(kalan) || death;
}
const metni = el => [el.textContent, ...[el, ...el.querySelectorAll("[alt],[title],[aria-label]")]
  .flatMap(e => [e.getAttribute("alt"), e.getAttribute("title"), e.getAttribute("aria-label")])].join(" ");

const videoAlan = 'video,iframe,[data-testid="videoPlayer"],[data-testid="videoComponent"],#movie_player,ytd-thumbnail,yt-thumbnail-view-model';
const yaziAlan = '[data-testid="tweetText"],#video-title,.yt-lockup-metadata-view-model__title,h1,h2,h3,p,figcaption,[slot="title"],[slot="text-body"]';
let vision = true, scanning = false, retryAfter = 0;
const mediaSelector = 'video,iframe,[data-testid="tweetPhoto"],[data-testid="videoPlayer"],[data-testid="videoComponent"],[data-testid="card.wrapper"] img,img[src*="pbs.twimg.com/media/"]';
const results = new WeakMap();
let epoch = 0;
const key = el => JSON.stringify([el.closest('article,[data-testid="tweet"]')?.querySelector("time")?.closest("a")?.pathname,el.src,el.currentSrc,el.srcset,el.poster,
  el.tagName==="VIDEO" ? Math.floor(el.currentTime/4) : 0]);
function status(el) {
  const item = results.get(el);
  return item?.key===key(el) ? item : null;
}
function mediaState(post) {
  let hit=false;
  for (const area of post.querySelectorAll(mediaSelector)) {
    const items=area.matches("video,img") ? [area] : [...area.querySelectorAll("video,img")];
    const states=items.map(el=>status(el)?.result);
    if (vision && (ultra || area.matches("video")) && states.includes("hit")) hit=true;
    const wait=ultra && (!vision || !items.length || states.some(state=>state!=="clear"));
    area.toggleAttribute("data-sk-wait",wait);
    if (wait) for (const el of items) if (el.tagName==="VIDEO" && !el.paused) el.pause();
  }
  return hit;
}
ultraStil.textContent += '[data-sk-wait]{opacity:0!important;pointer-events:none!important}';
function snapshot(el,w,h) {
  const canvas=document.createElement("canvas");
  const scale=Math.min(1,512/Math.max(w,h));
  canvas.width=Math.max(1,Math.round(w*scale));
  canvas.height=Math.max(1,Math.round(h*scale));
  canvas.getContext("2d").drawImage(el,0,0,canvas.width,canvas.height);
  return canvas.toDataURL("image/jpeg",0.8);
}
async function frame(el,w,h) {
  try { return snapshot(el,w,h); }
  catch (error) {
    // Retry only public X media, without credentials.
    const src=new URL(el.currentSrc || el.src);
    if (el.tagName!=="IMG" || src.origin!=="https://pbs.twimg.com" || !src.pathname.startsWith("/media/")) throw error;
    const copy=new Image();
    copy.crossOrigin="anonymous";
    copy.referrerPolicy="no-referrer";
    copy.src=src.href;
    await copy.decode();
    return snapshot(copy,w,h);
  }
}
let cursor=0;
async function scanVideos() {
  if (!vision || !desen || document.hidden || scanning || Date.now()<retryAfter || !chrome.runtime.id) return;
  scanning=true;
  const generation=epoch;
  try {
    const list=document.querySelectorAll(':is(article,[data-testid="tweet"]) :is(video,[data-testid="tweetPhoto"] img,[data-testid="card.wrapper"] img,img[src*="pbs.twimg.com/media/"])');
    for (let n=0;n<list.length;n++) {
      const el=list[cursor++ % list.length];
      const video=el.tagName==="VIDEO";
      if ((!video && !ultra) || el.closest("[data-kalkan]")) continue;
      const prior=status(el);
      if (prior && prior.retry>Date.now()) continue;
      const w=video?el.videoWidth:el.naturalWidth, h=video?el.videoHeight:el.naturalHeight;
      if (!w || !h || (video?el.readyState<2:!el.complete)) continue;
      const box=el.getBoundingClientRect();
      if (!box.width || box.bottom<0 || box.top>innerHeight) continue;
      const before=key(el);
      let result;
      try {
        const data=await frame(el,w,h);
        if (generation!==epoch || !el.isConnected || before!==key(el)) return;
        result=await chrome.runtime.sendMessage({type:"checkFrame",frame:data});
      } catch { result="error"; }
      if (generation!==epoch || !el.isConnected || before!==key(el)) return;
      if (result==="busy") return;
      if (result==="unavailable") retryAfter=Date.now()+30000;
      const retry=["clear","hit"].includes(result)?Infinity:Date.now()+30000;
      results.set(el,{key:before,result,retry});
      tara();
      return;
    }
  } finally { scanning=false; }
}
if (xSitesi) {
  setInterval(scanVideos,1000);
  for (const event of ["load","loadeddata","seeking","timeupdate","emptied"]) {
    addEventListener(event,e=>{
      const el=e.target;
      if (!ultra || !el.matches?.("video,img") || !el.closest('article,[data-testid="tweet"]')) return;
      if (event!=="timeupdate" || !status(el)) tara();
    },true);
  }
}

function avengersSearch() {
  if (!xSitesi || !/^\/search\/?$/.test(location.pathname)) return false;
  const q = new URLSearchParams(location.search).get("q") || "";
  return /(?<![\p{L}\p{N}])(?:avengers(?:doomsday|5)?|yenilmezler|doomsday)(?![\p{L}\p{N}])/iu.test(q.normalize("NFKC"));
}
function searchRisk(text) {
  const clean = text.normalize("NFKC").replace(/\p{Cf}/gu,"").toLowerCase();
  if (direct.test(clean) || /d[\s._*-]*[o0][\s._*-]*[o0][\s._*-]*m[\s._*-]*s[\s._*-]*d[\s._*-]*a[\s._*-]*y/u.test(clean)) return true;
  if (clues.test(clean) || deathCue.test(clean)) return true;
  const folded = clean.normalize("NFD").replace(/\p{M}/gu,"").replace(/ı/g,"i");
  return risk.test(riskText(clean)) || /\b(?:footage|after credits?|end credits?|set videos?|setten|sahnesi|goruntuleri|spoilerlar|rdj)\b|泄露|洩漏|结局|結局|彩蛋|流出|유출|تسريب|утечк/u.test(folded);
}

function xRows(search) {
  const notices = /^\/notifications(?:\/|$)/.test(location.pathname);
  const selector = 'article,[data-testid="tweet"],[data-testid="notification"],[data-testid="toast"],[data-testid="tweetText"]'
    + (search ? ',[data-testid="cellInnerDiv"],[data-testid="mediaGridItem"],[data-testid="card.wrapper"]' : '')
    + (notices ? ',[data-testid="cellInnerDiv"],[role="listitem"]' : '');
  return [...document.querySelectorAll(selector)].filter(el=>!el.parentElement?.closest(selector));
}

// Separate adjacent labels, reply text and counts without losing split words.
function xText(post) {
  const walker = document.createTreeWalker(post, NodeFilter.SHOW_TEXT);
  const parts = [metni(post)];
  for (let node=walker.nextNode(); node; node=walker.nextNode()) parts.push(node.nodeValue);
  for (const label of post.querySelectorAll('[data-testid="tweetText"],[lang]')) parts.push(label.textContent);
  return parts.join(" ").replace(/\s+/g," ");
}

function tara() {
  // Belge sırasıyla tara. Açılmış bir kartın içini ikinci kez kapatma.
  for (const el of document.querySelectorAll("[data-sk-wait]")) {
    if (!ultra || !el.matches(mediaSelector) || !el.closest('article,[data-testid="tweet"]')) el.removeAttribute("data-sk-wait");
  }
  const hedef = new Map(), islenen = new Set();
  function ekle(el, id) {
    islenen.add(el);
    if (ultra || !acilanlar.has(id)) hedef.set(el, id);
  }
  if (desen) {
    if (xSitesi) {
      const search = avengersSearch();
      for (const post of xRows(search)) {
        const m = xText(post);
        const hit = mediaState(post);
        const match = eslesir(m) || hit || (search && searchRisk(m));
        if (match) ekle(post,kimlik(post,m));
        else if (search && strictMode && !ultra) {
          // Keep unverified thumbnails covered, leaving unrelated text readable.
          for (const media of post.querySelectorAll(mediaSelector)) {
            media.setAttribute("data-sk-wait","");
            if (media.tagName==="VIDEO" && !media.paused) media.pause();
          }
        }
      }
    }
    document.querySelectorAll(KUTULAR + ",h1,h2,h3,p,img").forEach(el => {
      if (xSitesi && (el.closest('article,[data-testid="tweet"]') || el.querySelector('article,[data-testid="tweet"]'))) return;
      if (xSitesi && islenen.has(el)) return;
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
      el.removeAttribute("data-sk-relative");
      ortuler.delete(el);
    }
  });
  hedef.forEach((id, el) => {
    el.querySelectorAll("video").forEach(v=>v.pause());
    if (ortuler.get(el) === id && el.hasAttribute("data-kalkan")) return;
    ortuler.set(el,id);
    if (getComputedStyle(el).position === "static") el.setAttribute("data-sk-relative", "");
    el.setAttribute("data-kalkan", "");
    if (id.startsWith("video:")) el.querySelectorAll("video").forEach(v=>v.pause());

  });
}

async function ayarla() {
  const a = await chrome.storage.sync.get({ exactExtras:false, vision: true, acik: true, secici: true, siki: false, ultra: false, ekstra: "" });
  vision = a.vision;
  epoch++; retryAfter=0;
  ultra = a.acik && a.ultra;
  document.documentElement.toggleAttribute("data-ultra", ultra);
  secici = ultra ? false : a.secici;
  ekstraDesen = derle(a.ekstra.split(",").flatMap(k => [k.trim().toLowerCase(), k.trim().toLocaleLowerCase("tr")]).filter(Boolean));
  extraGlobal = ekstraDesen && new RegExp(ekstraDesen.source,"gu");
  strictMode = a.siki;
  exactExtras = a.exactExtras;
  desen = a.acik ? derle(TEMEL) : null;
  tara();
}

if (xSitesi) {
  addEventListener("popstate",tara);
  globalThis.navigation?.addEventListener("currententrychange",tara);
}
new MutationObserver(() => {
  if (xSitesi) {
    if (!zamanlayici) zamanlayici=requestAnimationFrame(()=>{ zamanlayici=null; tara(); });
    return;
  }
  if (!zamanlayici) zamanlayici = setTimeout(() => { zamanlayici = null; tara(); }, 150);
}).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href","alt","title","aria-label","src","srcset","poster","data-testid","lang","role"] });
chrome.storage.onChanged.addListener(ayarla);
ayarla();
