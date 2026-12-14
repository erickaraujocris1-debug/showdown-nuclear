// Servidor do Showdown Nuclear (fase 1: teste de ping). Sem dependencias.
const http=require('http');
const PORT=process.env.PORT||3000;
const TESTE=`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;background:#111;color:#eee;padding:24px;text-align:center"><h2>Teste de ping</h2><div id=r style="font-size:56px;margin:24px 0">...</div><div id=d style="opacity:.7"></div><script>
(async()=>{const t=[];for(let i=0;i<12;i++){const a=performance.now();try{await fetch('/ping?x='+i+Math.random(),{cache:'no-store'});t.push(performance.now()-a)}catch(e){}
document.getElementById('d').textContent='medindo '+(i+1)+'/12';await new Promise(r=>setTimeout(r,250))}
t.shift();t.sort((a,b)=>a-b);const m=t[t.length>>1]||0;document.getElementById('r').textContent=Math.round(m)+' ms';
document.getElementById('d').textContent='mediana de '+t.length+' medidas · melhor '+Math.round(t[0])+' ms · pior '+Math.round(t[t.length-1])+' ms'})()
</script>`;
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET,OPTIONS','access-control-allow-headers':'*','cache-control':'no-store'};
http.createServer((req,res)=>{
 if(req.method==='OPTIONS'){res.writeHead(204,cors);return res.end()}
 if(req.url.startsWith('/teste')){res.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});return res.end(TESTE)}
 if(req.url.startsWith('/ping')){res.writeHead(200,{...cors,'content-type':'application/json'});return res.end(JSON.stringify({t:Date.now(),ok:1}))}
 res.writeHead(200,{...cors,'content-type':'text/plain'});res.end('showdown-server ok');
}).listen(PORT,()=>console.log('showdown-server na porta',PORT));
