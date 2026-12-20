import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=file=>JSON.parse(readFileSync('content/'+file+'.json','utf8'))
const paths=['neuroanatomy','taste-smell','development','imaging']
const lessons=paths.flatMap(k=>load('lessons/'+k))
for(const key of paths){
  const linked=load('lessons/'+key).filter(l=>l.id!=='challenge').flatMap(l=>l.practice)
  assert.deepEqual(new Set(linked),new Set(load('questions/'+key).map(q=>q.id)),key)
}
const anatomy=load('questions/neuroanatomy')
const {sources}=load('catalog')
const all=new Set(paths.flatMap(k=>load('questions/'+k).map(q=>q.id)))
const taught=new Set()
const prompts=new Set()
assert.equal(lessons.length,19)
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
assert.deepEqual(new Set(lessons.find(l=>l.id==='challenge').practice),new Set(anatomy.map(q=>q.id)))
console.log('19 lessons, 57 cues, 38 checks and all four courses’ question links passed')
