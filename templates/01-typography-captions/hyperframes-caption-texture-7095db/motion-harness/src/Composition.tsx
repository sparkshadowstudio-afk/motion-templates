import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import f0 from '../assets/font-0.woff2';
import texture from '../assets/lava.png';
import {Scene} from './Scene';
const face=defineFont({family:"Anton",faces:[{asset:f0,weight:400}]});
const KEYS=["line1", "line2", "line3", "line4"] as const;
const component=defineComponent({id:"caption-texture",parameters:{line1:field.text({"label": "第1组文字（空格分词；原组拍点固定）", "default": "Every great video starts with a single frame."}),line2:field.text({"label": "第2组文字（空格分词；原组拍点固定）", "default": "HyperFrames lets you write HTML and render professional video."}),line3:field.text({"label": "第3组文字（空格分词；原组拍点固定）", "default": "No timeline. No drag and drop."}),line4:field.text({"label": "第4组文字（空格分词；原组拍点固定）", "default": "Just code that becomes cinema."})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const latin=useFont(face);const font=`${latin}, ${cjk}, sans-serif`;return <Scene values={{...p,font,cjk,weight:400,textureUrl:useAsset(texture)}}/>;}});
export default defineComposition({id:"caption-texture-pro",component,fonts:[face],width:1920,height:1080,fps:30,duration:8.0});
