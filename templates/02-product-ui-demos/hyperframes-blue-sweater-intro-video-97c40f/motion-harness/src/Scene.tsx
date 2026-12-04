import React,{useRef,useLayoutEffect} from 'react';
import {useFrame} from '@motionharness/sdk';
import {gsap} from 'gsap';
import {markup,css} from './markup';
import {createTimeline,applyContent} from './animation.js';
export function Scene({values:p}:{values:Record<string,any>}){
 const root=useRef<HTMLDivElement>(null), animation=useRef<{context:gsap.Context;timeline:gsap.core.Timeline}|null>(null),last=useRef(-1);
 const key=JSON.stringify(p);
 useLayoutEffect(()=>()=>{animation.current?.context.revert();animation.current=null;last.current=-1;},[key]);
 const material=(s:string)=>Object.entries(p.assetUrls).reduce((t,[a,b])=>t.split(a).join(String(b)),s);
 useFrame(async({time,signal})=>{signal.throwIfAborted();if(!root.current)return;
  if(!animation.current || time<last.current){
   animation.current?.context.revert();root.current.innerHTML=material(markup);
   const style=document.createElement('style');style.textContent=Object.entries(p.fonts).reduce((s,[a,b])=>s.split(a).join(String(b)),material(css));root.current.prepend(style);
   await Promise.all(Array.from(root.current.querySelectorAll('img')).map(img=>img.decode()));
   await document.fonts.ready;signal.throwIfAborted();
   applyContent(root.current,p);let tl!:gsap.core.Timeline;
   const context=gsap.context(()=>{tl=createTimeline(root.current,p);},root.current);
   if(!tl)throw Error('Original source did not supply a GSAP timeline');animation.current={context,timeline:tl};
   await Promise.all(Array.from(root.current.querySelectorAll('img')).map(img=>img.decode()));signal.throwIfAborted();
  }
  animation.current.timeline.time(time,false);last.current=time;
 },[key],root);
 return <div ref={root} className="template-scene" style={{position:'absolute',inset:0,overflow:'hidden','--cjk-font':p.cjk} as React.CSSProperties}/>;
}
