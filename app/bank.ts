import psychiatry from '../content/questions/psychiatry.json'
import neurology from '../content/questions/neurology.json'
import addiction from '../content/questions/addiction.json'
import stress from '../content/questions/stress.json'
import tastesmell from '../content/questions/taste-smell.json'
import development from '../content/questions/development.json'
import imaging from '../content/questions/imaging.json'
import type {Learning} from "./learning"
import catalog from '../content/catalog.json'
import neuroanatomy from '../content/questions/neuroanatomy.json'
import neuronsglia from '../content/questions/neurons-glia.json'
import neuralcommunication from '../content/questions/neural-communication.json'
import vision from '../content/questions/vision.json'
import hearing from '../content/questions/hearing.json'
import touchpain from '../content/questions/touch-pain.json'
import movement from '../content/questions/movement.json'
import memory from '../content/questions/memory.json'
import sleep from '../content/questions/sleep.json'
import {create} from 'zustand'

export type Question = {
  id:string; prompt:string; concept:string; format:string; difficulty:number
  answer:string|string[]|boolean|Record<string,string>; options?:string[]
  explanation:string; source:string; page:number; asset?:string
}
const questions:Record<keyof typeof catalog.topics,Question[]> = {
  'neuroanatomy': neuroanatomy as Question[],
  'neurons-glia': neuronsglia as Question[],
  'neural-communication': neuralcommunication as Question[],
  'vision': vision as Question[],
  'hearing': hearing as Question[],
  'touch-pain': touchpain as Question[],
  'movement': movement as Question[],
  'memory': memory as Question[],
  'sleep': sleep as Question[],
  'taste-smell': tastesmell as Question[],
  'development': development as Question[],
  'imaging': imaging as Question[],
  psychiatry: psychiatry as Question[],
  neurology: neurology as Question[],
  addiction: addiction as Question[],
  stress: stress as Question[],

}

export const topics = (Object.keys(questions) as (keyof typeof questions)[]).map(key=>{
  const {title,art}=catalog.topics[key]
  return {name:title,art,items:questions[key]}
})
export const bank=topics.flatMap(t=>t.items)
export const levels=['Beginner','Intermediate','Advanced','Challenge']
export function shuffle<T>(items:T[],random=Math.random) {
  const copy=[...items]
  for(let i=copy.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1))
    ;[copy[i],copy[j]]=[copy[j],copy[i]]
  }
  return copy
}
export function dateKey(offset=0) {
  const d=new Date()
  d.setDate(d.getDate()+offset)
  return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
}
export function daily(date=new Date()) {
  const day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
  let seed=Math.imul(day,2654435761)>>>0
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32)
  // Shift the ten-topic window by the omitted count so every topic appears within two days.
  const offset=day*Math.max(1,topics.length-10)%topics.length
  const rotation=topics.slice(offset).concat(topics.slice(0,offset))
  const selected=rotation.slice(0,10).map(t=>shuffle(t.items,random)[0])
  const rest=shuffle(bank.filter(q=>!selected.includes(q)),random)
  return shuffle([...selected,...rest.slice(0,10-selected.length)],random)
}
export function solution(q:Question) {
  const a=q.answer
  if(Array.isArray(a))return q.format==='order'?a.join(' → '):a[0]
  if(typeof a==='object')return Object.entries(a).map(([x,y])=>x+' → '+y).join(' • ')
  return String(a)
}
export function normalize(v:string) {
  return v.trim().toLowerCase().replace(/^(a|the|an) /,'').replace(/\s+/g,' ').replace(/[.!]$/,'')
}
export function correct(q:Question, values:string[]) {
  const a=q.answer
  if(q.format==='match'||q.format==='order')return Object.values(a).every((x,i)=>x===values[i])
  return (Array.isArray(a)?a:[String(a)]).some(x=>normalize(x)===normalize(values[0]))
}
export type Stats={book?:{sections?:Record<number,number>;done:number[];recent:number;review:string[];known:string[]};learning?:Learning; xp:number; dates:string[]; last:Record<string,boolean>; saved:string[]; attempts:number; hits:number; daily:string; best:number}
const initial:Stats={xp:0,dates:[],last:{},saved:[],attempts:0,hits:0,daily:'',best:0}
let db:IDBDatabase|undefined
const key='neurobee-v1'
export const useStats=create<{data:Stats; ready:boolean; volatile:boolean; update:(fn:(s:Stats)=>Stats)=>void}>(set=>({
  data:initial,ready:false,volatile:false,
  update:fn=>set(({data})=>{
    const next=fn(data)
    let fallback=false
    try{localStorage.setItem(key,JSON.stringify(next));fallback=true}catch{}
    try{
      if(db){
        const tx=db.transaction('profile','readwrite')
        tx.objectStore('profile').put(next,key)
        tx.onabort=()=>set({volatile:!fallback})
      }
    }catch{db=undefined}
    return {data:next,volatile:!fallback&&!db}
  })
}))
export function hydrate(){
  let backup:Stats|undefined
  try{backup=JSON.parse(localStorage.getItem(key)||'null')}catch{}
  function finish(stored?:Stats){
    if(!useStats.getState().ready)useStats.setState({ready:true,data:backup||stored||initial})
  }
  try{
    const req=indexedDB.open(key,1)
    req.onupgradeneeded=()=>req.result.createObjectStore('profile')
    req.onerror=req.onblocked=()=>finish()
    req.onsuccess=()=>{
      db=req.result
      const read=db.transaction('profile').objectStore('profile').get(key)
      read.onsuccess=()=>finish(read.result)
      read.onerror=()=>finish()
    }
  }catch{finish()}
}
