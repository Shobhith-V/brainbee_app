import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=file=>JSON.parse(readFileSync('content/'+file+'.json','utf8'))
const paths=['neuroanatomy','taste-smell','development','imaging','stress','addiction','neurology','psychiatry']
const lessons=paths.flatMap(k=>load('lessons/'+k))
for(const key of paths){
  const linked=load('lessons/'+key).filter(l=>l.id!=='challenge').flatMap(l=>l.practice)
  assert.deepEqual(new Set(linked),new Set(load('questions/'+key).map(q=>q.id)),key)
}
const anatomy=load('questions/neuroanatomy')
const {sources}=load('catalog')
const all=new Set(paths.flatMap(k=>load('questions/'+k).map(q=>q.id)))
const starters=load("starters")
assert.deepEqual(new Set(Object.keys(starters)),new Set(lessons.map(l=>l.id)))
const taught=new Set()
const prompts=new Set()
assert.equal(lessons.length,31)
assert.equal(new Set(lessons.map(l=>l.id)).size,lessons.length)
function unique(text){
  assert(text.trim()&&!prompts.has(text),text)
  prompts.add(text)
}
for(const l of lessons){
  const start=starters[l.id]
  unique(start.prompt);unique(start.teach)
  assert(start.reason&&start.options[start.answer]&&new Set(start.options).size===2)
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
console.log('31 lessons, 93 cues, 62 checks and all eight courses’ question links passed')

const book=load('brain-facts'), glossary=load('glossary')
assert.deepEqual(book.map(c=>c.lessons[0].page),[4,10,18,26,32,38,44,49,53,59,66,71,76,81,88,96,105,112,118])
const pages=book.flatMap(c=>c.lessons)
assert.deepEqual(pages.map(l=>l.page),Array.from({length:118},(_,i)=>i+4))
const lengths=[]
const words=text=>text.trim().split(/\s+/).length
for(const l of pages){
  for(const field of ['title','hook','recall','body','answer','followup','explanation'])unique(l[field])
  const fields=['exampleTitle','example','activity','model','memory']
  for(const field of fields)unique(l[field])
  assert.equal(new Set([l.page,...l.connections]).size,3)
  assert.equal(l.connections.length,2)
  const group=[l,...l.connections.map(n=>pages.find(p=>p.page===n))]
  assert(group.every(Boolean))
  const checks=group.flatMap(p=>[p.recall,p.followup])
  assert.equal(new Set(checks).size,6)
  const count=[l.hook,l.example,l.activity,l.model,l.memory,...group.flatMap(p=>
    [p.body,p.recall,p.answer,p.followup,p.explanation])].reduce((n,s)=>n+words(s),0)
  lengths.push(count)
  // Planning estimates only. Include time for the activity and six spoken answers.
  assert(count/180+2+checks.length*40/60>=8 && count/120+3+checks.length*50/60<=12,l.title)
}
console.log('Active lesson words',Math.min(...lengths),Math.max(...lengths))
assert.deepEqual(Array.from({length:6},(_,i)=>glossary.filter(g=>g.page===i+122).length),[27,28,29,34,29,30])
assert.equal(glossary.length,177)
assert.equal(new Set(glossary.map(g=>g.term)).size,177)
assert.equal(new Set(glossary.map(g=>g.definition)).size,177)
console.log('Brain Facts introduction, 18 chapters, 118 consecutive pages and 177 glossary entries passed')
