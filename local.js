chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if (msg?.type!=="localFrame" || sender.tab || sender.id!==chrome.runtime.id) return;
  inspect(msg.frame).then(reply,()=>reply("error"));
  return true;
});
