import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import f0 from '../assets/font-0.woff2';
import f1 from '../assets/font-1.woff2';
import f2 from '../assets/font-2.woff2';
import {Scene} from './Scene';
const face=defineFont({family:"Inter",faces:[{asset:f0,weight:400},{asset:f1,weight:500},{asset:f2,weight:600}]});
const KEYS=["app", "time", "title", "body", "enterDuration"] as const;
const component=defineComponent({id:"macos-notification",parameters:{app:field.text({"label": "应用名称", "default": "HyperFrames"}),time:field.text({"label": "时间提示", "default": "now"}),title:field.text({"label": "通知标题", "default": "Prompt to replace this title"}),body:field.text({"label": "通知正文", "default": "Prompt to change this body text, the app icon, and the app name to match your content."}),enterDuration:field.number({"label": "滑入时长（秒）", "default": 0.5, "min": 0.2, "max": 1.2, "step": 0.1})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const latin=useFont(face);const font=`${latin}, ${cjk}, sans-serif`;return <Scene values={{...p,font,cjk,weight:600}}/>;}});
export default defineComposition({id:"macos-notification-pro",component,fonts:[face],width:1920,height:1080,fps:30,duration:5.0});
