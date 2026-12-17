const $ = id => document.getElementById(id);
chrome.storage.sync.get({ exactExtras:false, vision: true, acik: true, secici: true, siki: false, ultra: false, ekstra: "" }).then(a => {
  $("exactExtras").checked = a.exactExtras;
  $("vision").checked = a.vision;
  $("ultra").checked = a.ultra;
  $("secici").checked = a.secici;
  $("acik").checked = a.acik; $("siki").checked = a.siki; $("ekstra").value = a.ekstra;
});
document.addEventListener("change", () =>
  chrome.storage.sync.set({ exactExtras:$("exactExtras").checked, ultra: $("ultra").checked, vision: $("vision").checked, secici: $("secici").checked, acik: $("acik").checked, siki: $("siki").checked, ekstra: $("ekstra").value }));

const kurulu = chrome.runtime.getManifest().version;
$("surum").textContent = "Kurulu sürüm " + kurulu;
function dahaYeni(uzak, yerel) {
  if (typeof uzak !== "string" || !/^\d{1,5}(\.\d{1,5}){0,3}$/.test(uzak)) throw Error();
  const a = uzak.split(".").map(Number), b = yerel.split(".").map(Number);
  for (let i=0; i<4; i++) {
    const fark = (a[i] || 0) - (b[i] || 0);
    if (fark) return fark > 0;
  }
  return false;
}
async function kontrol() {
  $("kontrol").disabled = true;
  $("indir").hidden = false;
  $("durum").textContent = "Sürüm kontrol ediliyor…";
  try {
    const cevap = await fetch("https://raw.githubusercontent.com/victorMuratDOoom/spoiler-kalkani/main/manifest.json?t=" + Date.now(), {
      cache:"no-store", credentials:"omit", referrerPolicy:"no-referrer", signal:AbortSignal.timeout(8000)
    });
    if (!cevap.ok) throw Error();
    const bilgi = await cevap.json();
    if (bilgi.name !== chrome.runtime.getManifest().name) throw Error();
    const yeni = dahaYeni(bilgi.version, kurulu);
    $("indir").hidden = !yeni;
    $("durum").textContent = yeni ? "Yeni sürüm hazır · " + bilgi.version : "Sürümün güncel.";
  } catch {
    $("durum").textContent = "GitHub’a ulaşılamadı. ZIP bağlantısını deneyebilirsin.";
  } finally {
    $("kontrol").disabled = false;
  }
}
$("kontrol").addEventListener("click", kontrol);
kontrol();

$("reload").onclick = () => chrome.runtime.reload();

async function modelState() {
  let state;
  try { state=await globalThis.LanguageModel?.availability(modelOptions); } catch {}
  $("prepare").hidden=state!=="downloadable" && state!=="downloading";
  $("ai").textContent=state==="available" ? "Model hazır. Örnek kareler cihazda incelenir. Bazı sahneler kaçabilir." :
    $("prepare").hidden ? "Bu tarayıcıda görüntü modeli kullanılamıyor. Ultra modda incelenemeyen medya gizli kalır." :
    "Chrome model indirmesi gerekebilir (birkaç GB). İndirme sırasında bu menüyü açık tut.";
}
$("prepare").onclick=async()=>{
  $("prepare").disabled=true;
  try {
    const session=await LanguageModel.create({...modelOptions,monitor(m){
      m.addEventListener("downloadprogress",e=>{$("ai").textContent="Model indiriliyor %"+Math.round(100*e.loaded)});
    }});
    session.destroy(); await modelState();
  } catch { $("ai").textContent="Görüntü modeli hazırlanamadı. Metin filtresi çalışmaya devam eder."; }
  finally { $("prepare").disabled=false; }
};
modelState();
