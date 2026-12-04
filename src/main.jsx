import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {kitchen, bar} from './menu.js';
import './style.css';

function App(){
  const [screen,setScreen]=useState('splash');
  const [active,setActive]=useState(0);
  const [barItem,setBarItem]=useState(null);
  const [flash,setFlash]=useState('');
  const tabs=useRef([]);
  const listRef=useRef(null);
  const current=kitchen[active];
  const go=(next)=>{setFlash('');setScreen(next);};
  const pulse=(name,fn)=>{setFlash(name);setTimeout(()=>setFlash(''),100);fn();};
  const selectCategory=(i)=>{setActive(i); if(listRef.current) listRef.current.scrollTop=0; setTimeout(()=>tabs.current[i]?.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}),30);};
  useEffect(()=>{document.documentElement.style.setProperty('--vh',`${window.innerHeight}px`); const onResize=()=>document.documentElement.style.setProperty('--vh',`${window.innerHeight}px`); window.addEventListener('resize',onResize); return()=>window.removeEventListener('resize',onResize)},[]);
  if(screen==='splash') return <main className="video-screen splash"><video autoPlay muted loop playsInline src="/media/splash.mp4"/><button className="push-button" onClick={()=>go('section')}>PUSH ME</button></main>;
  if(screen==='section') return <main className="video-screen section"><video autoPlay muted loop playsInline src="/media/section.mp4"/><button className="zone bar-zone" aria-label="Open bar" onClick={()=>go('bar')}/><button className="zone kitchen-zone" aria-label="Open kitchen" onClick={()=>go('kitchen')}/></main>;
  if(screen==='kitchen') return <main className="app-shell kitchen-screen">
    <header className="topbar"><button className={`nav-btn ${flash==='back'?'flash':''}`} onClick={()=>pulse('back',()=>go('section'))}>BACK</button><div className="top-title">KITCHEN</div><button className={`nav-btn ${flash==='home'?'flash':''}`} onClick={()=>pulse('home',()=>go('splash'))}>HOME</button></header>
    <section className="hero" key={current.slug}><img src={`/media/kitchen/${current.slug}.jpg`} alt=""/><div className="hero-shade"/><h1>{current.name}</h1></section>
    <nav className="category-tabs" aria-label="Kitchen categories">{kitchen.map((c,i)=><button ref={el=>tabs.current[i]=el} key={c.slug} className={`tab ${i===active?'selected':''}`} onClick={()=>selectCategory(i)}>{c.name}</button>)}</nav>
    <section className="dish-list" ref={listRef} key={current.slug}>{current.dishes.map(([name,price,extra])=><button className="dish-card" key={name} onClick={e=>{const node=e.currentTarget;node.classList.add('clicked');setTimeout(()=>node.classList.remove('clicked'),100)}}><span className="dish-copy"><span className="dish-name">{name}</span>{extra&&<small>{extra}</small>}</span><span className="price">{price} ₼</span></button>)}</section>
  </main>;
  if(screen==='bar') return <main className="bar-fullscreen">{barItem?<div className="bar-detail"><img src={`/media/bar/${barItem[1]}`} alt={barItem[0]}/><button className="bar-back-overlay" aria-label="Back to bar categories" onClick={()=>setBarItem(null)}/><button className="bar-home-overlay" aria-label="Home" onClick={()=>go('splash')}/></div>:<div className="bar-category-image"><img src="/media/bar/barcategories.PNG" alt="Bar categories"/><div className="bar-hotspots">{bar.map((item,i)=><button key={item[0]} aria-label={item[0]} style={{left:i%2===0?'2.2%':'51.2%',top:`${16.1+Math.floor(i/2)*15.25}%`}} onClick={()=>setBarItem(item)}/>)}</div><button className="bar-home-overlay" aria-label="Home" onClick={()=>go('splash')}/><button className="bar-section-back-overlay" aria-label="Back to section" onClick={()=>go('section')}/></div>}</main>;
  return null;
}

createRoot(document.getElementById('root')).render(<App/>);
