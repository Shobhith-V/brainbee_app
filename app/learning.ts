import psychiatry from '../content/lessons/psychiatry.json'
import neurology from '../content/lessons/neurology.json'
import addiction from '../content/lessons/addiction.json'
import stress from '../content/lessons/stress.json'
import catalog from '../content/catalog.json'
import neuroanatomy from '../content/lessons/neuroanatomy.json'
import tastesmell from '../content/lessons/taste-smell.json'
import development from '../content/lessons/development.json'
import imaging from '../content/lessons/imaging.json'

const paths = {neuroanatomy,'taste-smell':tastesmell,development,imaging,stress,addiction,neurology,psychiatry}
export const courses=Object.entries(paths).map(([key,units])=>{
  const {title,art}=catalog.topics[key as keyof typeof paths]
  return {title,art,units:units.map(unit=>({...unit,course:title,art}))}
})
export const lessons=courses.flatMap(course=>course.units)
export type Lesson=typeof lessons[number]
export type Recall={due:string;level:number}
export type Learning={
  recent?:string
  steps:Record<string,number>
  completed:string[]
  cards:Record<string,Recall>
}
export const emptyLearning:Learning={steps:{},completed:[],cards:{}}
export const cues=lessons.flatMap(lesson=>lesson.cues.map((cue,i)=>({...cue,id:lesson.id+'-'+i,lesson:lesson.id})))
export const lessonFor=(id:string)=>lessons.find(l=>l.practice.includes(id))
export function scheduled(days=0){
  const d=new Date()
  d.setDate(d.getDate()+days)
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
export function rate(previous:Recall|undefined,success:boolean):Recall {
  if(!success)return {level:0,due:scheduled()}
  if(previous && previous.due>scheduled())return previous
  const level=Math.min(4,(previous?.level||0)+1)
  return {level,due:scheduled([0,1,3,7,14][level])}
}
