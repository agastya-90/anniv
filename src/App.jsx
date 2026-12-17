import {useState,useEffect,useLayoutEffect,useRef,useMemo,createContext,useContext} from 'react'
import {motion,AnimatePresence} from 'framer-motion'

const img=n=>`${import.meta.env.BASE_URL}img/p${n}.webp`
const P=[
"Happy 2 months meri jaannn ❤️ It's been 2 months already and honestly, I love all the little moments we share, our random conversations, teasing, laughs and even our stupid fights. Like how tf do we end up talking for 6-7 hours without even realising how much time has passed 😭😂 I genuinely enjoy every bit of it with you.",
"And I hope you've realised by now that there's absolutely no escaping me hehe. I'll annoy you for no reason, irritate you over the smallest things, keep disturbing you when you want peace and basically get on your nerves till you feel like beating the shit out of me 😭😂 And ofc, winning you back every single time is probably my second favourite hobby. You're stuck with me, meri jaan ❤️",
"I know I've made you cry 4 times, so as compensation, as your king, I give you full authority to bite me as much as you want and mark your territory (only on 4th and 5th Jan hehe) 😭. But seriously, I hope I never make you cry because of me again. I just wanna keep making you smile and give you more reasons to be happy.",
"We need to lock tf in, can't have Karan and Kiara having unhealthy and broke parents already 🤰. Here's to more stupid fights, endless teasing, random madness and a whole lot of me annoying you."]
const SIGN="Love youuu ❤️"
const PB=[
"Shubho 2 mash amar jaaaan ❤️ Dekhte dekhte 2 mash hoye gelo, ar sotti bolte amader chhoto chhoto sob muhurto amar eto bhalo lage, amader elomelo golpo, khunshuti, hashi, even amader boka boka jhogragulo-o. Ei je kibhabe amra 6-7 ghonta kotha bole phelechi ar tertai pai na kokhon eto somoy kete gelo 😭😂 Tomar sathe protita muhurto ami sotti-i enjoy kori.",
"Ar asha kori ekhon bujhe gechho, amar haat theke tomar paliye jawar kono rasta nei, hehe. Ami kono karon chhara-i tomake jalabo, chhoto chhoto kothay birokto korbo, tumi shanti chaile-o disturb korei jabo, ar emonbhabe matha garom kore debo je tomar ichhe korbe amake dhore petate 😭😂 Ar ofc, protibar tomake manie neowata probably amar second favourite shokh. Tumi amar kachei atke gechho, amar jaan ❤️",
"Jani ami tomake 4 bar kadiyechhi, tai compensation hisebe, tomar raja hisebe, ami tomake purno odhikar dilam amake joto khushi kamranor ar tomar territory mark korar (shudhu 4th ar 5th Jan, hehe) 😭. Kintu sotti bolchhi, asha kori amar jonno ar kokhono tomake kadte hobe na. Ami shudhu tomake hasate chai ar khushi thakar aro onek karon dite chai.",
"Ebar ekdom mon diye lege porte hobe, Karan ar Kiara-r baba-ma ekhoni osustho ar fotur hobe, seta toh hote deowa jay na 🤰. Aro boka boka jhogra, ontohin khunshuti, elomelo pagolami ar tomake jalanor aro onek onek ayojoner jonno."]
const SIGNB="Bhalobashi go ❤️"
const NOS=[['HOW DARE YOU 😭','Etoo shahosh tomar! 😭'],['Excuse me????','Ki bolle????'],['Wrong answer, try again.','Bhul uttor, abar chesta koro.'],['Nice try HAHAHA.','Bhalo chesta, hahaha.'],['You really thought? 💀','Sotti bhable? 💀'],['NO IS NOT AN OPTION.','"Na" bole kichhu nei.']]
const TXT={ask:['Do you love me? 🥺','Tumi ki amake bhalobasho? 🥺'],yes:['YES ❤️','Haa ❤️'],no:['NO 💔','Na 💔'],
i1:['Okay so...','Shono toh...'],i2:['I made you a tiny <b>Wrapped</b>','Ami tomar jonno ekta chhotto <b>Wrapped</b> baniyechhi'],i3:['of our first 2 months 💕','amader prothom 2 masher 💕'],
m1:['Memory no. 1 📸','Smriti no. 1 📸'],m2:['Memory no. 2','Smriti no. 2'],m3:['Memory no. 3','Smriti no. 3'],m4:['Memory no. 4','Smriti no. 4'],
c1:['us, but make it aesthetic 🥹','amra, tobe ektu aesthetic kore 🥹'],c2:['peak chaos 😭','ekdom pagolami 😭'],c3:['that tongue tho 😝','oi jibhta kintu 😝'],c4:['stolen kisses 💋','churi kora chumu 💋'],
s1:['Okay waittt...','Darao darao...'],s2:['Do you know what my favourite picture is?','Jano amar sobcheye priyo chhobita konta?'],s3:['Are you ready?','Tumi ready?'],
f1:['HAHAHAHA WAITTT 😭','HAHAHAHA DARAO 😭'],f2:["Sorry, I'm jokinggg.",'Sorry, moja korchhilam.'],
r1:["Okay okay... NOW I'm serious.",'Thik achhe thik achhe... ebar serious.'],r2:['this one. always this one 🤍','eta-i. sobshomoy eta-i 🤍'],
nx:['next ↓','porer ↓'],e1:["Here's to us, meri jaan ❤️",'Amader jonno, amar jaan ❤️'],e2:["2 months down, forever to go (and you still can't escape me hehe).",'2 mash shesh, sarajibon baki (ar tumi ekhono amar haat theke paliye jete parbe na, hehe).'],
e3:['Replay our little story ↻','Amader chhotto golpota abar dekho ↻'],hint:['tap to continue 💕','egote tap koro 💕']}
const LangCtx=createContext('en')
const useT=()=>{const l=useContext(LangCtx);return k=>TXT[k][l==='bn'?1:0]}
const H=({k})=>{const t=useT();return <span dangerouslySetInnerHTML={{__html:t(k)}}/>}
const STK=[[['🧸',7,14,38],['🎀',82,10,34],['⭐',10,80,30],['🌸',80,78,36],['💌',46,5,26]],
 [['🌷',80,14,34],['🧸',6,72,40],['💗',84,66,28],['✨',8,12,30]],
 [['🎀',8,10,34],['🌸',84,18,32],['⭐',86,80,30],['🧸',5,82,36],['💖',50,90,24]]]

function Rain({list=['💗','💖','🩷','💕','🌸','✨'],n=22,cls=''}){
  const it=useMemo(()=>Array.from({length:n},(_,k)=>({e:list[k%list.length],l:Math.random()*100,s:16+Math.random()*22,d:6+Math.random()*7,dl:-Math.random()*12})),[])
  return it.map((h,k)=><span key={k} className={'fall '+cls} style={{left:h.l+'%',fontSize:h.s,animationDuration:h.d+'s',animationDelay:h.dl+'s'}}>{h.e}</span>)
}
const Stk=({set})=>set.map(([e,l,t,s],k)=><span key={k} className="stk" style={{left:l+'%',top:t+'%',fontSize:s,animationDelay:k*.7+'s'}}>{e}</span>)
const L=({d=0,className,children})=><motion.div className={className} initial={{opacity:0,y:24,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{delay:d,duration:.7}}>{children}</motion.div>
function Photo({src,alt='',cls}){const[bad,setBad]=useState(false);return bad?<div className="ph">🧸</div>:<img className={cls} src={src} alt={alt} draggable={false} onError={()=>setBad(true)}/>}

function Ask({onYes}){
  const t=useT(),bn=useContext(LangCtx)==='bn'
  const ph=useRef(),pos=useRef({x:0,y:0}),moved=useRef(false),last=useRef(-1),busy=useRef(0),tm=useRef()
  const[p,setP]=useState(null),[m,setM]=useState(null),[go,setGo]=useState(false)
  useLayoutEffect(()=>{const f=()=>{if(moved.current)return;const r=ph.current.getBoundingClientRect();pos.current={x:r.left,y:r.top};setP({...pos.current})};f();addEventListener('resize',f);return()=>removeEventListener('resize',f)},[])
  const dodge=()=>{const now=Date.now();if(now-busy.current<120)return;busy.current=now
    const W=innerWidth,H=innerHeight;let x,y,t=0
    do{x=60+Math.random()*(W-230);y=90+Math.random()*(H-190);t++}while(t<30&&Math.hypot(x-pos.current.x,y-pos.current.y)<140)
    moved.current=true;pos.current={x,y};setP({x,y})
    let k;do{k=Math.floor(Math.random()*NOS.length)}while(k===last.current);last.current=k
    setM({k,id:now});clearTimeout(tm.current);tm.current=setTimeout(()=>setM(null),1500)}
  useEffect(()=>{const mv=e=>{const c={x:pos.current.x+56,y:pos.current.y+26};if(Math.hypot(e.clientX-c.x,e.clientY-c.y)<95)dodge()};addEventListener('pointermove',mv);return()=>{removeEventListener('pointermove',mv);clearTimeout(tm.current)}},[])
  return <motion.div className="slide" exit={{opacity:0}}>
    <Stk set={STK[0]}/>
    <motion.h1 className="script big" initial={{scale:.5,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',bounce:.5}}>{t('ask')}</motion.h1>
    <div className="row"><button className="yes" onClick={()=>{setGo(true);setTimeout(onYes,900)}}>{t('yes')}</button><span ref={ph} className="phn"/></div>
    {p&&<div className="nowrap" style={{transform:`translate(${p.x}px,${p.y}px)`}}>
      <button className="no" onPointerEnter={dodge} onPointerDown={dodge} onClick={dodge}>{t('no')}</button>
      <AnimatePresence>{m&&<motion.span key={m.id} className="msg" initial={{opacity:0,scale:.3,y:10}} animate={{opacity:1,scale:1,y:0}} exit={{opacity:0,scale:.5,y:-14}}>{NOS[m.k][bn?1:0]}</motion.span>}</AnimatePresence></div>}
    {go&&<motion.div className="burst" initial={{scale:0}} animate={{scale:34}} transition={{duration:.9,ease:'easeIn'}}>💖</motion.div>}
  </motion.div>
}

const Intro=()=><><L className="big script" d={.2}><H k="i1"/></L><L className="mid" d={1.1}><H k="i2"/></L><L className="mid" d={2}><H k="i3"/></L></>
const Tx=H
const Pic=({n,title,cap,rot=0,zoom})=><>
  <L className="script mid2" d={.1}><Tx k={title}/></L>
  <motion.div className="pol" initial={{scale:zoom?2:.5,opacity:0,rotate:zoom?0:rot-14}} animate={{scale:1,opacity:1,rotate:rot}} transition={{duration:1,type:'spring',bounce:.3}}>
    <span className="tape"/><Photo src={img(n)}/><div className="cap hand"><Tx k={cap}/></div></motion.div></>

function Suspense({next}){
  const t=useT(),bn=useContext(LangCtx)==='bn',T=[t('s1'),t('s2'),t('s3'),'3','2','1'],D=[2000,2800,2200,1000,1000,1000]
  const[s,setS]=useState(0)
  useEffect(()=>{if(s>=T.length){next();return}const t=setTimeout(()=>setS(s+1),D[s]);return()=>clearTimeout(t)},[s])
  return <>
    <div className="blurs">{[1,2,5].map(n=><i key={n} style={{backgroundImage:`url(${img(n)})`}}/>)}</div>
    <AnimatePresence mode="wait">{s<T.length&&<motion.div key={s} className={s>2?'cd script':'script mid2'} style={{minHeight:130,display:'flex',alignItems:'center'}} initial={{opacity:0,scale:.6}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:1.4}}>{T[s]}</motion.div>}</AnimatePresence>
    <div className="mid">🥺 ✨ 💗 ✨ 🥺</div></>
}
const Full=({n,anim,children})=><motion.div className="full" {...anim}><div className="fbg" style={{backgroundImage:`url(${img(n)})`}}/><Photo src={img(n)} cls="fimg"/>{children}</motion.div>
function Fake(){
  const t=useT()
  const[j,setJ]=useState(false);useEffect(()=>{const t=setTimeout(()=>setJ(true),2300);return()=>clearTimeout(t)},[])
  return <>
    <Full n={3} anim={{initial:{scale:.3,opacity:0},animate:{scale:[.3,1.12,1],opacity:1},transition:{duration:.8}}}/>
    <Rain list={['😂','🤣']} n={18} cls="lol"/>
    <motion.div className="ftxt script mid2" style={{top:58}} initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} transition={{delay:.6}}>{t('f1')}</motion.div>
    {j&&<motion.div className="ftxt hand big" style={{bottom:70}} initial={{opacity:0,scale:.5}} animate={{opacity:1,scale:1}}>{t('f2')}</motion.div>}</>
}
function Real(){
  const t=useT()
  const[show,setShow]=useState(false);useEffect(()=>{const t=setTimeout(()=>setShow(true),1900);return()=>clearTimeout(t)},[])
  return <>
    <AnimatePresence>{!show&&<motion.div className="veil" key="v" exit={{opacity:0}} transition={{duration:.5}}><L className="script mid2" d={.2}>{t('r1')}</L></motion.div>}</AnimatePresence>
    {show&&<><Full n={6} anim={{initial:{scale:1.2,opacity:0,filter:'blur(12px)'},animate:{scale:1,opacity:1,filter:'blur(0px)'},transition:{duration:.9}}}/>
    <Rain list={['✨','💗','💖','🌟']} n={16}/>
    <motion.div className="ftxt hand big" style={{bottom:70}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.9}}>{t('r2')}</motion.div></>}</>
}
function Letter({unlock}){
  const t=useT(),bn=useContext(LangCtx)==='bn',PP=bn?PB:P
  const[n,setN]=useState(0),ref=useRef()
  useEffect(()=>{if(n>=5){const t=setTimeout(unlock,2500);return()=>clearTimeout(t)}const t=setTimeout(()=>setN(n+1),n?6500:600);return()=>clearTimeout(t)},[n])
  useEffect(()=>{ref.current?.scrollTo({top:ref.current.scrollHeight,behavior:'smooth'})},[n])
  return <>
    <div className="letter" ref={ref} onClick={e=>e.stopPropagation()}>
      {PP.slice(0,n).map((t,k)=><motion.p key={k} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:1}}>{t}</motion.p>)}
      {n>=5&&<motion.div className="sign script" initial={{scale:0,rotate:-10}} animate={{scale:[0,1.3,1],rotate:0}} transition={{duration:.9}}>{bn?SIGNB:SIGN}</motion.div>}
      {n>0&&n<5&&<button className="nx" onClick={()=>setN(n+1)}>{t('nx')}</button>}</div>
    {n>=5&&<Rain list={['❤️','💗','💖']} n={14}/>}</>
}
const End=({onReplay})=><>
  <Rain n={26}/>
  <L className="script big" d={.2}><Tx k="e1"/></L>
  <L className="mid" d={1}><Tx k="e2"/></L>
  <div className="col">{[[2,-5],[8,0],[1,5]].map(([n,r],k)=><motion.div key={n} className="pol mini" initial={{opacity:0,y:40,rotate:0}} animate={{opacity:1,y:0,rotate:r}} transition={{delay:1.5+k*.35}}><Photo src={img(n)}/></motion.div>)}</div>
  <L d={2.8}><button className="replay" onClick={e=>{e.stopPropagation();onReplay()}}><Tx k="e3"/></button></L></>

const slides=[
 {c:Intro,wait:3300},
 {c:()=><Pic n={4} title="m1" cap="c1" zoom/>,wait:2600},
 {c:()=><Pic n={1} title="m2" cap="c2" rot={-4}/>,wait:2200},
 {c:()=><Pic n={2} title="m3" cap="c3" rot={3}/>,wait:2200},
 {c:()=><Pic n={5} title="m4" cap="c4" rot={-2}/>,wait:2200},
 {c:Suspense,wait:1e9},
 {c:Fake,wait:4800},
 {c:Real,wait:3800},
 {c:Letter,wait:1e9},
 {c:End,wait:1}]

function Story({onReplay}){
  const[i,setI]=useState(0),[ready,setReady]=useState(false),last=slides.length-1
  const next=()=>setI(x=>Math.min(x+1,last)),unlock=()=>setReady(true)
  useEffect(()=>{setReady(false);const w=slides[i].wait;if(w>9e8)return;const t=setTimeout(unlock,w);return()=>clearTimeout(t)},[i])
  const C=slides[i].c
  const tap=e=>{if(!ready)return;if(e.clientX<innerWidth*.25&&i>0)setI(i-1);else if(i<last)next()}
  return <motion.div style={{position:'absolute',inset:0}} initial={{opacity:0}} animate={{opacity:1}} onClick={tap}>
    <div className="bars">{slides.map((_,k)=><i key={k} className={'bar'+(k<=i?' on':'')}/>)}</div>
    <AnimatePresence mode="wait"><motion.div key={i} className="slide" initial={{opacity:0,y:40,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-40}} transition={{duration:.45}}>
      <Stk set={STK[i%3]}/><C next={next} unlock={unlock} onReplay={onReplay}/></motion.div></AnimatePresence>
    <AnimatePresence>{ready&&i<last&&<motion.div className="hint" initial={{opacity:0}} animate={{opacity:.7}} exit={{opacity:0}}><Tx k="hint"/></motion.div>}</AnimatePresence>
  </motion.div>
}
export default function App(){
  const[ph,setPh]=useState('ask'),[lang,setLang]=useState('en')
  return <LangCtx.Provider value={lang}><div className={'app'+(lang==='bn'?' bn':'')}><Rain/>
    <button className="lang" onClick={()=>setLang(lang==='en'?'bn':'en')}>{lang==='en'?'Bangla':'English'}</button>
    <AnimatePresence mode="wait">{ph==='ask'?<Ask key="a" onYes={()=>setPh('story')}/>:<Story key="s" onReplay={()=>setPh('ask')}/>}</AnimatePresence></div></LangCtx.Provider>
}
