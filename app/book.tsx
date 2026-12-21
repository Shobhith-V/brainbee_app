import React,{useEffect,useState} from 'react'
import {ArrowLeft,ArrowRight,CheckCircle2,BookOpen} from 'lucide-react'
import chapters from '../content/brain-facts.json'
import glossary from '../content/glossary.json'
import {useStats,Stats} from './bank'

type Progress=NonNullable<Stats['book']>
const empty:Progress={done:[],recent:4,review:[],known:[]}
const pages=chapters.flatMap((c,i)=>c.lessons.map(l=>({...l,chapter:i,section:c.title})))
const label=(n:number)=>n?'Chapter '+n:'Introduction'
const normalize=(value:string)=>value.toLowerCase().replace(/[’']/g,'').replace(/[-–]/g,' ')
const matches=(value:string,key:string)=>normalize(value).includes(key)
const locationText=(n:number)=>'Printed p. '+n+' · PDF p. '+(n+2)
function Source({page,pdf}:{page:number;pdf:string}){
  const local=typeof window!=='undefined'&&(window as Window & {brainFactsLocal?:boolean}).brainFactsLocal
  const image='.brainfacts/page-'+String(page+2).padStart(3,'0')+'.jpg'
  return <details className="sourcePage" key={page}>
    <summary><BookOpen size={17}/> {local||pdf?'Read the original page':'Find this in Brain Facts'} · {locationText(page)}</summary>
    <p>Society for Neuroscience, <i>Brain Facts</i>, eighth edition (2018). {local?'Open the image for a closer look.':'Use your copy for the full discussion, figures and captions. Count the cover as PDF page 1.'}</p>
    {pdf&&<a className="back" href={pdf+'#page='+(page+2)} target="_blank" rel="noreferrer">Open your PDF at page {page+2} ↗</a>}
    {local&&<a href={image} target="_blank" rel="noreferrer">
      <img loading="lazy" src={image} alt={'Brain Facts '+locationText(page)}/></a>}
  </details>
}

type Page=typeof pages[number]
const steps=['Learn','Connect','Try it','Recall']
const byPage=new Map(pages.map(p=>[p.page,p]))

function Session({lesson,pdf,stage,change}:{
  lesson:Page;pdf:string;stage:number;change:(step:number)=>void
}){
  const links=lesson.connections.map(n=>byPage.get(n)!)
  const prompts=[lesson,...links].flatMap(p=>[
    {question:p.recall,answer:p.answer,page:p.page},
    {question:p.followup,answer:p.explanation,page:p.page}
  ])
  const [notes,write]=useState('')
  const [answers,setAnswers]=useState<Record<number,string>>({})
  const [seen,record]=useState<Record<number,boolean>>({})
  const [retry,flag]=useState<number[]>([])
  const [reviewOnly,review]=useState(false)
  const related=glossary.filter(g=>
    [lesson.body,lesson.example].some(text=>matches(text,normalize(g.term.split(' (')[0])))
  ).slice(0,5)
  const answered=Object.keys(seen).length
  function rate(i:number,ok:boolean){
    record(old=>({...old,[i]:ok}))
    flag(old=>ok?old.filter(id=>id!==i):Array.from(new Set([...old,i])))
  }
  return <>
    <p className="tip">About 8–12 min with the activity and six questions</p>
    <div className="sessionSteps" role="group" aria-label="Lesson sections">
      {steps.map((name,i)=><button key={name} aria-current={i===stage?'step':undefined}
        onClick={()=>change(i)}>{name}<small>{i===3?4:2} min</small></button>)}
    </div>
    {stage===0&&<>
      <div className="investigation"><small>What’s your first guess?</small><h3>{lesson.hook}</h3></div>
      <p>{lesson.body}</p>
      <h3>{lesson.exampleTitle}</h3>
      <p>{lesson.example}</p>
      {related.length>0&&<details className="sourcePage"><summary>Key terms · {related.length}</summary>
        {related.map(g=><p key={g.term}><b>{g.term}</b> — {g.definition}</p>)}
      </details>}
      <Source pdf={pdf} page={lesson.page}/>
    </>}
    {stage===1&&<>
      <h3>How does this fit with what you know?</h3>
      <p>Read each connection. Then look away and explain how it helps answer “{lesson.hook}”</p>
      {links.map(p=><article className="linkReading" key={p.page}>
        <small>{p.section} · p. {p.page}</small>
        <h3>{p.title}</h3><p>{p.body}</p>
        <details><summary>{p.followup}</summary><p>{p.explanation}</p></details>
      </article>)}
      <details className="fact"><summary>{lesson.followup}</summary><p>{lesson.explanation}</p></details>
    </>}
    {stage===2&&<>
      <div className="memory">
        <h3>{lesson.activity}</h3>
        <p>Use paper for a sketch or work it out here. Your notes clear when you leave this page.</p>
        <textarea rows={5} aria-label="Activity notes" value={notes} onChange={e=>write(e.target.value)}/>
        <details><summary>Compare your work</summary><p>{lesson.model}</p></details>
      </div>
      <div className="investigation"><small>Memory trick</small><h3>{lesson.memory}</h3></div>
    </>}
    {stage===3&&<>
      <h3>What stuck?</h3>
      <p>Answer aloud or write a few words before checking. A correct explanation in your own words counts.</p>
      <p role="status">{answered} of {prompts.length} checked · {retry.length} to revisit</p>
      {prompts.map((q,i)=>reviewOnly&&!retry.includes(i)?null:
        <article key={reviewOnly?'retry-'+i:i} className="recallItem">
          <small>Question {i+1} · p. {q.page} {seen[i]===true?'· Recalled':seen[i]===false?'· Try again':''}</small>
          <h3>{q.question}</h3>
          {!reviewOnly&&<textarea aria-label={'Answer '+(i+1)} rows={2} placeholder="Optional notes"
            value={answers[i]||''}
            onChange={e=>setAnswers({...answers,[i]:e.target.value})}/>}
          <details><summary>Check answer</summary><p>{q.answer}</p>
            <div className="stops">
              <button aria-pressed={seen[i]===false} onClick={()=>rate(i,false)}>Try again</button>
              <button aria-pressed={seen[i]===true} onClick={()=>rate(i,true)}>Got it</button>
            </div>
          </details>
        </article>)}
      {reviewOnly&&!retry.length&&<p>You’ve revisited every question you flagged.</p>}
      {(reviewOnly||retry.length>0)&&<button className="back" onClick={()=>{
        review(!reviewOnly);window.scrollTo(0,0)
      }}>{reviewOnly?'Show all six questions':'Retry flagged questions'}</button>}
      <div className="investigation"><small>Explain it to a friend</small><h3>{lesson.hook}</h3>
        <details><summary>Need a clue?</summary><p>{lesson.memory}</p></details>
      </div>
    </>}
    {stage<3&&<button className="primary" onClick={()=>change(stage+1)}>{['Make connections','Try the activity','Test your memory'][stage]} <ArrowRight/></button>}
  </>
}

export default function Book({close}:{close:()=>void}){
  const {data,update}=useStats()
  const progress=data.book||empty
  const [pdf,setPdf]=useState('')
  useEffect(()=>()=>{if(pdf)URL.revokeObjectURL(pdf)},[pdf])
  const [page,setPage]=useState(0)
  const [query,search]=useState('')
  const [cards,showCards]=useState(false)
  const [filter,filterBy]=useState('all')
  const [queue,study]=useState<typeof glossary>([])
  const [chapter,expand]=useState(pages.find(l=>l.page===progress.recent)?.chapter||0)
  const key=normalize(query.trim())
  const current=pages.find(l=>l.page===page)
  const next=pages.find(l=>!progress.done.includes(l.page)&&l.page>=progress.recent)||pages.find(l=>!progress.done.includes(l.page))
  function save(change:Partial<Progress>){
    update(s=>({...s,book:{...(s.book||empty),...change}}))
  }
  function open(n:number,mark=false){
    if(n)expand(pages[n-4].chapter)
    save({sections:mark?{...progress.sections,[page]:0}:progress.sections,recent:n||page||progress.recent,done:mark?Array.from(new Set([...progress.done,page])):progress.done})
    setPage(n)
    window.scrollTo(0,0)
  }
  function rate(term:string,ok:boolean){
    const review=progress.review.filter(t=>t!==term),known=progress.known.filter(t=>t!==term)
    if(ok)known.push(term)
    else review.push(term)
    save({review,known})
    study(queue.slice(1))
  }
  const filtered=glossary.filter(g=>matches(g.term+' '+g.definition,key)&&
    (filter==='all'||(filter==='review'?progress.review.includes(g.term):!progress.known.includes(g.term))))
  const stage=progress.sections?.[page]??0
  function change(step:number){
    save({sections:{...progress.sections,[page]:step}})
    window.scrollTo(0,0)
  }
  const card=queue[0]
  if(card)return <section className="panel study book" key={card.term}>
    <button className="back" onClick={()=>study([])}><ArrowLeft/> Glossary</button>
    <div className="memory"><small>{queue.length} left · Name the term</small>
      <h3>{card.definition}</h3>
      <details><summary>Reveal term</summary><h2>{card.term}</h2>
        <div className="learnActions"><button onClick={()=>rate(card.term,false)}>Save for review</button>
        <button onClick={()=>rate(card.term,true)}>I knew it</button></div>
      </details>
    </div><Source pdf={pdf} page={card.page}/>
  </section>
  if(current)return <section className="study panel book" key={page}>
    <button className="back" onClick={()=>open(0)}><ArrowLeft/> Book contents</button>
    <p className="eyebrow">{current.chapter?label(current.chapter)+' · ':''}{current.section} · p. {page}</p>
    <h2>{current.title}</h2>
    <Session lesson={current} pdf={pdf} stage={stage} change={change}/>
    <div className="learnActions">
      {page>4&&<button onClick={()=>open(page-1)}>Previous</button>}
      {stage===3&&<button className="primary" onClick={()=>open(page===121?0:page+1,true)}>
        {progress.done.includes(page)?'Reviewed':'Mark complete'} · {page===121?'Contents':'Next'} <ArrowRight/></button>}
      {page<121&&<button onClick={()=>open(page+1)}>Skip for now</button>}
    </div>
    <p className="tip">Study notes for the 2018 edition. Medical research and treatments may have changed. These examples are for learning, not diagnosis.</p>
  </section>
  return <section className="study book">
    <button className="back" onClick={close}><ArrowLeft/> All learning paths</button>
    <div className="panel">
      <div className="eyebrow">Society for Neuroscience · 2018 study companion</div>
      <h2>Brain Facts</h2>
      <p>Allow 8–12 minutes per lesson for reading, an activity and six recall questions. Your place is saved. Notes and self-checks last for this visit.</p>
      <p>{progress.done.length} of {pages.length} page lessons complete · {progress.known.length} of {glossary.length} terms recalled</p>
      <progress value={progress.done.length} max={pages.length}/>
      {!cards&&next&&<button className="primary" onClick={()=>open(next.page)}>{data.book?'Continue':'Begin'} · {next.title}<ArrowRight/></button>}
      {!cards&&!next&&<p>All pages complete. Try recalling the glossary terms from their definitions.</p>}
      <details className="sourcePage">
        <summary>Use your own copy of Brain Facts</summary>
        <p>Choose the 2018 PDF with the cover on page 1. Lessons can then open the matching page in your browser’s PDF viewer. The file stays on this device and disconnects when you leave the book.</p>
        <input type="file" accept="application/pdf" aria-label="Choose Brain Facts PDF" onChange={e=>{
          const file=e.target.files?.[0]
          if(file?.type==='application/pdf')setPdf(URL.createObjectURL(file))
        }}/>
        {pdf&&<button className="back" onClick={()=>setPdf('')}>Disconnect PDF</button>}
      </details>
      <div className="stops">{['Chapters','Glossary'].map((title,i)=><button key={title} aria-pressed={cards===!!i} onClick={()=>{showCards(!!i);search('')}}>{title}</button>)}</div>
      <input type="search" value={query} onChange={e=>search(e.target.value)} aria-label="Search book" placeholder={cards?'Search terms and meanings':'Search lessons or enter a printed page'}/>
      {cards?<><div className="stops">{[['all','All'],['learning','Still learning'],['review','Saved · '+progress.review.length]].map(([id,name])=>
        <button key={id} aria-pressed={filter===id} onClick={()=>filterBy(id)}>{name}</button>)}</div>
        {filtered.length?<button className="primary" onClick={()=>{study(filtered);window.scrollTo(0,0)}}>Recall {filtered.length} terms <ArrowRight/></button>:<p>No terms in this selection.</p>}
        {filtered.map(g=><details key={g.term} className="bookTerm"><summary>{g.term} {progress.known.includes(g.term)?'✓':progress.review.includes(g.term)?'★':''}</summary>
          <p>{g.definition}</p><button className="back" onClick={()=>rate(g.term,false)}>Save for review</button><Source pdf={pdf} page={g.page}/></details>)}</>:
        <div className="chapters">{chapters.map((c,i)=>{
          const list=c.lessons.filter(l=>matches([c.title,l.title,l.hook,l.body,l.recall,l.answer,l.followup,l.explanation,l.exampleTitle,l.example,l.activity,l.model,l.memory].join(' '),key)||String(l.page)===key)
          if(!list.length)return null
          const active=!!key||chapter===i
          return <div key={c.title}>
            <button className="chapter" aria-expanded={active} onClick={()=>{if(key)search('');expand(active&&!key?-1:i)}}>
              <span>{i||'✦'}</span>{c.title}<small>{c.lessons.filter(l=>progress.done.includes(l.page)).length}/{c.lessons.length}</small>
            </button>
            {active&&list.map(l=><button key={l.page} className="bookRow" onClick={()=>open(l.page)}>
              <small>p. {l.page}</small>{l.title}{progress.done.includes(l.page)&&<CheckCircle2 size={17}/>}</button>)}
          </div>
        })}<p className="emptyBook">No matching lessons. Try a keyword or a printed page from 4 to 121.</p></div>}
    </div>
  </section>
}
