"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Brain, Bug, Check, Code2, Flame, Lightbulb, ScanSearch, Sparkles, Trophy, X } from "lucide-react";
import { questions, type GameMode, type Question } from "@/data/questions";

type Stats = { answered:number; correct:number; streak:number; bestStreak:number; completed:string[] };
const initialStats:Stats = {answered:0,correct:0,streak:0,bestStreak:0,completed:[]};
const modes = [
  {id:"pattern" as GameMode,title:"Spot the pattern",subtitle:"Recognize the technique",icon:Brain},
  {id:"problem" as GameMode,title:"Name that problem",subtitle:"Identify the coding question",icon:ScanSearch},
  {id:"debug" as GameMode,title:"Debug the snippet",subtitle:"Find the hidden mistake",icon:Bug}
];
function CodeView({code}:{code:string}) {
  return <pre className="code-view"><div className="code-top"><i/><i/><i/><small>solution.cpp</small></div><code>{code}</code></pre>;
}
export default function Home() {
  const [mode,setMode]=useState<GameMode>("pattern");
  const [active,setActive]=useState<Question|null>(null);
  const [selected,setSelected]=useState("");
  const [revealed,setRevealed]=useState(false);
  const [showHint,setShowHint]=useState(false);
  const [stats,setStats]=useState<Stats>(initialStats);
  const [screen,setScreen]=useState<"home"|"game">("home");
  useEffect(()=>{try{const saved=localStorage.getItem("dsa-arena-stats");if(saved)setStats({...initialStats,...JSON.parse(saved)});}catch{}},[]);
  useEffect(()=>{localStorage.setItem("dsa-arena-stats",JSON.stringify(stats));},[stats]);
  const pool=useMemo(()=>questions.filter(q=>q.mode===mode),[mode]);
  const completedCount=stats.completed.filter(id=>questions.some(q=>q.id===id)).length;
  const accuracy=stats.answered?Math.round(stats.correct/stats.answered*100):0;
  function startGame(nextMode:GameMode) {
    const available=questions.filter(q=>q.mode===nextMode); if(!available.length)return;
    setMode(nextMode);setActive(available[Math.floor(Math.random()*available.length)]);
    setSelected("");setRevealed(false);setShowHint(false);setScreen("game");
  }
  function submit() {
    if(!active||!selected||revealed)return;
    const right=selected===active.answer;setRevealed(true);
    setStats(prev=>{const done=prev.completed.includes(active.id);return {
      answered:prev.answered+(done?0:1),correct:prev.correct+(right&&!done?1:0),
      streak:right?prev.streak+1:0,bestStreak:Math.max(prev.bestStreak,right?prev.streak+1:0),
      completed:done?prev.completed:[...prev.completed,active.id]
    };});
  }
  function nextQuestion() {
    if(!active||!pool.length)return;
    const rest=pool.filter(q=>q.id!==active.id);
    setActive(rest.length?rest[Math.floor(Math.random()*rest.length)]:pool[0]);
    setSelected("");setRevealed(false);setShowHint(false);
  }
  function home(){setScreen("home");setActive(null);}
  return <main className="shell">
    <header className="topbar">
      <button className="brand" onClick={home}><span className="brand-mark"><Code2 size={21}/></span>DSA<span className="brand-accent">ARENA</span></button>
      <div className="top-meta"><span className="local-pill"><b/> LOCAL PROGRESS</span><a href="https://github.com/princecoderdev01-rgb/dsa-quiz" target="_blank" rel="noreferrer">GitHub <ArrowRight size={14}/></a></div>
    </header>
    {screen==="home"?<>
      <section className="hero"><div className="eyebrow"><Sparkles size={14}/> YOUR DAILY DSA TRAINING GROUND</div>
        <h1>Read the code.<br/><span>Crack the pattern.</span></h1>
        <p className="hero-copy">Train your interview instincts. No hints from the problem statement — just code, your brain, and the pattern hiding in plain sight.</p>
        <div className="hero-note"><i/> BUILT FOR THINKING, NOT GUESSING</div>
      </section>
      <section className="stats-grid">
        <div className="stat-card"><label>QUESTIONS SOLVED</label><strong>{completedCount}<small> / {questions.length}</small></strong><span>Across all game modes</span></div>
        <div className="stat-card"><label>ACCURACY</label><strong>{accuracy}<small>%</small></strong><span>First attempts count</span></div>
        <div className="stat-card"><label>CURRENT STREAK</label><strong>{stats.streak} <Flame size={20} className="flame"/></strong><span>Correct answers in a row</span></div>
      </section>
      <section className="section-heading"><div><div className="eyebrow">CHOOSE YOUR CHALLENGE</div><h2>Pick a game mode</h2></div><span className="question-count">{questions.length} QUESTIONS LOADED</span></section>
      <section className="mode-grid">{modes.map((item,index)=>{const Icon=item.icon;const count=questions.filter(q=>q.mode===item.id).length;return <button className="mode-card" key={item.id} onClick={()=>startGame(item.id)} disabled={!count}>
        <div className="mode-card-top"><span className="mode-icon"><Icon size={22}/></span><span className="mode-number">0{index+1}</span></div>
        <h3>{item.title}</h3><p>{item.subtitle}</p><div className="mode-card-bottom"><span>{count} {count===1?"QUESTION":"QUESTIONS"}</span><span className="circle-arrow"><ArrowRight size={17}/></span></div>
      </button>;})}</section>
      <footer className="footer"><span>MAKE YOUR THINKING VISIBLE.</span><span>NO DATABASE · NO ACCOUNT · JUST PRACTICE</span></footer>
    </>:active?<section className="game-screen">
      <button className="back-link" onClick={home}><ArrowLeft size={16}/> Back to arena</button>
      <div className="game-heading"><div><div className="eyebrow">{mode.toUpperCase()} MODE · {active.topic.toUpperCase()}</div><h1>{active.title}</h1></div><span className={"difficulty "+active.difficulty.toLowerCase()}>{active.difficulty}</span></div>
      <div className="progress-line"><span style={{width:Math.min(100,completedCount/questions.length*100)+"%"}}/></div>
      <div className="challenge-card"><div className="challenge-label"><Code2 size={15}/> CODE CHALLENGE <span>C++</span></div>
        <p className="prompt">{active.prompt}</p><CodeView code={active.code}/>
        <div className="hint-row"><button onClick={()=>setShowHint(!showHint)}><Lightbulb size={15}/>{showHint?"Hide hint":"Need a hint?"}</button>{showHint&&<p>{active.hint}</p>}</div>
      </div>
      <div className="answer-card"><div className="answer-title"><div><div className="eyebrow">YOUR CALL</div><h2>{mode==="debug"?"What's the bug?":mode==="pattern"?"Identify the pattern":"Name the problem"}</h2></div><span className="answer-step">SELECT ONE</span></div>
        <div className="options-grid">{active.options.map((option,i)=>{const right=revealed&&option===active.answer;const wrong=revealed&&option===selected&&option!==active.answer;return <button key={option} onClick={()=>!revealed&&setSelected(option)} disabled={revealed} className={"option "+(selected===option?"selected ":"")+(right?"correct ":"")+(wrong?"wrong":"")}>
          <span className="option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{right&&<Check size={17}/ >}{wrong&&<X size={17}/>}
        </button>;})}</div>
        {!revealed?<button className="primary-button" disabled={!selected} onClick={submit}>Lock in answer <ArrowRight size={17}/></button>:
          <div className={"feedback "+(selected===active.answer?"feedback-good":"feedback-bad")}><div className="feedback-head">{selected===active.answer?<><Check size={18}/> That's right. Nice read.</>:<><X size={18}/> Not quite. Learn the signal.</>}</div>
            <p>{active.explanation}</p><button className="primary-button" onClick={nextQuestion}>Next question <ArrowRight size={17}/></button></div>}
      </div>
      <div className="game-foot"><span><Trophy size={14}/> BEST STREAK: {stats.bestStreak}</span><span>QUESTION ID: {active.id}</span></div>
    </section>:<div className="empty-state">No questions in this mode yet. Add a question file to get started.</div>}
  </main>;
}