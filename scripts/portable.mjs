import {build} from 'vite'
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
const files={}
for (const folder of ['/', '/art/']) {
  for(const file of readdirSync('public'+folder).filter(n=>n.endsWith('.svg'))){
    files[folder+file]='data:image/svg+xml;base64,'+readFileSync('public'+folder+file,'base64')
  }
}
const result=await build({logLevel:'error',build:{write:false,modulePreload:false,rollupOptions:{output:{inlineDynamicImports:true}}}})
const js=result.output.find(o=>o.type==='chunk').code
const css=result.output.find(o=>o.fileName.endsWith('.css')).source
writeFileSync('NeuroBee.html',`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NeuroBee | Brain Bee practice</title><style>${css}</style></head><body>
<div id="root"></div><script>${Array.from({length:124},(_,i)=>existsSync(".brainfacts/page-"+String(i+6).padStart(3,"0")+".jpg")).every(Boolean)?"globalThis.brainFactsLocal=true;":""}globalThis.neurobeeImages=${JSON.stringify(files)};
${js.replace(/<\/script/gi,'<\\/script')}</script></body></html>`)
