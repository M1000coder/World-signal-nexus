const fs=require('fs'),path=require('path'),http=require('http'),{spawn}=require('child_process');
const root=path.join(__dirname,'..');let n=0;function ok(c,m){n++;if(!c)throw new Error(m)}
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const server=fs.readFileSync(path.join(root,'mcp/server.js'),'utf8');
ok(!app.includes('let events=W.simulate'),'app starts with no simulated events');
ok(app.includes('let events=[]')&&app.includes('demoEvents'),'real and demo state separated');
ok(!index.includes('Direct automatique')&&!index.includes('propMode')&&!app.includes('approveProp'),'no direct/approve execution UI');
ok(index.includes('Nexus places no order')&&index.includes('DEMO ONLY'),'clear no-order and demo labels');
ok(!server.includes('simulate(')&&server.includes('investment_information'),'mcp no simulated fallback');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.md':'text/markdown'};
const srv=http.createServer((req,res)=>{const rel=req.url==='/'?'index.html':req.url.slice(1);const file=path.join(root,rel);if(!file.startsWith(root)||!fs.existsSync(file)){res.writeHead(404);return res.end('not found')}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'text/plain'});fs.createReadStream(file).pipe(res)});
srv.listen(0,'127.0.0.1',async()=>{
  try{
    const port=srv.address().port;
    for(const p of ['/','/core.js','/app.js','/styles.css']){const r=await fetch('http://127.0.0.1:'+port+p);ok(r.ok,'http smoke '+p);const t=await r.text();ok(t.length>100,'http body '+p)}
    const child=spawn(process.execPath,[path.join(root,'mcp/server.js')],{stdio:['pipe','pipe','pipe']});
    let out='';child.stdout.on('data',d=>out+=d);
    child.stdin.write(JSON.stringify({jsonrpc:'2.0',id:1,method:'initialize',params:{}})+'\n');
    child.stdin.write(JSON.stringify({jsonrpc:'2.0',id:2,method:'tools/list',params:{}})+'\n');
    child.stdin.write(JSON.stringify({jsonrpc:'2.0',id:3,method:'tools/call',params:{name:'search_events',arguments:{live:false}}})+'\n');
    await new Promise(r=>setTimeout(r,500));child.kill();
    const rows=out.trim().split('\n').map(x=>JSON.parse(x));
    ok(rows[0].result.serverInfo.version==='6.0.0','mcp version 6');
    ok(rows[1].result.tools.some(t=>t.name==='investment_information')&&!rows[1].result.tools.some(t=>t.name==='paper_proposals'),'mcp tools renamed');
    const search=rows[2].result.structuredContent;ok(search.events.length===0&&search.simulated===false,'mcp smoke empty real search');
    console.log('smoke tests',n,'OK');
  }finally{srv.close()}
});
