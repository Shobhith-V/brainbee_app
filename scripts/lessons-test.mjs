import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=file=>JSON.parse(readFileSync('content/'+file+'.json','utf8'))
const lessons=load('lessons/neuroanatomy')
const anatomy=load('questions/neuroanatomy')
const {sources}=load('catalog')
const all=new Set(anatomy.map(q=>q.id))
const taught=new Set()
const prompts=new Set()
assert.equal(lessons.length,10)
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length)
function unique(text){
  assert(text.trim()&&!prompts.has(text),text)
  prompts.add(text)
}
for(const l of lessons){
  assert(l.title&&l.goal&&l.intro&&l.example&&l.focus.detail)
  assert(l.explore.length>=3&&l.practice.length&&l.refs.length)
  assert.equal(l.cues.length,3)
  assert.equal(l.checks.length,2)
  assert(l.refs.some(r=>r.startsWith('BF')))
  for(const r of l.refs){
    if(['RU','TBB','GUIDE','REVIEW','JH'].includes(r))continue
    const book=sources[r.slice(0,2)]
    const n=Number(r.slice(2))
    assert(book&&Number.isInteger(n)&&n>0&&n<=book.pages,r)
  }
  for(const id of l.practice){
    assert(all.has(id),id)
    if(l.id!=='challenge')taught.add(id)
  }
  for(const c of l.cues){
    unique(c.prompt);unique(c.hook)
    assert(c.link&&c.answer)
  }
  for(const q of l.checks){
    unique(q.prompt)
    assert(q.answer&&q.why&&new Set([q.answer,...q.other]).size===3)
  }
}
assert.deepEqual(taught,all)
assert.deepEqual(new Set(lessons.find(l=>l.id==='challenge').practice),all)
console.log('Ten lessons, 30 cues, 20 checks and all anatomy question links passed')
