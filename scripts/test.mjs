import {parseHTML} from 'linkedom'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {window}=parseHTML(readFileSync('NeuroBee.html','utf8'))
const {document}=window
const stored=new Map()
Object.assign(globalThis,{window,document,HTMLElement:window.HTMLElement,localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)},ResizeObserver:class {observe(){} disconnect(){}}})
window.scrollTo=()=>{}
window.getComputedStyle=()=>({})
globalThis.requestAnimationFrame=f=>setTimeout(f,1)
const wait=()=>new Promise(r=>setTimeout(r,16))
const all=sel=>[...document.querySelectorAll(sel)]
const text=()=>document.body.querySelector('#root').textContent
async function click(label){
  const el=all('button').find(b=>b.getAttribute('aria-label')===label||b.textContent.trim().startsWith(label))
  assert(el&&!el.disabled,'Missing '+label+' in '+text())
  if(el.closest('form')&&!el.hasAttribute('type'))el.closest('form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}))
  else el.click()
  await wait()
}
new Function(document.querySelector('script').textContent)()
await wait()
await wait()
assert.equal(all('img').length,6)
assert(all('img').every(i=>i.src.startsWith('data:image/svg+xml')))
await click('Start challenge')
assert.match(text(),/1 \/ 10/)
await click('Bookmark')
await click('Exit')
await click('Leave')
await click('Bookmarks')
assert.match(text(),/1 to review/)
await click('Dashboard')
await click('View all')
assert.equal(all('.tile').length,12)
assert(all('.tile img').every(i=>i.src.startsWith('data:image/svg+xml')))
await click('Sleep and Rhythms')
assert.match(text(),/30 matching questions/)
await click('Topics')
await click('Neuroanatomy')
assert.match(text(),/30 matching questions/)
await click('Start · 10')
assert.match(text(),/1 \/ 10/)
await click('Exit')
await click('Leave')
await click('Games')
await click('Brain explorer')
assert(all('.diagram')[0].src.startsWith('data:image/svg+xml'))
await click('Exit')
await click('Leave')
await click('Flashcards')
await click('Start · 10')
await click('Flip card')
await click('Next')
await click('Exit')
await click('Leave')
await click('Games')
await click('Lightning round')
await click(all('.option')[0].textContent.trim())
await click('Submit')
assert.equal(JSON.parse(stored.get('neurobee-v1')).attempts,1)
await click('Exit')
await click('Leave')
await click('Progress')
assert.match(text(),/Topic mastery/)
console.log('Portable app checks passed')

const lessons=['neuroanatomy','taste-smell','development','imaging'].flatMap(k=>JSON.parse(readFileSync('content/lessons/'+k+'.json','utf8')))
const profile=()=>JSON.parse(stored.get('neurobee-v1'))
async function press(selector,i=0){
  const button=all(selector)[i]
  assert(button&&!button.disabled,'Cannot press '+selector+' '+i+' on '+text())
  button.dispatchEvent(new window.Event('click',{bubbles:true}))
  await wait()
}
await click('Learn')
assert.equal(all('.lessonCard').length,19)
const baseXP=profile().xp
for(let i=0;i<lessons.length;i++){
  const lesson=lessons[i]
  await press('.lessonCard',i)
  assert(text().includes(lesson.goal))
  await press('.study .primary')
  if(i===0){
    await click('Dashboard')
    await click('Learn')
    await click('Resume lesson')
  }
  assert(all('.study .primary')[0].disabled)
  for(let j=1;j<lesson.explore.length;j++){
    if(lesson.id==='lobes')await press('.atlas [role=button]',j)
    else await press('.stops button',j)
    assert(text().includes(lesson.explore[j].detail))
  }
  await press('.study .primary')
  if(i===0){
    await click('Show memory trick')
    assert(text().includes(lesson.cues[0].hook))
    await click('Reveal answer')
    await click('Again')
    assert.match(text(),/3 left/)
  }
  for(let j=0;j<lesson.cues.length;j++){
    await click('Reveal answer')
    await click('Got it')
  }
  for(const q of lesson.checks){
    assert(text().includes(q.prompt))
    const options=all('.study .option').map(e=>e.textContent)
    await press('.study .option',options.indexOf(q.other[0]))
    assert(!all('.study .primary').length)
    await press('.study .option',options.indexOf(q.answer))
    await press('.study .primary')
  }
  assert.equal(profile().xp,baseXP+50*(i+1))
  assert(text().includes('Lesson complete'))
  if(i===0){
    await click('Practice ·')
    assert(text().includes('1 / '+lesson.practice.length))
    await click('Exit')
    await click('Leave')
  }
  await click('All lessons')
}
assert.equal(profile().learning.completed.length,19)
assert.equal(Object.keys(profile().learning.cards).length,57)
await press('.lessonCard')
await click('Check')
for(const q of lessons[0].checks){
  await press('.study .option',all('.study .option').findIndex(e=>e.textContent===q.answer))
  await press('.study .primary')
}
assert.equal(profile().xp,baseXP+950)
await click('All lessons')
await click('Review all cues')
await click('Reveal answer')
await click('Again')
await click('Lessons')
assert.match(text(),/1 due today/)
await click('Review due')
await click('Reveal answer')
await click('Got it')
assert.match(text(),/0 due today/)
console.log('All lessons, memory review, resume, linked practice and one-time XP passed')
