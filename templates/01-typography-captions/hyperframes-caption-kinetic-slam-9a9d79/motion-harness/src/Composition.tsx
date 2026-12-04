import { ControlPanel, ControlGroup, defineComponent, defineComposition, field, useTime, useFont, defineFont } from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import anton from '../assets/anton.woff2';
import { Scene } from './Scene';

const face = defineFont({family:'Anton',faces:[{asset:anton,weight:400}]});
const KEYS = ['line1','line2','line3','line4','accent'] as const;
const component = defineComponent({id:'kinetic-slam', parameters: {
line1:field.text({label:'第1句（空格分词）',default:'Every great video starts with a single frame.'}),
line2:field.text({label:'第2句（空格分词）',default:'HyperFrames lets you write HTML and render professional video.'}),
line3:field.text({label:'第3句（空格分词）',default:'No timeline. No drag and drop.'}),
line4:field.text({label:'第4句（空格分词）',default:'Just code that becomes cinema.'}),
accent:field.color({label:'强调色',default:'#FFD700'}),
},
controls: { main: { label: '模板快捷参数', placement: 'standard', parameters: KEYS,
    component({ instanceId, renderField }) { return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
      {KEYS.map(name => <div key={name}>{renderField({$instance: instanceId}, name)}</div>)}
    </ControlGroup></ControlPanel>; } } },
component(values) { const latin=useFont(face); const cjk=useFont(chinese);
 return <div style={{position:'absolute',inset:0,background:'#000'}}><Scene values={{...values,font:`${latin}, ${cjk}, sans-serif`}}/></div>;
}});
export default defineComposition({id:'kinetic-slam-pro',component,fonts:[face],width:1920,height:1080,fps:30,duration:8});
