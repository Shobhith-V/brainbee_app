import {lessonFor} from './learning'
import {asset} from './assets'
import React,{useEffect,useState,useMemo} from 'react'
import {Bookmark,Check,ArrowRight,Heart,X,Lightbulb} from 'lucide-react'
import {topics,correct,dateKey,levels,Question,shuffle,solution,useStats} from './bank'
import type {Session} from './page'

type Result={q:Question;ok:boolean;guess:string}
function Notes({q}:{q:Question}){
  return <><strong>{solution(q)}</strong><p>{q.explanation}</p><small>{q.source==='BF'?'Brain Facts (2018)':'Neuroscience: Science of the Brain (2003)'} · PDF p. {q.page}</small></>
}
export default function Quiz({session:{items,name},leave,again,learn}:{session:Session;learn:(id:string)=>void;leave:()=>void;again:()=>void}){
  const [index,setIndex]=useState(0),[results,setResults]=useState<Result[]>([]),[done,setDone]=useState(false)
  const [values,setValues]=useState<string[]>([]),[hint,setHint]=useState(false),[flip,setFlip]=useState(false)
  const [confirm,setConfirm]=useState(false)
  const {data:s,update}=useStats()
  const exam=['Mock exam','Brain Bee challenge'].includes(name), speed=name==='Lightning round', cards=name==='Flashcards'
  const limit=speed?60:name==='Mock exam'?600:0
  const [seconds,setSeconds]=useState(limit)
  const q=items[index],a=q.answer
  const saved=s.saved.includes(q.id), result=results[index]
  const hits=results.filter(r=>r.ok).length
  const recommended=Array.from(new Set(results.filter(r=>!r.ok).map(r=>lessonFor(r.q.id)).filter(l=>l!==undefined)))
  const lives=3-results.length+hits
  const options=useMemo(()=>{
    if(q.options)return shuffle(q.options)
    if(q.format==='boolean')return ['True','False']
    if(q.format==='order'||q.format==='match')return shuffle<string>(Object.values(q.answer))
    return []
  },[q])
  const enough=['order','match'].includes(q.format)?options.every((_,i)=>values[i]):!!values[0]?.trim()
  useEffect(()=>{
    if(!limit||done)return
    const end=Date.now()+limit*1000
    const t=setInterval(()=>{
      const remaining=Math.max(0,Math.ceil((end-Date.now())/1000))
      setSeconds(remaining)
      if(!remaining)setDone(true)
    },250)
    return ()=>clearInterval(t)
  },[limit,done])
  function advance(count=results.length,score=hits){
    if(index+1===items.length||(name==='Survival'&&count-score===3)){
      setDone(true)
      if(!cards)update(st=>({...st,best:count===score?Math.max(st.best,score):st.best,daily:name==='Daily challenge'?dateKey():st.daily}))
    }else{
      setValues([]);setHint(false);setFlip(false);setIndex(i=>i+1)
    }
    window.scrollTo(0,0)
  }
  function submit(){
    if(cards){if(flip)advance();else setFlip(true);return}
    if(result){advance();return}
    if(!enough)return
    const ok=correct(q,values),today=dateKey()
    setResults([...results,{q,ok,guess:values.join(' → ')}])
    update(st=>({...st,attempts:st.attempts+1,hits:st.hits+Number(ok),xp:st.xp+(ok?10:0),
      dates:st.dates.includes(today)?st.dates:[...st.dates,today],last:{...st.last,[q.id]:ok}}))
    if(exam||speed)advance(results.length+1,hits+Number(ok))
  }
  return <main className="quiz">
    <div className="row"><button aria-label="Exit" onClick={()=>done?leave():setConfirm(true)}><X/></button><strong>{name}</strong>
      <div className="ml-auto">{!done&&limit>0&&<b>{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</b>}{!done&&name==='Survival'&&<b>{lives} <Heart size={18} fill="coral"/></b>}</div>
      {!done&&<button aria-label="Bookmark" aria-pressed={saved} onClick={()=>update(st=>({...st,saved:saved?st.saved.filter(x=>x!==q.id):[...st.saved,q.id]}))}><Bookmark fill={saved?'#7054ef':'none'}/></button>}</div>
    {confirm&&!done&&<div className="panel"><h3>Leave this session?</h3><p>Answers already submitted are saved. The session will end.</p><button className="primary" onClick={leave}>Leave</button> <button onClick={()=>setConfirm(false)}>Keep going</button></div>}
    {done?<section className="panel">
      <h2>{cards?'Deck complete':limit&&!seconds?'Time’s up!':'Round complete'}</h2>
      <p>{cards?items.length+' cards reviewed':hits+' / '+(exam?items.length:results.length)+' correct · +'+hits*10+' XP'}</p>
      {results.length<items.length&&!cards&&<p>{items.length-results.length} unanswered</p>}
      <div className="row"><button onClick={leave} className="primary">Finish <Check/></button><button onClick={again}>Try again</button></div>
      {recommended.length>0&&<><h3>Lessons for missed questions</h3>{recommended.map(l=><button className="listitem" key={l.id} onClick={()=>learn(l.id)}>{l.title}<ArrowRight size={17}/></button>)}</>}
      {results.map(r=><div key={r.q.id} className={'feedback '+(r.ok?'yes':'no')}><h3>{r.ok?'Correct':'Review'} · {r.q.prompt}</h3><p>Your answer: {r.guess}</p><Notes q={r.q}/></div>)}
    </section>:!confirm&&<>
      <div className="row my-6"><progress value={index+1} max={items.length}/><b className="shrink-0">{index+1} / {items.length}</b></div>
      <form key={index} className="panel" onSubmit={e=>{e.preventDefault();submit()}}>
        <small>{topics.find(t=>t.items.includes(q))?.name} · {levels[q.difficulty-1]}</small>
        <h2>{q.prompt}</h2>
        {q.asset&&<img className="diagram" src={asset('/'+q.asset+'.svg')} alt={q.asset==='brain-lateral'?'Posterior region of the left cerebral hemisphere':q.asset==='neuron'?'Branches on the input side of the cell body':'Space between a transmitter release site and the receiving cell'}/>}
        {cards&&!flip&&q.format==='order'&&<p>{options.join(' • ')}</p>}
        {cards&&!flip&&q.format==='match'&&<p>{Object.keys(a).join(' • ')} — {options.join(' • ')}</p>}
        {cards&&!flip&&q.format==='choice'&&<p>{options.join(' • ')}</p>}
        {!cards&&<fieldset disabled={!!result}>
          {['short','image'].includes(q.format)&&<input aria-label="Answer" placeholder="Type your answer…" autoComplete="off" value={values[0]||''} onChange={e=>setValues([e.target.value])}/>}
          {['boolean','choice'].includes(q.format)&&options.map((v,i)=><button className="option" type="button" key={v} aria-pressed={values[0]===v} onClick={()=>setValues([v])}><b>{'ABCD'[i]}</b>{v}</button>)}
          {q.format==='match'&&Object.keys(a).map((key,i)=><label key={key}>{key}<select value={values[i]||''} onChange={e=>{const n=values.slice();n[i]=e.target.value;setValues(n)}}><option value="">Select a match</option>{options.map(v=><option disabled={values.includes(v)&&values[i]!==v} key={v}>{v}</option>)}</select></label>)}
          {q.format==='order'&&<><p>Tap steps in order. Tap again to remove a step.</p>{[...values,...options.filter(x=>!values.includes(x))].map(v=><button type="button" key={v} aria-pressed={values.includes(v)} className="option" onClick={()=>setValues(values.includes(v)?values.filter(x=>x!==v):[...values,v])}><b>{values.indexOf(v)+1||'+'}</b>{v}</button>)}</>}
        </fieldset>}
        {hint&&!result&&<p>Hint · {['short','image'].includes(q.format)?'Starts with “'+solution(q)[0].toUpperCase()+'”':q.concept.replaceAll('-',' ')+' · '+(q.source==='BF'?'Brain Facts':'Neuroscience')+' p. '+q.page}</p>}
        {(result||flip)&&<div role="status" className={'feedback '+(flip?'':result.ok?'yes':'no')}>{result&&<h3>{result.ok?'Correct! +10 XP':'Not quite'}</h3>}<Notes q={q}/></div>}
        <div className="row mt-6">{!exam&&!cards&&!speed&&!result&&!hint&&<button type="button" onClick={()=>setHint(true)}><Lightbulb size={18}/> Hint</button>}
          <button className="primary ml-auto" disabled={!cards&&!result&&!enough}>{cards&&!flip?'Flip card':result||flip?index+1===items.length||lives===0&&name==='Survival'?'See results':'Next':exam||speed?'Submit':'Check answer'}<ArrowRight/></button></div>
      </form>
    </>}
  </main>
}
