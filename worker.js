importScripts("model.js","inspect.js");
async function classify(frame) {
  if (globalThis.LanguageModel) return inspect(frame);
  // Chrome versions exposing the model only in a document need a local page.
  if (!await chrome.offscreen.hasDocument()) {
    await chrome.offscreen.createDocument({
      url:"local.html",reasons:["BLOBS"],
      justification:"Convert a sampled video frame to a local image Blob for on-device classification."
    });
  }
  return chrome.runtime.sendMessage({type:"localFrame",frame});
}
let busy=false;
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg?.type!=="checkFrame" || !/^https:\/\/(?:[\w-]+\.)*(?:x|twitter)\.com\//i.test(sender.url||"") ||
    typeof msg.frame!=="string" || msg.frame.length>350000 || !msg.frame.startsWith("data:image/jpeg;base64,")) return;
  if(busy){ reply("busy"); return; }
  busy=true;
  classify(msg.frame).catch(()=>"error").then(result=>{busy=false; reply(result)});
  return true;
});
