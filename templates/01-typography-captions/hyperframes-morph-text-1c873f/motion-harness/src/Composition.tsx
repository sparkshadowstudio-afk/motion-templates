import { ControlPanel, ControlGroup, defineComponent, defineComposition, field, useTime, useFont, defineFont } from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import figtree from '../assets/figtree.woff2';

const face=defineFont({family:'Figtree',faces:[{asset:figtree,weight:900}]});
const KEYS=['line1','line2','line3','line4','line5','morphSpeed','morphPause','color'] as const;
const component=defineComponent({id:'morph-text',parameters:{
 line1:field.text({label:'第1句',default:'Do more with less.'}),
 line2:field.text({label:'第2句',default:"Built for what's next."}),
 line3:field.text({label:'第3句',default:'Fast. Focused. Powerful.'}),
 line4:field.text({label:'第4句',default:'Your work, amplified.'}),
 line5:field.text({label:'第5句',default:'Start free today.'}),
 morphSpeed:field.number({label:'每次融合时长（秒）',default:1,min:0.4,max:1.5,step:0.1}),
 morphPause:field.number({label:'每句停留时长（秒）',default:1.5,min:0.5,max:2.5,step:0.1}),
 color:field.color({label:'文字颜色',default:'#000000'}),
},
controls: { main: { label: '模板快捷参数', placement: 'standard', parameters: KEYS,
    component({ instanceId, renderField }) { return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
      {KEYS.map(name => <div key={name}>{renderField({$instance: instanceId}, name)}</div>)}
    </ControlGroup></ControlPanel>; } } },
component(p) {
 const time=useTime(); const latin=useFont(face); const cjk=useFont(chinese);
 const words=[p.line1,p.line2,p.line3,p.line4,p.line5];
 const step=p.morphSpeed+p.morphPause; const t=time%(words.length*step);
 const index=Math.floor(t/step); const f=Math.min((t-index*step)/p.morphSpeed,1);
 const morph=f>0 && f<1;
 const textStyle={position:'absolute',width:'100%',textAlign:'center',fontFamily:`${latin}, ${cjk}, sans-serif`,fontSize:160,fontWeight:900,lineHeight:1,color:p.color} as const;
 return <div style={{position:'absolute',inset:0,background:'#fff',overflow:'hidden'}}>
 <svg style={{position:'absolute',width:0,height:0}}><defs><filter id="morph-threshold"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -100"/></filter></defs></svg>
 <div style={{position:'absolute',top:'50%',left:0,transform:'translateY(-50%)',width:1920,height:210,filter:'drop-shadow(0 10px 44px rgba(0,0,0,0.5)) drop-shadow(0 3px 10px rgba(0,0,0,0.25))'}}>
 <div style={{width:'100%',height:'100%',filter:morph?'url(#morph-threshold)':'none'}}>
 <span style={{...textStyle,opacity:1-f,filter:morph?`blur(${Math.max(0,Math.min(8/(1-f)-8,100))}px)`:'none'}}>{words[index]}</span>
 <span style={{...textStyle,opacity:f,filter:morph?`blur(${Math.max(0,Math.min(8/f-8,100))}px)`:'none'}}>{words[(index+1)%words.length]}</span>
 </div></div></div>;
}});
export default defineComposition({id:'morph-text-pro',component,fonts:[face],width:1920,height:1080,fps:30,duration:15});
