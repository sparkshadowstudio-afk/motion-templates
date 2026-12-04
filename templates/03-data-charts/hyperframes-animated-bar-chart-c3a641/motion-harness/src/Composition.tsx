import { ControlPanel, ControlGroup, defineComponent, defineComposition, field, useTime, useFont, defineFont } from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';

const KEYS=['title','subtitle','badge','value1','value2','value3','value4','value5','value6','value7','growDuration'] as const;
const component=defineComponent({id:'bar-chart',parameters:{
 title:field.text({label:'卡片标题',default:'Animated Bar Chart'}),
 subtitle:field.text({label:'卡片说明',default:'A compact data card with deterministic bar growth and value callouts.'}),
 badge:field.text({label:'右侧标记（独立文案）',default:'+42%'}),
value1:field.number({label:'第1柱高度（%）',default:42,min:0,max:100,step:1}),
value2:field.number({label:'第2柱高度（%）',default:72,min:0,max:100,step:1}),
value3:field.number({label:'第3柱高度（%）',default:56,min:0,max:100,step:1}),
value4:field.number({label:'第4柱高度（%）',default:88,min:0,max:100,step:1}),
value5:field.number({label:'第5柱高度（%）',default:64,min:0,max:100,step:1}),
value6:field.number({label:'第6柱高度（%）',default:95,min:0,max:100,step:1}),
value7:field.number({label:'第7柱高度（%）',default:78,min:0,max:100,step:1}),
 growDuration:field.number({label:'柱形与曲线展开时长（秒）',default:1.2,min:0.5,max:3,step:0.1}),
},
controls: { main: { label: '模板快捷参数', placement: 'standard', parameters: KEYS,
    component({ instanceId, renderField }) { return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
      {KEYS.map(name => <div key={name}>{renderField({$instance: instanceId}, name)}</div>)}
    </ControlGroup></ControlPanel>; } } },
component(p) { const time=useTime(); const cjk=useFont(chinese);
 const q=Math.min(1,Math.max(0,time/p.growDuration)); const grow=1-(1-q)**4;
 const bars=[p.value1,p.value2,p.value3,p.value4,p.value5,p.value6,p.value7];
 return <div style={{position:'absolute',inset:0,background:'#e8edf3',overflow:'hidden'}}>
  <div style={{width:1320,height:742.5,transform:'scale(1.4545454545)',transformOrigin:'0 0',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:`Inter, system-ui, ${cjk}, sans-serif`,fontSize:16,lineHeight:'normal',color:'#111827'}}>
   <div style={{width:760,minHeight:420,boxSizing:'border-box',borderRadius:28,background:'#fff',padding:34,boxShadow:'0 28px 80px rgba(15,23,42,0.16)',display:'grid',gap:22}}>
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'end'}}>
     <div><h3 style={{margin:0,fontSize:34,letterSpacing:'-0.04em'}}>{p.title}</h3><p style={{fontSize:16,margin:'1em 0'}}>{p.subtitle}</p></div>
     <strong style={{fontSize:54,letterSpacing:'-0.06em',whiteSpace:'nowrap'}}>{p.badge}</strong>
    </header>
    <div style={{height:210,display:'grid',gridTemplateColumns:'repeat(7,1fr)',alignItems:'end',gap:14}}>
      {bars.map((value,i)=><span key={i} style={{height:`${value*grow}%`,borderRadius:'14px 14px 5px 5px',background:'rgba(17,24,39,0.72)'}}/>)}</div>
    <svg viewBox="0 0 700 210" style={{width:'100%',height:210,overflow:'visible'}}>
     <path d="M20 172 C120 90, 190 118, 260 74 S430 112, 508 42 S620 82, 680 30" fill="none" stroke="rgba(17,24,39,0.45)" strokeWidth={10} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900*(1-grow)}/>
    </svg>
   </div>
  </div>
 </div>;
}});
export default defineComposition({id:'bar-chart-pro',component,width:1920,height:1080,fps:30,duration:5});
