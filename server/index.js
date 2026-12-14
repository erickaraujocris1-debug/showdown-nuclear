// Servidor do Showdown Nuclear (fase 1: teste de ping). Sem dependencias.
const http=require('http');
const PORT=process.env.PORT||3000;
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET,OPTIONS','access-control-allow-headers':'*','cache-control':'no-store'};
http.createServer((req,res)=>{
 if(req.method==='OPTIONS'){res.writeHead(204,cors);return res.end()}
 if(req.url.startsWith('/ping')){res.writeHead(200,{...cors,'content-type':'application/json'});return res.end(JSON.stringify({t:Date.now(),ok:1}))}
 res.writeHead(200,{...cors,'content-type':'text/plain'});res.end('showdown-server ok');
}).listen(PORT,()=>console.log('showdown-server na porta',PORT));
