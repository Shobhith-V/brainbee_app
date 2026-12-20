import assert from 'node:assert/strict'
import ts from 'typescript'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const require=createRequire(new URL('../app/bank.ts',import.meta.url))
const source=readFileSync('app/bank.ts','utf8')
const {outputText}=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2020}})
const api={}
new Function('exports','require',outputText)(api,require)
const {bank,daily,correct,solution}=api
assert.equal(bank.length,360)
assert.equal(api.topics.length,12)
for(const topic of api.topics){
  assert.equal(topic.items.length,30,topic.name)
  assert([...daily(new Date(2026,11,31)),...daily(new Date(2027,0,1))].some(q=>topic.items.includes(q)))
  assert(readFileSync('public/art/'+topic.art+'.svg','utf8').includes('<svg'))
}
assert.equal(new Set(daily()).size,10)
assert.deepEqual(daily(),daily())
for(const q of bank){
  const a=q.answer
  const values=['match','order'].includes(q.format)?Object.values(a):[solution(q)]
  assert(correct(q,values),q.id)
  assert(!correct(q,values.map(()=>'?')),q.id)
  if(q.format==='short')for(const alias of a)assert(correct(q,['  '+alias.toUpperCase()+' ']))
  if(q.options)for(const option of q.options)assert.equal(correct(q,[option]),option===a)
  if(q.asset)assert.deepEqual(readFileSync('content/images/'+q.asset+'.svg'),readFileSync('public/'+q.asset+'.svg'))
}
console.log('All 360 scoring checks, diagrams and daily selection passed')
