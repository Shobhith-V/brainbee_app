import React,{useState} from 'react'
import {ArrowRight} from 'lucide-react'
import starters from '../content/starters.json'
import type {Lesson} from './learning'

export const starter=(id:string)=>starters[id as keyof typeof starters]

export function Opening({lesson,next}:{lesson:Lesson;next:()=>void}){
  const [guess,pick]=useState<number>()
  const start=starter(lesson.id)
  return <>
    <div className="investigation">
      <small>Take a guess · unscored</small>
      <h3>{start.prompt}</h3>
      {guess===undefined?<><div className="stops">{start.options.map((label,i)=>
        <button key={label} onClick={()=>pick(i)}>{label}</button>)}</div>
        <button className="back mt-4" onClick={()=>pick(-1)}>Show me</button></>:
        <div role="status">
          {guess>=0&&<p>You picked “{start.options[guess]}”.</p>}
          {guess!==start.answer&&<b>{start.options[start.answer]}</b>}
          <p>{start.reason}</p>
        </div>}
    </div>
    {guess!==undefined&&<>
      <p>{lesson.intro}</p><p>{lesson.example}</p>
      <details className="fact"><summary>{lesson.focus.term}</summary><p>{lesson.focus.detail}</p></details>
      <button className="primary" onClick={next}>Explore <ArrowRight/></button>
    </>}
  </>
}

export function SnackMachine(){
  const [expected,expect]=useState(2)
  const [actual,dispense]=useState(1)
  const difference=actual-expected
  function controls(label:string,value:number,set:(n:number)=>void){
    return <div className="stops" role="group" aria-label={label}><b>{label}</b>
      {[0,1,2,3].map(n=><button key={n} aria-pressed={value===n} onClick={()=>set(n)}>{n}</button>)}</div>
  }
  return <div className="investigation">
    <h3>Run the snack machine</h3>
    <p>Keep one snack in the tray. Can you make the surprise change sign?</p>
    {controls('Expected',expected,expect)}
    {controls('In the tray',actual,dispense)}
    <div role="status"><strong>{actual} − {expected} = {difference>0?'+':''}{difference}</strong>
      <p>{difference>0?'More than predicted.':difference<0?'Less than predicted.':'Exactly as predicted.'} The difference is the reward prediction error in this model.</p>
    </div>
  </div>
}

const route=['Hypothalamus','Pituitary','Adrenal cortex']
export function Relay(){
  const [count,set]=useState(0)
  const [hint,say]=useState('')
  return <div className="investigation">
    <h3>Pass the message</h3><p>Build the stress response starting in the brain. Which stop comes {count?'next':'first'}?</p>
    <div className="stops">{[2,0,1].map(i=><button key={i} disabled={count>i} onClick={()=>{
      if(i!==count){say(['Start with the brain region that releases CRH.','Which gland sits just below the hypothalamus?','Look for the tissue that produces cortisol.'][count]);return}
      say('');set(count+1)
    }}>{route[i]}</button>)}</div>
    <div role="status">{route.slice(0,count).map((name,i)=><p key={name}>{name} → {['CRH','ACTH','Cortisol'][i]}</p>)}
      {hint}{count===3&&<><p>Cortisol feeds back to the hypothalamus and pituitary. Which two messages should now decrease?</p>
        <details><summary>Check your reasoning</summary>Both CRH and ACTH decrease.</details></>}
    </div>
    {count>0&&<button className="back" onClick={()=>{set(0);say('')}}>Start over</button>}
  </div>
}
