import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const routes=new Map([
 ['/', ['scripts/random-preview.html','text/html; charset=utf-8']],
 ['/th03.data',['content/th03.data','application/octet-stream']],
 ['/native-classic.js',['build-eagler/native-classic.js','text/javascript']],
 ['/native-classic.wasm',['build-eagler/native-classic.wasm','application/wasm']],
 ['/managed-data.mjs',['web/managed-data.mjs','text/javascript']],
 ['/story-languages.mjs',['../../common/contracts/th03/story-languages.mjs','text/javascript']],
 ['/game.otf',[process.argv[3]||'build-eagler/fonts/game.otf','font/otf']]
]);
const server=createServer(async(req,res)=>{
 const route=routes.get(new URL(req.url,'http://localhost').pathname);
 if(!route)return res.writeHead(404).end();
 const bytes=await readFile(resolve(root,route[0]));
 res.writeHead(200,{'Content-Type':route[1],'Cache-Control':'no-store'}).end(bytes);
});
server.listen(Number(process.argv[2]||18364),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'));
