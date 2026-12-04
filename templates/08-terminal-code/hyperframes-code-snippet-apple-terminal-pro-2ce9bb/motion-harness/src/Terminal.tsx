import {useRef,memo} from 'react';
import {useFrame} from '@motionharness/sdk';
import {markup,css} from './markup';
const Markup=memo(()=> <div dangerouslySetInnerHTML={{__html:markup}}/>);
const timing={"step": 0.1, "promptAt": 4.2, "blink": [4.4, 4.8, 5.2, 5.6, 6.0, 6.4], "clear": 2.5, "man": false};
export function Scene({values:p}:{values:Record<string,any>}) {
 const root=useRef<HTMLDivElement>(null);
 useFrame(({time:t})=>{
  if(!root.current)return;
  const q=(s:string)=>root.current!.querySelector<HTMLElement>(s)!;
  q('.window-title').textContent=p.title;q('.prompt').textContent=p.prompt;
  const chars=Array.from(p.command as string);
  q('.typed-command').textContent=t<.5||t>=timing.clear?'':chars.slice(0,Math.floor((t-.5)/p.typeDuration*chars.length)+1).join('');
  root.current.querySelectorAll<HTMLElement>('.output-line').forEach((el,i)=>{
   el.textContent=p['output'+(i+1)];
   el.style.opacity=String(t>=(timing.man?2.5+i*timing.step:i===0?2.3:2.8+i*timing.step)?1:0);
  });
  let opacity=t<2.2?1:0;
  if(t>=timing.promptAt){opacity=1;timing.blink.forEach((bt,i)=>{if(t>=bt)opacity=i%2===0?0:1;});}
  q('.cursor-block').style.opacity=String(opacity);
 },[JSON.stringify(p)],root);
 return <div ref={root} className="template-scene" style={{position:'absolute',inset:0,'--cjk-font':p.cjk} as React.CSSProperties}><style>{css}</style><Markup/></div>;
}
