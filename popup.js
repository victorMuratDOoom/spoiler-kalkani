const $ = id => document.getElementById(id);
chrome.storage.sync.get({ acik: true, secici: true, siki: false, ekstra: "" }).then(a => {
  $("secici").checked = a.secici;
  $("acik").checked = a.acik; $("siki").checked = a.siki; $("ekstra").value = a.ekstra;
});
document.addEventListener("change", () =>
  chrome.storage.sync.set({ secici: $("secici").checked, acik: $("acik").checked, siki: $("siki").checked, ekstra: $("ekstra").value }));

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
  $("indir").hidden = true;
  $("durum").textContent = "Sürüm kontrol ediliyor…";
  try {
    const cevap = await fetch("https://raw.githubusercontent.com/muratberkaykazanci-creator/spoiler-kalkani/main/manifest.json", {
      cache:"no-store", credentials:"omit", referrerPolicy:"no-referrer", signal:AbortSignal.timeout(8000)
    });
    if (!cevap.ok) throw Error();
    const bilgi = await cevap.json();
    if (bilgi.name !== chrome.runtime.getManifest().name) throw Error();
    const yeni = dahaYeni(bilgi.version, kurulu);
    $("indir").hidden = !yeni;
    $("durum").textContent = yeni ? "Yeni sürüm hazır · " + bilgi.version : "Sürümün güncel.";
  } catch {
    $("durum").textContent = "GitHub sürümü kontrol edilemedi. Tekrar dene.";
  } finally {
    $("kontrol").disabled = false;
  }
}
$("kontrol").addEventListener("click", kontrol);
kontrol();
