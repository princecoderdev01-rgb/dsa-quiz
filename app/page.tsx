"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Brain, Bug, Check, Code2, Flame, Lightbulb, RotateCcw, ScanSearch, Sparkles, Trophy, X, BookOpen, SlidersHorizontal } from "lucide-react";
import { questions, type GameMode, type Question } from "@/data/questions";

type Stats = { answered:number; correct:number; streak:number; bestStreak:number; completed:string[]; incorrect:string[] };
const initialStats:Stats = {answered:0,correct:0,streak:0,bestStreak:0,completed:[],incorrect:[]};
const modes = [
  {id:"pattern" as GameMode,title:"Spot the pattern",subtitle:"Recognize the technique",icon:Brain,detail:"Name the DSA pattern from code alone."},
  {id:"problem" as GameMode,title:"Name that problem",subtitle:"Identify the coding question",icon:ScanSearch,detail:"Recognize the exact problem or its accepted name."},
  {id:"debug" as GameMode,title:"Debug the snippet",subtitle:"Find and fix the mistake",icon:Bug,detail:"Read the broken code and submit a corrected version."}
];
const normalize = (value:string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g,"");
const normalizeCode = (value:string) => value.toLowerCase().replace(/\s+/g,"");
function CodeView({code}:{code:string}) {
  return <pre className="code-view"><div className="code-top"><i/><i/><i/><small>solution.cpp</small></div><code>{code}</code></pre>;
}
export default function Home() {
  const [mode,setMode]=useState<GameMode>("pattern");
  const [active,setActive]=useState<Question|null>(null);
  const [response,setResponse]=useState("");
  const [revealed,setRevealed]=useState(false);
  const [showHint,setShowHint]=useState(false);
  const [stats,setStats]=useState<Stats>(initialStats);
  const [screen,setScreen]=useState<"home"|"game"|"review">("home");
  const [difficulty,setDifficulty]=useState("All");
  const [topic,setTopic]=useState("All");
  const [company,setCompany]=useState("All");
  const [reviewOnly,setReviewOnly]=useState(false);
  const [sessionIds,setSessionIds]=useState<string[]>([]);

  useEffect(()=>{try{const saved=localStorage.getItem("dsa-arena-stats");if(saved){const parsed=JSON.parse(saved);setStats({...initialStats,...parsed,incorrect:parsed.incorrect||[]});}}catch{/* Ignore invalid browser storage. */}},[]);
  useEffect(()=>{localStorage.setItem("dsa-arena-stats",JSON.stringify(stats));},[stats]);

  const topics=["All",...Array.from(new Set(questions.map(q=>q.topic))).sort()];
  const companies=["All",...Array.from(new Set(questions.flatMap(q=>q.company?[q.company]:[]))).sort()];
  const available=useMemo(()=>questions.filter(q=>q.mode===mode&&(difficulty==="All"||q.difficulty===difficulty)&&(topic==="All"||q.topic===topic)&&(company==="All"||q.company===company)&&(!reviewOnly||stats.incorrect.includes(q.id))),[mode,difficulty,topic,company,reviewOnly,stats.incorrect]);
  const completedCount=stats.completed.filter(id=>questions.some(q=>q.id===id)).length;
  const accuracy=stats.answered?Math.round(stats.correct/stats.answered*100):0;
  const remainingMistakes=stats.incorrect.filter(id=>questions.some(q=>q.id===id)).length;

  function startGame(nextMode:GameMode,review=false) {
    setMode(nextMode);setReviewOnly(review);
    const candidates=questions.filter(q=>q.mode===nextMode&&(difficulty==="All"||q.difficulty===difficulty)&&(topic==="All"||q.topic===topic)&&(company==="All"||q.company===company)&&(!review||stats.incorrect.includes(q.id)));
    if(!candidates.length)return;
    const fresh=candidates.filter(q=>!sessionIds.includes(q.id));
    const chosen=fresh.length?fresh[Math.floor(Math.random()*fresh.length)]:candidates[Math.floor(Math.random()*candidates.length)];
    setActive(chosen);setSessionIds(prev=>fresh.length?[...prev,chosen.id]:[chosen.id]);
    setResponse("");setRevealed(false);setShowHint(false);setScreen("game");
  }
  function isCorrect(q:Question,value:string) {
    if(q.mode==="debug")return [q.expectedFix,...(q.acceptedFixes||[])].filter((fix):fix is string=>Boolean(fix)).some(fix=>normalizeCode(value)===normalizeCode(fix));
    return [q.answer,...(q.acceptedAnswers||[])].some(answer=>normalize(value)===normalize(answer));
  }
  function submit() {
    const question=active;
    if(!question||!response.trim()||revealed)return;
    const right=isCorrect(question,response);setRevealed(true);
    setStats(prev=>{
      const first=!prev.completed.includes(question.id);
      const incorrect=right?prev.incorrect.filter(id=>id!==question.id):(prev.incorrect.includes(question.id)?prev.incorrect:[...prev.incorrect,question.id]);
      return {answered:prev.answered+(first?1:0),correct:prev.correct+(right&&first?1:0),streak:right?prev.streak+1:0,bestStreak:Math.max(prev.bestStreak,right?prev.streak+1:0),completed:first?[...prev.completed,question.id]:prev.completed,incorrect};
    });
  }
  function nextQuestion() {
    const candidates=available.filter(q=>q.id!==active?.id);
    const fresh=candidates.filter(q=>!sessionIds.includes(q.id));
    const pool=fresh.length?fresh:candidates;
    if(!pool.length){setScreen("home");setActive(null);return;}
    const next=pool[Math.floor(Math.random()*pool.length)];
    setActive(next);setSessionIds(prev=>[...prev,next.id]);setResponse("");setRevealed(false);setShowHint(false);
  }
  function home(){setScreen("home");setActive(null);setReviewOnly(false);}
  function startReview(){const first=questions.find(q=>stats.incorrect.includes(q.id));if(first)startGame(first.mode,true);else setScreen("review");}
  const right=active?isCorrect(active,response):false;

  return <main className="shell">
    <header className="topbar">
      <button className="brand" onClick={home}><span className="brand-mark"><Code2 size={21}/></span>DSA<span className="brand-accent">ARENA</span></button>
      <div className="top-meta"><span className="local-pill"><b/> LOCAL PROGRESS</span><a href="https://github.com/princecoderdev01-rgb/dsa-quiz" target="_blank" rel="noreferrer">GitHub <ArrowRight size={14}/></a></div>
    </header>
    {screen==="home"?<>
      <section className="hero"><div className="eyebrow"><Sparkles size={14}/> YOUR DAILY DSA TRAINING GROUND</div>
        <h1>Read the code.<br/><span>Crack the pattern.</span></h1>
        <p className="hero-copy">No problem title. No obvious clues. Read the snippet, trust your reasoning, and build the instinct to recognize DSA patterns in interviews.</p>
        <div className="hero-note"><i/> BUILT FOR THINKING, NOT GUESSING</div>
      </section>
      <section className="stats-grid">
        <div className="stat-card"><label>QUESTIONS ATTEMPTED</label><strong>{completedCount}<small> / {questions.length}</small></strong><span>Across all game modes</span></div>
        <div className="stat-card"><label>FIRST-TRY ACCURACY</label><strong>{accuracy}<small>%</small></strong><span>{stats.correct} correct first attempts</span></div>
        <div className="stat-card"><label>BEST STREAK</label><strong>{stats.bestStreak} <Flame size={20} className="flame"/></strong><span>{stats.streak} current streak</span></div>
      </section>
      <section className="section-heading"><div><div className="eyebrow">CHOOSE YOUR CHALLENGE</div><h2>Pick a game mode</h2></div><span className="question-count">{questions.length} QUESTIONS LOADED</span></section>
      <section className="mode-grid">{modes.map((item,index)=>{const Icon=item.icon;const count=questions.filter(q=>q.mode===item.id&&(difficulty==="All"||q.difficulty===difficulty)&&(topic==="All"||q.topic===topic)&&(company==="All"||q.company===company)).length;return <button className="mode-card" key={item.id} onClick={()=>startGame(item.id)} disabled={!count}>
        <div className="mode-card-top"><span className="mode-icon"><Icon size={22}/></span><span className="mode-number">0{index+1}</span></div>
        <h3>{item.title}</h3><p>{item.detail}</p><div className="mode-card-bottom"><span>{count} {count===1?"QUESTION":"QUESTIONS"}</span><span className="circle-arrow"><ArrowRight size={17}/></span></div>
      </button>;})}</section>
      <section className="filter-panel"><div className="filter-title"><SlidersHorizontal size={16}/> FILTER YOUR PRACTICE</div>
        <label>Difficulty<select value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
        <label>Topic<select value={topic} onChange={e=>setTopic(e.target.value)}>{topics.map(t=><option key={t}>{t}</option>)}</select></label>
        <label>Company<select value={company} onChange={e=>setCompany(e.target.value)}>{companies.map(c=><option key={c}>{c}</option>)}</select></label>
        <button className="review-button" onClick={startReview} disabled={!remainingMistakes}><RotateCcw size={15}/> Review mistakes <span>{remainingMistakes}</span></button>
      </section>
      <footer className="footer"><span>MAKE YOUR THINKING VISIBLE.</span><span>NO DATABASE · NO ACCOUNT · JUST PRACTICE</span></footer>
    </>:screen==="review"?<section className="game-screen">
      <button className="back-link" onClick={home}><ArrowLeft size={16}/> Back to arena</button>
      <div className="review-empty"><BookOpen size={30}/><h2>No mistakes to review</h2><p>Incorrectly answered questions will appear here. Keep practicing.</p><button className="primary-button" onClick={home}>Back to arena <ArrowRight size={16}/></button></div>
    </section>:active?<section className="game-screen">
      <button className="back-link" onClick={home}><ArrowLeft size={16}/> Back to arena</button>
      <div className="game-heading"><div><div className="eyebrow">{active.company?active.company.toUpperCase()+" · ":""}{mode.toUpperCase()} MODE{reviewOnly?" · REVIEW":""}</div><h1>{mode==="debug"?"Find and fix the bug":"What is this code doing?"}</h1></div><span className={"difficulty "+active.difficulty.toLowerCase()}>{active.difficulty}</span></div>
      <div className="session-meta"><span>{available.length} QUESTIONS IN THIS FILTER</span><span>{completedCount} / {questions.length} COMPLETED</span></div>
      <div className="progress-line"><span style={{width:Math.min(100,completedCount/questions.length*100)+"%"}}/></div>
      <div className="challenge-card"><div className="challenge-label"><Code2 size={15}/> CODE CHALLENGE <span>C++</span></div>
        <p className="prompt">{active.prompt}</p><CodeView code={active.code}/>
        <div className="hint-row"><button onClick={()=>setShowHint(!showHint)}><Lightbulb size={15}/>{showHint?"Hide hint":"Need a hint?"}</button>{showHint&&<p>{active.hint}</p>}</div>
      </div>
      <div className="answer-card"><div className="answer-title"><div><div className="eyebrow">YOUR CALL</div><h2>{mode==="debug"?"Rewrite the corrected code":mode==="pattern"?"Which DSA pattern is this?":"Which coding problem is this?"}</h2></div><span className="answer-step">TYPE YOUR ANSWER</span></div>
        {mode==="debug"?<label className="response-label">Your corrected C++ code<textarea className="code-editor" spellCheck={false} value={response} onChange={e=>setResponse(e.target.value)} disabled={revealed} placeholder={`int findLargest(vector<int>& nums) {\n    // fix the bug here\n}`}/></label>:<label className="response-label">Your answer<input className="answer-input" value={response} onChange={e=>setResponse(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")submit();}} disabled={revealed} placeholder={mode==="pattern"?"e.g. Sliding Window":"e.g. Subarray Sum Equals K"}/></label>}
        {!revealed?<button className="primary-button" disabled={!response.trim()} onClick={submit}>Submit answer <ArrowRight size={17}/></button>:
          <div className={"feedback "+(right?"feedback-good":"feedback-bad")}><div className="feedback-head">{right?<><Check size={18}/> Correct. Good recognition.</>:<><X size={18}/> Not quite. Study the signal.</>}</div>
            {active.mode!=="debug"&&<p className="correct-answer"><strong>Answer:</strong> {active.answer}</p>}
            {active.mode==="debug"&&<><p className="correct-answer"><strong>One valid fix:</strong></p><CodeView code={active.expectedFix||""}/></>}
            <p className="challenge-reveal-title">{active.title}</p><p>{active.explanation}</p>{active.sourceUrl&&<a className="source-link" href={active.sourceUrl} target="_blank" rel="noreferrer">View company question list on Astra <ArrowRight size={13}/></a>}<div className="feedback-actions"><button className="primary-button" onClick={nextQuestion}>Next question <ArrowRight size={17}/></button><button className="secondary-button" onClick={()=>{setResponse("");setRevealed(false);}}>Try again</button></div>
          </div>}
      </div>
      <div className="game-foot"><span><Trophy size={14}/> BEST STREAK: {stats.bestStreak}</span><span>QUESTION ID: {active.id}</span></div>
    </section>:<div className="empty-state">No questions match these filters. Change difficulty or topic on the home screen.</div>}
  </main>;
}
