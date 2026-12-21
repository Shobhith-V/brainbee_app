import Book from './book'
import React,{useState} from 'react'
import {ArrowLeft,ArrowRight,BookOpen,CheckCircle2,ChevronRight,Lightbulb,RotateCcw,Star} from 'lucide-react'
import {bank,dateKey,Question,shuffle,useStats} from './bank'
import {asset} from './assets'
import {Atlas,Stem} from './atlas'
import {courses,cues,emptyLearning,Lesson,lessons,rate,scheduled} from './learning'

import {Opening,Relay,SnackMachine,starter} from './activities'

const stages=['Predict','Explore','Remember','Check','Practice']
const names:Record<string,string>={REVIEW:'Brain Bee Review · pp. 1–2',GUIDE:'Study Guide 1 · p. 1',RU:'Rutgers samples · p. 1',TBB:'Toronto samples · p. 1'}
function References({lesson}:{lesson:Lesson}){
  const books=[['BF','Brain Facts (2018)'],['NS','Neuroscience (2003)']]
  return <details className="references"><summary>Sources and PDF pages</summary>
    {books.map(([key,title])=>{
      const pages=lesson.refs.filter(r=>r.startsWith(key)).map(r=>r.slice(2)).sort((a,b)=>Number(a)-Number(b))
      return pages.length?<p key={key}>{title} · {pages.join(', ')}</p>:null
    })}
    {lesson.refs.map(r=>names[r]?<p key={r}>{names[r]}</p>:null)}
    {lesson.refs.includes('JH')&&<a href="https://www.hopkinsmedicine.org/health/conditions-and-diseases/anatomy-of-the-brain" target="_blank" rel="noreferrer">Supplement · Johns Hopkins Medicine, Anatomy of the Brain ↗</a>}
    <p>Count the cover as page 1. Memory tricks and examples are original study aids. Draft material pending scientific review.</p>
  </details>
}

function Explore({lesson,next}:{lesson:Lesson;next:()=>void}){
  const [selected,setSelected]=useState(0)
  const pick=setSelected
  const active=lesson.explore[selected]
  return <>
    {lesson.id==='prediction'&&<SnackMachine/>}
    {lesson.id==='feedback'&&<Relay/>}
    <p>{lesson.goal}</p>
    <div className="explorer">
      {lesson.id==='lobes'&&<Atlas selected={selected} onPick={pick}/>}
      {lesson.id==='brainstem'&&<Stem selected={selected} onPick={pick}/>}
      <div className="stops">{lesson.explore.map(({term},i)=><button key={term} aria-pressed={selected===i} onClick={()=>pick(i)}>
        <b>{i+1}</b>{term}</button>)}</div>
    </div>
    <div className="fact" aria-live="polite"><h3>{active.term}</h3><p>{active.detail}</p></div>
    <button className="primary" onClick={next}>Remember <ArrowRight/></button>
  </>
}

type Card=typeof cues[number]
function RecallDeck({items,finish,label}:{items:Card[];finish:()=>void;label:string}){
  const [queue,setQueue]=useState(items)
  const [hint,setHint]=useState(false),[show,setShow]=useState(false)
  const {update}=useStats()
  const [round,setRound]=useState(0)
  const card=queue[0]
  function mark(ok:boolean,later=false){
    update(st=>{
      const l=st.learning||emptyLearning
      return {...st,learning:{...l,cards:{...l.cards,[card.id]:rate(l.cards[card.id],ok)}}}
    })
    setRound(n=>n+1);setHint(false);setShow(false)
    if(queue.length===1&&(ok||later)){finish();return}
    setQueue(ok||later?queue.slice(1):[...queue.slice(1),card])
  }
  if(!card)return null
  return <>
    <div className="row"><b>{queue.length} left</b><span>Say the answer before revealing it.</span></div>
    <div className="memory" aria-live="polite">
      <Lightbulb/><h3>{card.prompt}</h3>
      <textarea key={round} aria-label="Your answer" placeholder="Or jot it down here. This clears when you move on." readOnly={show} />
      {hint||show?<div className="trick"><b>{card.hook}</b><p>{card.link}</p></div>:<button onClick={()=>setHint(true)}>Show memory trick</button>}
      {show&&<div className="reveal">{card.answer}</div>}
    </div>
    <div className="learnActions">
      {show?<><button onClick={()=>mark(false)}><RotateCcw size={17}/> Again</button>
        <button onClick={()=>mark(false,true)}>Review later</button>
        <button className="primary" onClick={()=>mark(true)}>Got it{queue.length===1?' · '+label:''} <ArrowRight/></button></>:
        <button className="primary" onClick={()=>setShow(true)}>Reveal answer</button>}
    </div>
    <p className="tip">Again repeats this card. Review later leaves it due today. Got it schedules a review after 1, 3, 7, then 14 days. Use Again if you needed the trick.</p>
  </>
}

function Checks({lesson,finish}:{lesson:Lesson;finish:()=>void}){
  const [index,setIndex]=useState(0),[choice,setChoice]=useState('')
  const [help,setHelp]=useState(false)
  const [options]=useState(()=>lesson.checks.map(q=>shuffle([q.answer,...q.other])))
  const q=lesson.checks[index],right=choice===q.answer,last=index===lesson.checks.length-1
  return <>
    <small>Check {index+1} of {lesson.checks.length}</small><h3>{q.prompt}</h3>
    {options[index].map(text=><button key={text} className="option" disabled={right&&choice!==text} aria-pressed={choice===text} onClick={()=>setChoice(text)}>{text}</button>)}
    {choice&&<div role="status" className={'feedback '+(right?'yes':'no')}>
      {right?<><b>That’s it.</b><p>{q.why}</p></>:<>
        <p>Try a different answer. Which clue in the question supports it?</p>
        <button className="back" onClick={()=>setHelp(true)}>Show explanation</button>
        {help&&<p>{q.why}</p>}
      </>}
    </div>}
    {right&&<button className="primary mt-5" onClick={()=>{
      if(last)finish()
      else{setHelp(false);setChoice('');setIndex(index+1)}
    }}>{last?'Complete lesson':'Next check'} <ArrowRight/></button>}
  </>
}

export default function Learn({start,view,setView}:{start:(name:string,items:Question[])=>void;view:string;setView:(v:string)=>void}){
  const {data:s,update}=useStats()
  const progress=s.learning||emptyLearning
  const [search,setSearch]=useState('')
  const [review,setReview]=useState<Card[]>([])
  const matches=cues.filter(c=>[c.hook,c.link,c.prompt,c.answer,lessons.find(l=>l.id===c.lesson)?.course,lessons.find(l=>l.id===c.lesson)?.title].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  const due=cues.filter(c=>progress.cards[c.id]?.due<=scheduled())
  const index=lessons.findIndex(l=>l.id===view)
  const lesson=lessons[index]
  const unfinished=lessons.filter(l=>!progress.completed.includes(l.id))
  const resume=unfinished.find(l=>l.id===progress.recent)||unfinished[0]
  const [path,choose]=useState(lessons.find(l=>l.id===(view||progress.recent))?.course||resume?.course||courses[0].title)
  function open(id:string,step?:number){
    if(id&&id!=='book')choose(lessons.find(l=>l.id===id)!.course)
    if(id&&id!=='book')update(st=>{
      const l=st.learning||emptyLearning
      return {...st,learning:{...l,recent:id,steps:{...l.steps,[id]:step??l.steps[id]??0}}}
    })
    setView(id);window.scrollTo(0,0)
  }
  function finish(){
    update(st=>{
      const l=st.learning||emptyLearning
      const completed=l.completed.includes(view)
      const dates=st.dates.includes(dateKey())?st.dates:[...st.dates,dateKey()]
      return {...st,dates,xp:st.xp+(completed?0:50),learning:{...l,steps:{...l.steps,[view]:4},
        completed:completed?l.completed:[...l.completed,view]}}
    })
    window.scrollTo(0,0)
  }
  if(view==="book")return <Book close={()=>open("")}/>
  if(review.length)return <section className="panel study">
    <button className="back" onClick={()=>setReview([])}><ArrowLeft/>Lessons</button>
    <h2>Memory review</h2><RecallDeck items={review} finish={()=>setReview([])} label="Finish"/>
  </section>
  if(!lesson)return <div className="course">
    <button className="bookLink" onClick={()=>open("book")}><BookOpen/><span><strong>Brain Facts · 2018</strong><br/>Introduction, 18 chapters and 177 glossary cards</span><b>{s.book?.done.length||0}/118</b><ChevronRight/></button>
    <section className="panel intro">
      <img src={asset('/art/'+(resume?.art||'brain')+'.svg')} alt=""/>
      <b className="eyebrow">{resume?.course||"Neuroscience"} · {lessons.length} total lessons</b>
      <h2>{resume?.title||'All lessons complete'}</h2>
      <p>{resume?starter(resume.id).prompt:'Keep the connections fresh with a mixed review.'}</p>
      <div className="row"><progress value={progress.completed.length} max={lessons.length}/><b>{progress.completed.length}/{lessons.length}</b></div>
      <button className="primary" onClick={()=>resume?open(resume.id):setReview(shuffle(cues))}>{resume?(progress.steps[resume.id]!==undefined?'Resume lesson':'Start lesson'):'Review all cues'}<ArrowRight/></button>
    </section>
    <section className="reviewBar"><Lightbulb/><div><h3>Memory tricks</h3><p>{cues.length} recall cards · {due.length} due today</p></div>
      {due.length>0&&<button onClick={()=>setReview(shuffle(due))}>Review due</button>}
      <button onClick={()=>setReview(shuffle(cues))}>Review all <ArrowRight size={17}/></button>
    </section>
    <details className="cueIndex">
      <summary>Browse memory tricks</summary>
      <input type="search" aria-label="Search memory tricks" value={search} placeholder="Try thalamus, sleep or movement" onChange={e=>setSearch(e.target.value)}/>
      <div className="learnActions"><p>{matches.length} matching cues</p>
        <button disabled={!matches.length} onClick={()=>setReview(shuffle(matches))}>Practice these cues <ArrowRight size={16}/></button></div>
      <div className="cueResults">{matches.map(c=><details key={c.id}>
        <summary>{c.hook}</summary>
        <p>{c.link}</p><b>{c.prompt}</b><p>{c.answer}</p>
        <button className="back" onClick={()=>open(c.lesson,0)}>Read lesson <ChevronRight size={16}/></button>
      </details>)}</div>
    </details>
    <h2 className="mt-6">What are you curious about?</h2>
    <div className="paths">{courses.map(course=><button key={course.title} aria-pressed={course.title===path} onClick={()=>choose(course.title)}>
      <img src={asset('/art/'+course.art+'.svg')} alt=""/>{course.title}
    </button>)}</div>
    {courses.filter(course=>course.title===path).map(course=><section key={course.title}>
    <div className="heading"><h2>{course.title}</h2><span>{course.units.filter(l=>progress.completed.includes(l.id)).length}/{course.units.length} complete</span></div>
    <div className="lessonGrid">{course.units.map(l=>{
      const i=course.units.indexOf(l)
      const done=progress.completed.includes(l.id)
      return <button key={l.id} className="lessonCard" onClick={()=>open(l.id,done?0:undefined)}>
        <b>{done?<CheckCircle2/>:String(i+1).padStart(2,'0')}</b>
        <div><h3>{l.title}</h3><p>{starter(l.id).prompt}</p><small>{done?'Completed · Review':progress.steps[l.id]!==undefined?'Resume · '+stages[progress.steps[l.id]]:'Take a guess'}</small></div>
        <ChevronRight size={18}/></button>
    })}</div>
    </section>)}
  </div>
  const step=progress.steps[view]??0
  const complete=progress.completed.includes(view)
  const items=bank.filter(q=>lesson.practice.includes(q.id))
  return <div className="study">
    <div className="row mb-5"><button className="back" onClick={()=>open('')}><ArrowLeft/>All lessons</button><b className="ml-auto">Lesson {index+1} of {lessons.length}</b></div>
    <section className="panel">
      <div className="eyebrow"><BookOpen size={17}/> {lesson.course} <span><Star size={15}/>{complete?'Completed':'50 XP'}</span></div>
      <h2>{lesson.title}</h2>
      <div className="steps">{stages.map((name,i)=><button key={name} aria-current={step===i?'step':undefined} disabled={i===4&&!complete} onClick={()=>open(view,i)}>{name}</button>)}</div>
      {step===0&&<Opening key={view} lesson={lesson} next={()=>open(view,1)}/>}
      {step===1&&<Explore lesson={lesson} next={()=>open(view,2)}/>}
      {step===2&&<RecallDeck items={cues.filter(c=>c.lesson===view)} finish={()=>open(view,3)} label="Check"/>}
      {step===3&&<Checks lesson={lesson} finish={finish}/>}
      {step===4&&<><h3>Lesson complete · 50 XP earned</h3><div className="investigation"><small>Explain it to a friend</small><h3>{starter(view).teach}</h3>
          <details><summary>Revisit the opening question</summary><p>{starter(view).prompt}</p><p>{starter(view).reason}</p></details></div>
        <div className="learnActions"><button className="primary" onClick={()=>start(lesson.title,items)}>{view==='challenge'?'Full challenge':'Practice'} · {items.length} <ArrowRight/></button>
        {index===lessons.length-1?<button onClick={()=>open('')}>Back to lessons</button>:<button onClick={()=>open(lessons[index+1].id)}>Next lesson <ArrowRight size={17}/></button>}</div></>}
      <References lesson={lesson}/>
    </section>
  </div>
}
