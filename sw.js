/* 321教會歷史 Service Worker（up1205）
   ‧ 快取名稱前綴 hist321-（與其他 321 App 不撞；舊的 h321-1.7.* 在啟用時一併清掉）
   ‧ HTML／JS／JSON 網路優先（cache:'no-cache'），離線才用快取；導覽請求退回 index.html
   ‧ 預快取新增的模組檔；version.json 永遠不進快取；影音與 Range 請求不攔截 */
var V='hist321-1.8.202612220730-up1205-st1205-pn1220-gn1220bc-bg1221h-rs1222-pn1222-au1222-vs1224-vs2-sh1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-srch1231';
var VER='1.8.202612220730-up1205-st1205-pn1220-gn1220bc-bg1221h-rs1222-pn1222-au1222-vs1224-vs2-sh1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-srch1231';
var PFX='hist321-';
var CORE=['./','index.html','index.json','verses.json','manifest.json','icon-192.png','icon-512.png','img/cover-tc.jpg','tts321.js','bgm321.js','xz2.js','xzm.js','qrcode.js','studio.js','media.js','peerjs.min.js','t2s.json','en/index.json','verses-en.json'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V&&(k.indexOf(PFX)===0||/^h321-1\.7\./.test(k))}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}).then(function(){return self.clients.matchAll({type:'window',includeUncontrolled:true})}).then(function(cs){cs.forEach(function(c){try{if(c.url.indexOf(self.registration.scope)===0)c.postMessage({t:'sw-updated',v:VER})}catch(x){}})}))});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.headers.get('range')||/\.(mp3|m4a|aac|mp4|webm|wav|ogg|mov)$/i.test(u.pathname))return;
 if(/version\.json$/.test(u.pathname)){e.respondWith(fetch(u.pathname+'?t='+Date.now(),{cache:'no-store'}).catch(function(){return new Response('{}',{headers:{'Content-Type':'application/json'}})}));return}
 var nav=r.mode==='navigate',fresh=nav||/\.(html|js|json|css)$/i.test(u.pathname)||u.pathname.slice(-1)==='/';
 if(fresh){
  var key=u.origin+u.pathname;
  e.respondWith(fetch(nav?u.origin+u.pathname+u.search:r,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(nav?'index.html':key,cp)})}return res}).catch(function(){return caches.open(V).then(function(c){return c.match(nav?'index.html':key,{ignoreSearch:true}).then(function(h){return h||(nav?c.match('./'):null)||Response.error()})})}));
  return}
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){return hit||fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res})})}));
});
