'use client'
import {asset} from './assets'
import React,{useState,useEffect} from 'react'
import {LayoutDashboard,GraduationCap,BookOpen,Target,Gamepad2,Layers3,Trophy,Bookmark,BarChart3,RotateCcw,ArrowRight,ChevronRight,Clock3,Flame,Zap,Star,Menu,X,Settings,Heart,Timer,Shuffle,Scan,Medal,LockKeyhole} from 'lucide-react'
import {BarChart,Bar,XAxis,YAxis,ResponsiveContainer,Cell} from 'recharts'
import {bank,topics,useStats,hydrate,dateKey,daily,levels,shuffle,Question} from './bank'
import Quiz from './quiz'
import Learn from './learn'
import {lessons} from './learning'

const nav=[
  ['Dashboard',LayoutDashboard],['Learn',GraduationCap],['Topics',BookOpen],['Practice',Target],['Games',Gamepad2],
  ['Flashcards',Layers3],['Mock exam',Trophy],['Progress',BarChart3],['Bookmarks',Bookmark],['Mistakes',RotateCcw]
] as const
const games=[
  ['Lightning round','Answer as many as you can in 60 seconds.',Zap],
  ['Brain explorer','Identify all three highlighted structures.',Scan],
  ['Survival','Keep going until you lose three lives.',Heart],
  ['Rapid recall','Type your answers without choices.',Timer],
  ['Match master','Match each term to its role.',Layers3],
  ['Brain Bee challenge','Ten recall questions with feedback at the end.',Trophy]
] as const
export type Session={name:string;items:Question[]}
const titles=['Curious Mind','Brain Explorer','Neuron Navigator','Synapse Specialist','Anatomy Ace','Neuroscience Scholar','Brain Bee Master']
const thresholds=[0,250,750,1500,3000,5000,10000]
const labels:Record<string,string>={short:'Short answer',image:'Image identification',match:'Matching',choice:'Multiple choice',boolean:'True or false',order:'Sequence'}
export default function App(){
  const {data:s,ready,volatile}=useStats()
  const [page,setPage]=useState('Dashboard'),[menu,setMenu]=useState(false)
  const [view,setView]=useState('')
  const [session,setSession]=useState<Session|null>(null)
  const [topic,setTopic]=useState(-1),[concept,setConcept]=useState(''),[format,setFormat]=useState(''),[level,setLevel]=useState(0)
  const [length,setLength]=useState(10)
  useEffect(hydrate,[])
  const levelIndex=thresholds.filter(x=>s.xp>=x).length-1
  const next=thresholds[levelIndex+1]
  const missed=bank.filter(q=>s.last[q.id]===false)
  const saved=bank.filter(q=>s.saved.includes(q.id))
  let streak=0, yesterday=s.dates.includes(dateKey())?0:1
  while(s.dates.includes(dateKey(-streak-yesterday)))streak++
  const completed=s.daily===dateKey()
  function updateLesson(id:string){
    useStats.getState().update(st=>({...st,learning:{
      cards:st.learning?.cards||{},completed:st.learning?.completed||[],
      steps:{...st.learning?.steps,[id]:0},recent:id
    }}))
  }
  function go(p:string,i=-1) {
    setView('');setPage(p); setTopic(i); setConcept(''); setFormat(''); setLevel(0);setLength(10);setMenu(false);setSession(null);window.scrollTo(0,0)
  }
  function start(name:string,pool=bank,n=pool.length){
    setSession({name,items:name==='Daily challenge'?daily():shuffle(pool).slice(0,n)})
    window.scrollTo(0,0)
  }
  const pool=topic<0?bank:topics[topic].items
  const filtered=pool.filter(q=>(!level||q.difficulty===level)&&(!format||q.format===format)&&(!concept||q.concept===concept))
  const count=Math.min(length||filtered.length,filtered.length)
  const exam=bank.filter(q=>['short','boolean'].includes(q.format))
  const gamePools=[bank.filter(q=>['choice','boolean'].includes(q.format)),bank.filter(q=>q.asset),bank,bank.filter(q=>q.format==='short'),bank.filter(q=>q.format==='match'),exam]
  const mastery=(items:Question[])=>Math.round(100*items.filter(q=>s.last[q.id]).length/items.length)
  const isHome=page==='Dashboard'
  const list=page==='Bookmarks'?saved:missed
  const chooser=<div className="filters">
    <label>Topic<select value={topic} onChange={e=>{setTopic(+e.target.value);setConcept('')}}><option value="-1">All topics</option>{topics.map((t,i)=><option key={i} value={i}>{t.name}</option>)}</select></label>
    <label>Concept<select value={concept} onChange={e=>setConcept(e.target.value)}><option value="">All concepts</option>{Array.from(new Set(pool.map(q=>q.concept))).map(c=><option key={c} value={c}>{c.replaceAll('-',' ')}</option>)}</select></label>
    <label>Format<select value={format} onChange={e=>setFormat(e.target.value)}><option value="">All formats</option>{Object.entries(labels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <label>Difficulty<select value={level} onChange={e=>setLevel(+e.target.value)}><option value="0">All levels</option>{levels.map((l,i)=><option key={l} value={i+1}>{l}</option>)}</select></label>
    <label>Set size<select value={length} onChange={e=>setLength(+e.target.value)}>
      {[5,10,20].map(n=><option key={n} value={n}>Up to {n}</option>)}
      <option value={0}>All matches</option>
    </select></label>
    <p className="self-end">{filtered.length} matching questions</p>
  </div>
  if(session)return <Quiz session={session} learn={id=>{
    go('Learn');setView(id)
    updateLesson(id)
  }} leave={()=>{setSession(null);window.scrollTo(0,0)}} again={()=>start(session.name,session.items)}/>
  return <div className="shell">
    {menu&&<button className="shade" aria-label="Close menu" onClick={()=>setMenu(false)}/>}
    <aside className={menu?'open':''}>
      <button className="brand" onClick={()=>go('Dashboard')}><img src={asset("/art/mark.svg")} alt=""/>Neuro<span>Bee</span></button>
      <nav>{nav.map(([name,Icon],i)=><React.Fragment key={name}>
        {name==='Progress'&&<div className="sub">My learning</div>}
        <button onClick={()=>go(name)} aria-current={name===page?'page':undefined}><Icon/>{name}{name==='Mistakes'&&missed.length>0&&<small>{missed.length}</small>}</button>
      </React.Fragment>)}</nav>
      <div className="bottom">
        <button className="rank" onClick={()=>go('Progress')}><b><Medal size={20}/>Level {levelIndex+1}</b>{titles[levelIndex]}<meter min={thresholds[levelIndex]} max={next||s.xp} value={s.xp}/><small>{s.xp} {next?'/ '+next:''} XP</small></button>
        <button className="settings" onClick={()=>go('Settings')}><Settings/>Settings</button>
      </div>
    </aside>
    <main>
      <header><button className="hamb" aria-label="Menu" onClick={()=>setMenu(true)}><Menu/></button>
        <h1>{page}</h1>
        <button className="stat" onClick={()=>go('Progress')}><Flame fill="#ff862e" stroke="#ff862e"/>{streak}<span>day streak</span></button>
        <button className="stat" onClick={()=>go('Progress')}><Zap fill="#ffc72d" stroke="#ffb611"/>{s.xp} XP</button>
        <button className="avatar" aria-label="My progress" onClick={()=>go('Progress')}><img src={asset("/art/bee.svg")} alt=""/></button>
      </header>
      {volatile&&<p role="alert">Storage unavailable. Progress will last for this visit only.</p>}
      {!ready?<p>Loading your practice…</p>:<>
      {page==='Learn'&&<Learn start={start} view={view} setView={setView}/>}
      {isHome&&<section className="hero">
        <svg className="trail" viewBox="0 0 550 230" fill="none" aria-hidden="true"><path d="M-32 164C106 232 138 82 80 103S163 241 265 102S341 222 591 164" stroke="white" opacity=".55" strokeWidth="2.5" strokeDasharray="6 8" strokeLinecap="round"/></svg>
        <img src={asset("/art/bee.svg")} alt=""/>
        <i>✦</i><i>✦</i><i>✦</i><i>✦</i>
        <div className="relative"><span className="badge"><Star fill="currentColor" size={15}/>{completed?'Completed today':'Up to 100 XP'}</span>
        <h2>Daily Challenge</h2><p>10 questions <em>•</em> Mixed topics <em>•</em> <Clock3 size={16}/> 5 min</p>
        <button className="primary" onClick={()=>start('Daily challenge')}>{completed?'Practice again':'Start challenge'}<ArrowRight/></button></div>
      </section>}
      {isHome&&<button className="learnBanner" onClick={()=>go('Learn')}><GraduationCap/><span>Learn neuroscience</span><small>{s.learning?.completed.length||0}/{lessons.length} guided · {s.book?.done.length||0}/118 book lessons</small><ChevronRight/></button>}
      {(isHome||page==='Topics')&&<>
        {isHome&&<div className="heading"><h2>Explore topics</h2><button onClick={()=>go('Topics')}>View all {topics.length} <ArrowRight/></button></div>}
        {!isHome&&<p className="mb-5 text-slate-600">{topics.length} topics · {bank.length} questions</p>}
        <div className="topics">{(isHome?topics.slice(0,3):topics).map((t,i)=><button key={t.name} className={'tile tone'+i%3} onClick={()=>go('Practice',i)}>
          <div className="art"><img src={asset('/art/'+t.art+'.svg')} alt=""/></div>
          <div className="details"><h3>{t.name}</h3><p>{t.items.length} questions</p>
          <div className="row"><progress max="100" value={mastery(t.items)}/><strong>{mastery(t.items)}%</strong></div>
          <div className="practice">Practice <ArrowRight/></div></div>
        </button>)}</div>
        {!isHome&&<section className="panel"><h2>Practice by concept</h2>{chooser}<Start count={count} onClick={()=>start('Practice',filtered,count)}/></section>}
      </>}
      {isHome&&<><div className="heading"><h2>Quick practice</h2></div>
        <div className="quick">{([['Quick quiz','5 mixed questions',Shuffle,()=>start('Quick quiz',bank,5)],['Flashcards','Flip and recall',Layers3,()=>start('Flashcards',bank,10)],['Review mistakes',missed.length?missed.length+' to revisit':'No mistakes yet',RotateCcw,()=>go('Mistakes')]] as const).map(([name,desc,Icon,onClick],i)=>
        <button className={'action tone'+i} key={name} onClick={onClick}><b><Icon/></b><div><h3>{name}</h3><p>{desc}</p></div><ChevronRight/></button>)}</div></>}
      {(page==='Practice'||page==='Flashcards')&&<section className="panel"><h2>{topics[topic]?.name||(page==='Practice'?'Build a practice set':'Build a flashcard deck')}</h2>
        <p>{page==='Practice'?'Choose any combination below. You’ll get feedback after each answer.':'Recall the answer, then flip the card to check it.'}</p>{chooser}
        <Start count={count} onClick={()=>start(page,filtered,count)}/></section>}
      {page==='Games'&&<div className="games">{games.map(([name,desc,Icon],i)=><button className={'panel tone'+i%3} key={name} onClick={()=>start(name,gamePools[i],i===5?10:undefined)}><Icon/><h3>{name}</h3><p>{desc}</p><b>Play <ArrowRight/></b></button>)}</div>}
      {page==='Mock exam'&&<section className="panel"><Trophy/><h2>Brain Bee mock exam</h2><p>10 minutes · 10 short-answer and true/false questions · Mixed topics</p><p>Practice without hints. Check your answers and textbook references after submitting. This is an independent practice exam.</p><button className="primary" onClick={()=>start(page,exam,10)}>Begin exam <ArrowRight/></button></section>}
      {page==='Progress'&&<section className="panel"><h2>Level {levelIndex+1} · {titles[levelIndex]}</h2>
        <p>{s.xp} XP earned · {s.hits} correct in {s.attempts} attempts · {streak} day streak</p>
        <button className="back" onClick={()=>go('Learn')}>Learning · {s.learning?.completed.length||0}/{lessons.length} guided · {s.book?.done.length||0}/118 book lessons <ArrowRight size={16}/></button>
        <h3>Topic mastery</h3><p>Percentage of each topic’s questions answered correctly on your latest attempt.</p>
        <ResponsiveContainer width="100%" height={topics.length*48+45}>
          <BarChart layout="vertical" data={topics.map(t=>({name:t.name,value:mastery(t.items)}))} margin={{right:36}}>
            <XAxis type="number" unit="%" domain={[0,100]}/>
            <YAxis type="category" dataKey="name" width={108} interval={0} tick={{fontSize:12}}/>
            <Bar dataKey="value" barSize={16} radius={6} background={{fill:'#f1f0fa'}} label={{position:'right',formatter:(v:number)=>v+'%'}}>
              {topics.map((t,i)=><Cell key={t.name} fill={['#7657ef','#15ac9a','#fb8756'][i%3]}/>)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <h3>Achievements</h3>{[['First correct answer',s.hits>0],['Daily challenger',!!s.daily],['Three-day streak',streak>=3],['Perfect round',s.best>=10],['All topics mastered',mastery(bank)===100]].map(([title,done])=><p className="row" key={String(title)}>{done?<Medal color="#ed9509"/>:<LockKeyhole/>}{title}</p>)}</section>}
      {['Bookmarks','Mistakes'].includes(page)&&<section className="panel"><h2>{list.length?list.length+' to review':page==='Bookmarks'?'No bookmarks yet':'No mistakes to review'}</h2>
        <p>{page==='Bookmarks'?'Save questions with the bookmark button while practicing.':'Incorrect answers appear here until you answer them correctly.'}</p>
        <button className="primary" onClick={()=>list.length?start(page,list):go('Practice')}>{list.length?'Review all':'Start practice'} <ArrowRight/></button>
        {list.map(q=><button className="listitem" key={q.id} onClick={()=>start(page,[q])}>{q.prompt}<ChevronRight/></button>)}</section>}
      {page==='Settings'&&<section className="panel"><h2>Local profile</h2><p>Your progress and bookmarks are stored in this browser. Clearing site data will remove them.</p><button className="primary" onClick={()=>{const a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(s));a.download='neurobee-progress.json';a.click()}}>Download my progress</button>
        <h3>About NeuroBee</h3><p>Independent practice based on Brain Facts (2018) and Neuroscience: Science of the Brain (2003). Questions and diagrams are drafts pending scientific review. References use PDF page numbers.</p></section>}
      </>}
    </main>
  </div>
}
function Start({count,onClick}:{count:number;onClick:()=>void}){
  return <button className="primary" disabled={!count} onClick={onClick}>{count?'Start · '+count+' question'+(count===1?'':'s'):'No matches — change a filter'}<ArrowRight/></button>
}
