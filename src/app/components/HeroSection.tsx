import { useEffect, useRef, useState } from 'react';

const letters: Record<string,string> = {
 A:'0e11111f111111', N:'11191915131311', G:'0f10101711110f',
 E:'1f10101e10101f', J:'1f02020212120c', L:'1010101010101f',
 O:'0e11111111110e', V:'11111111110a04', I:'1f04040404041f', D:'1e11111111111e',
};

function Word({value}:{value:string}) {
  return <svg aria-hidden viewBox={`0 0 ${value.length*6-1} 7`} shapeRendering="crispEdges">
    {[...value].map((letter,i)=><path key={i} fill="currentColor" d={
      letters[letter].match(/../g)!.map((hex,y)=>[...parseInt(hex,16).toString(2).padStart(5,'0')].map((bit,x)=>bit==='1'?`M${6*i+x} ${y}h1v1h-1Z`:'').join('')).join('')
    }/>)}
  </svg>
}

function Ship(){
 return <svg viewBox="0 0 32 32" aria-hidden shapeRendering="crispEdges">
  <path fill="#1457bf" d="M2 26V15h2v6h4v-4h4V9h2V4h4v5h2v8h4v4h4v-6h2v11h-5v-2H7v2Z"/>
  <path fill="#58dcff" d="M4 23h3v-3h4v-4h3V7h4v9h3v4h4v3h3v2h-5v-2h-5v-2h-4v2H9v2H4Z"/>
  <path fill="white" d="M15 2h2v10h-2zM6 21h3v2H6zm17 0h3v2h-3z"/>
  <path fill="#ffce32" d="M14 16h4v4h-4zm-1 8h6v3h-2v4h-2v-4h-2z"/>
 </svg>
}

function Cabinet({label,href,side}:{label:string,href:string,side:string}){
 return <a href={href} className={'cab '+side} aria-label={label}>
 <svg viewBox="0 0 160 252" aria-hidden>
  <g stroke="currentColor" strokeWidth="1.5" strokeLinejoin="bevel">
   <path fill="#06091b" d="M17 249V163L8 151V138L21 116L25 48L18 39V5H142V39L135 48L139 116L152 138V151L143 163V249Z"/>
   <path fill="currentColor" opacity=".28" d="M18 5h124v34H18zM21 116h118l13 22H8zM8 141h144v7H8Z"/>
   <path fill="#01020c" d="M23 9h114v26H23zM30 50h100l4 62H26Z"/>
   <path fill="#0a1029" strokeOpacity=".46" strokeWidth="3" d="M22 245v-80h116v80M31 44h98M13 144h134"/>
  </g>
  <text x="80" y="28" fill="currentColor" textAnchor="middle" fontFamily="monospace" fontWeight="900" fontSize={label.length > 8 ? 15 : 18}>{label}</text>
  {Array.from({length:36},(_,i)=><rect key={i} x={32+i*37%97} y={53+i*i*7%56} width={i%4?1:2} height="1" fill={i%3?'currentColor':'white'}/>)}
  {side==='stackCab' ? <path fill="currentColor" fillRule="evenodd" d="M52 69l28-12 28 12-28 12zM52 79l28 12 28-12v7L80 98 52 86zM52 91l28 12 28-12v6l-28 12-28-12z"/> :
   side==='awardCab' ? <path fill="currentColor" fillRule="evenodd" d="M64 59h32v5h11v14l-9 9h-7l-7 5v6h11v6H65v-6h11v-6l-7-5h-7l-9-9V64h11zM58 69v7l6 6V69zm44 0h-6v13l6-6zM80 63l3 7h7l-6 5 2 7-6-4-6 4 2-7-6-5h7z"/> :
   side==='mainCab'?<g transform="translate(51 50) scale(.36 .23)"><Ship/></g>:
   <path transform="translate(56 62) scale(3)" fill="currentColor" d={side==='leftCab'?'M3 1h1v2H3zm9 0h1v2h-1zM4 3h8v2h2v2h2v4h-2V9h-2v2H4V9H2v2H0V7h2V5h2zm0 3v2h2V6zm6 0v2h2V6zM3 11h2v2H3zm8 0h2v2h-2z':'M0 1h16v11H0zm1 2v8h14V3L8 9zm2 0 5 4 5-4z'} fillRule="evenodd"/>}
  <ellipse cx="43" cy="130" rx="12" ry="4" fill="#020311"/>
  <path stroke="#999db6" strokeWidth="3" d="M43 128v-12"/>
  <circle cx="43" cy="115" r="5" fill="#cf1643"/><circle cx="42" cy="113" r="2" fill="#ffad83"/>
  {[91,110,101,120].map((x,i)=><ellipse key={x} cx={x} cy={i<2?123:131} rx="5" ry="3" fill="#ef2347" stroke="#490d26" strokeWidth="2"/>)}
  <rect x="56" y="174" width="48" height="43" rx="4" stroke="#253860" strokeWidth="3" fill="#01030b"/>
  {[66,85].map(x=><g key={x}><rect x={x} y="181" width="9" height="10" fill="#b4390a"/><rect x={x+3} y="183" width="3" height="6" fill="#ffdb53"/><rect x={x} y="199" width="9" height="7" stroke="#213254"/></g>)}
 </svg></a>
}

function StarGame() {
 const dialog = useRef<HTMLDialogElement>(null)
 const [score, setScore] = useState(0)
 const [target, setTarget] = useState(4)
 const [seconds, setSeconds] = useState(0)
 const [best, setBest] = useState(0)
 useEffect(() => {
   if (!seconds) return
   const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000)
   return () => clearTimeout(timer)
 }, [seconds])
 function start() {
   setScore(0)
   setTarget(4)
   setSeconds(15)
   dialog.current?.showModal()
 }
 function hit(i:number) {
   if (i !== target || !seconds) return
   setScore(score + 1)
   setBest(Math.max(best, score + 1))
   setTarget((i + 1 + Math.floor(Math.random()*8)) % 9)
 }
 return <>
   <button className="play-star" onClick={start}>&#9733; Play Star Tap</button>
   <dialog ref={dialog} aria-labelledby="game-name" onClose={()=>setSeconds(0)}
     onKeyDown={e=>{if(!e.repeat && /^[1-9]$/.test(e.key)) hit(Number(e.key)-1)}}>
    <h2 id="game-name">Star Tap</h2>
    <p>Tap the star or press its number key before time runs out.</p>
    <div className="score">{seconds}s / Score {score} / Best {best}</div>
    {seconds > 0 ? <div className="targets">{Array.from({length:9},(_,i)=>
      <button key={i} onClick={()=>hit(i)} aria-label={`${i+1}${target===i?' star':''}`}>
        <small>{i+1}</small>{i===target && <span>&#9733;</span>}
      </button>)}</div> : <p role="status">Time up! You caught {score}.</p>}
    {!seconds && <button onClick={start}>Play again</button>}
    <button onClick={()=>dialog.current?.close()}>Close</button>
   </dialog>
 </>
}

export function HeroSection(){
 const [tone,setTone]=useState(()=>{
   try { return Number(localStorage.getItem('arcade-tone')) || 0 } catch { return 0 }
 })
 return <section className="arcade">
  <div className="intro">
   <h1 aria-label="Anjelo Vidal"><Word value="ANJELO"/><Word value="VIDAL"/></h1>
   <p>I'm a full-stack developer from the Philippines. I build web and mobile apps, from the database to the interface.</p>
   <div className="trim">Cabinet color {[0,72,145,215,290].map((n,i)=><button key={n} aria-label={['Blue','Purple','Pink','Gold','Green'][i]} aria-pressed={tone===n} onClick={()=>{
     setTone(n)
     try { localStorage.setItem('arcade-tone', String(n)) } catch { /* Session only */ }
   }} style={{background:'dodgerblue',filter:`hue-rotate(${n}deg)`}}/>)}</div>
  </div>
  <nav aria-label="Arcade sections" className="room lineup" style={{filter:`hue-rotate(${tone}deg)`}}>
   <div className="moon"/><div className="skyline">{Array.from({length:31},(_,i)=><i key={i} style={{height:30+i*43%71+'%'}}/>)}</div>
   <div className="floor"/>
   <Cabinet label="ABOUT ME" href="#about" side="mainCab"/>
   <Cabinet label="PROJECTS" href="#work" side="leftCab"/>
   <Cabinet label="STACK" href="#stack" side="stackCab"/>
   <Cabinet label="CREDENTIALS" href="#credentials" side="awardCab"/>
   <Cabinet label="CONTACT" href="#contact" side="rightCab"/>
  </nav>
  <StarGame/>
 </section>
}
export { Ship }
