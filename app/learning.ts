import lessons from '../content/lessons/neuroanatomy.json'
export {lessons}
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
