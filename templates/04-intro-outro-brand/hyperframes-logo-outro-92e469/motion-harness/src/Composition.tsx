import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import f0 from '../assets/font-0.woff2';
import f1 from '../assets/font-1.woff2';
import f2 from '../assets/font-2.woff2';
import f3 from '../assets/font-3.woff2';
import {Scene} from './Scene';
const face=defineFont({family:"Inter",faces:[{asset:f0,weight:400},{asset:f1,weight:500},{asset:f2,weight:600},{asset:f3,weight:700}]});
const KEYS=["tagline", "url", "revealDuration"] as const;
const component=defineComponent({id:"logo-outro",parameters:{tagline:field.text({"label": "品牌标语", "default": "Nothing great is made alone."}),url:field.text({"label": "网址 / 副标题", "default": "figma.com"}),revealDuration:field.number({"label": "标语渐显时长（秒）", "default": 1, "min": 0.3, "max": 1.4, "step": 0.1})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const latin=useFont(face);const font=`${latin}, ${cjk}, sans-serif`;return <Scene values={{...p,font,cjk,weight:700}}/>;}});
export default defineComposition({id:"logo-outro-pro",component,fonts:[face],width:1920,height:1080,fps:30,duration:6.0});
