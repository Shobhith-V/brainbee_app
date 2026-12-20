import React from 'react'

// Left lateral view. The lobe boundaries are simplified teaching landmarks.
const regions=[
  ['Frontal','#bdabff','M180 238Q131 247 106 212Q76 203 87 162Q80 137 107 114Q112 81 158 74Q181 42 219 50Q243 22 286 36Q252 77 285 124Q312 154 307 185Q200 195 180 238Z'],
  ['Parietal','#66dbcf','M286 36Q321 19 351 37Q395 24 422 55Q466 51 482 87Q481 142 458 169L434 246Q393 206 365 159L307 185Q312 154 285 124Q252 77 286 36Z'],
  ['Temporal','#ffb687','M180 238Q200 195 307 185L365 159Q393 206 434 246Q418 249 381 265Q328 274 286 293Q222 315 193 287Q175 269 180 238Z'],
  ['Occipital','#7ec9ff','M482 87Q523 95 530 135Q562 153 552 190Q574 226 540 248Q515 271 458 249L434 246L458 169Q481 142 482 87Z']
]
export function Atlas({selected,onPick}:{selected:number;onPick:(i:number)=>void}){
  return <div className="atlas">
    <svg viewBox="40 0 560 387" aria-label="Left hemisphere viewed from the side, front on the left. Select a colored lobe." role="group">
      <g stroke="#464169" strokeWidth="4" strokeLinejoin="round">
        <path fill="#c3c3db" d="M299 237Q300 271 321 279Q298 310 339 321L367 374L403 361Q367 299 379 243Z"/>
        <path fill="#dedcf1" d="M362 241C316 316 429 355 489 318Q537 294 494 242Z"/>
        <path fill="none" d="M367 282Q426 318 506 278M378 298Q425 330 498 295M397 315Q440 336 480 313"/>
        {regions.map(([name,color,path],i)=><path role="button" tabIndex={0} key={name} fill={color} d={path}
          aria-pressed={selected===i} aria-label={name+' lobe'} opacity={selected===i?1:.62}
          strokeWidth={selected===i?6:3} onClick={()=>onPick(i)}
          onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPick(i)}}}/>)}
        <path fill="none" pointerEvents="none" strokeLinecap="round" opacity=".45" d="M158 74Q146 109 190 109T236 77M219 50L216 81M107 114Q115 143 167 138T251 161M87 162Q138 184 163 159M143 217Q159 187 209 177M351 37Q314 56 327 97T348 143M422 55Q365 61 373 108T439 143M417 87Q405 112 460 111M213 241Q234 217 283 225T363 207M249 297Q239 265 277 257T328 247M530 135Q488 126 494 164T552 190M463 201Q496 183 512 216"/>
      </g>
      {[[173,157],[380,104],[286,240],[508,178]].map(([x,y],i)=><g key={x} pointerEvents="none"><circle cx={x} cy={y} r="20" fill="white"/><text fontSize="23" fontWeight="bold" fill="#212143" x={x} y={y+8} textAnchor="middle">{i+1}</text></g>)}
    </svg>
    <small>Front ← Left hemisphere → Back</small>
  </div>
}

// The two anatomical groupings overlap. Select the group or a single level.
export function Stem({selected,onPick}:{selected:number;onPick:(i:number)=>void}){
  const parts=[
    ['Midbrain','M103 15H175L180 76H98Z',46],
    ['Pons','M98 76H180V152H98Q35 114 98 76Z',118],
    ['Medulla','M98 152H180L159 220H115Z',186],
    ['Cerebellum','M181 95C232 42 355 95 315 154Q256 211 181 140Z',127]
  ] as const
  return <div className="atlas">
    <svg viewBox="0 0 360 238" role="group" aria-label="Simplified side view. The three stacked levels at left form the brainstem.">
      {parts.map(([name,path,y],i)=>{
        const lit=selected===i||selected===3&&i>0
        return <g role="button" key={name} tabIndex={0} aria-label={i===3?'Show hindbrain':name}
          aria-pressed={lit} onClick={()=>onPick(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onPick(i)}}}>
          <path d={path} fill={lit?'#ffc963':'#e4dfff'} stroke="#584982" strokeWidth="2"/>
          <text x={i===3?247:132} y={y} fontSize="14" fill="#282043" textAnchor="middle" fontWeight="bold">{name}</text>
        </g>
      })}
    </svg>
    <small>Schematic · The three stacked regions form the brainstem. Select the cerebellum to highlight the hindbrain.</small>
  </div>
}
