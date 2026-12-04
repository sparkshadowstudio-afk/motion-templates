import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import f0 from '../assets/font-0.woff2';
import {Scene} from './Scene';
const face=defineFont({family:"Montserrat",faces:[{asset:f0,weight:900}]});
const KEYS=["line1", "line2", "line3", "line4", "line5", "line6", "line7", "line8", "line9", "line10"] as const;
const component=defineComponent({id:"caption-gradient-fill",parameters:{line1:field.text({"label": "第1组文字（空格分词；原组拍点固定）", "default": "Every great video starts"}),line2:field.text({"label": "第2组文字（空格分词；原组拍点固定）", "default": "with a single frame."}),line3:field.text({"label": "第3组文字（空格分词；原组拍点固定）", "default": "HyperFrames"}),line4:field.text({"label": "第4组文字（空格分词；原组拍点固定）", "default": "lets you write HTML"}),line5:field.text({"label": "第5组文字（空格分词；原组拍点固定）", "default": "and render"}),line6:field.text({"label": "第6组文字（空格分词；原组拍点固定）", "default": "professional video."}),line7:field.text({"label": "第7组文字（空格分词；原组拍点固定）", "default": "No timeline."}),line8:field.text({"label": "第8组文字（空格分词；原组拍点固定）", "default": "No drag and drop."}),line9:field.text({"label": "第9组文字（空格分词；原组拍点固定）", "default": "Just code"}),line10:field.text({"label": "第10组文字（空格分词；原组拍点固定）", "default": "that becomes cinema."})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const latin=useFont(face);const font=`${latin}, ${cjk}, sans-serif`;return <Scene values={{...p,font,cjk,weight:900}}/>;}});
export default defineComposition({id:"caption-gradient-fill-pro",component,fonts:[face],width:1920,height:1080,fps:30,duration:8.0});
