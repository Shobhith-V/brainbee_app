import {createRequire} from 'node:module'
import {spawn} from 'node:child_process'
const require=createRequire(import.meta.url)
const next=require.resolve.paths('next') && (()=>{try{return require.resolve('next/dist/bin/next')}catch{return null}})()
if(next){
  const child=spawn(process.execPath,[next,'dev',...process.argv.slice(2)],{stdio:'inherit'})
  child.on('exit',code=>process.exit(code??1))
}else{
  console.log('Next.js unavailable. Starting the Vite preview.')
  const {createServer}=await import('vite')
  const server=await createServer({server:{port:3000}})
  await server.listen()
  server.printUrls()
}
