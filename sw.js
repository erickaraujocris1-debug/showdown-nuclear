const C='sn-20261212143239';
const CORE=['/manifest.webmanifest','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin&&!u.host.includes('fonts.g'))return;
  if(u.pathname.endsWith('version.json')||u.pathname.endsWith('avisos.json'))return;
  const nav=r.mode==='navigate';
  // rede primeiro (pega atualização). Se a rede demorar mais de 3s, mostra a cópia salva pra abrir rápido; offline também usa a cópia.
  const net=fetch(r).then(res=>{if(res.ok&&u.origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(nav?'/':r,cp)).catch(()=>{})}return res});
  const fb=()=>caches.match(nav?'/':r).then(m=>m||caches.match('/'));
  e.respondWith(nav?Promise.race([net.catch(()=>fb()),new Promise(res=>setTimeout(()=>fb().then(m=>m&&res(m)),3000))]).then(x=>x||net):net.catch(fb));
});
