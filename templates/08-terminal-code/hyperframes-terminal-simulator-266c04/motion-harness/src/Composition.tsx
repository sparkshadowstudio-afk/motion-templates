import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {Scene} from './Scene';
const KEYS=["title", "files", "command", "lineDuration"] as const;
const component=defineComponent({id:"terminal-simulator",parameters:{title:field.text({"label": "窗口标题", "default": "Terminal Simulator"}),files:field.text({"label": "文件列表（每行一个）", "default": "index.html\nstyle.css\ntimeline.js"}),command:field.text({"label": "底部命令文字", "default": "$ hyperframes render --skill=terminal-simulator"}),lineDuration:field.number({"label": "代码线展开时长（秒）", "default": 0.24, "min": 0.1, "max": 0.5, "step": 0.02})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const font='';return <Scene values={{...p,font,cjk}}/>;}});
export default defineComposition({id:"terminal-simulator-pro",component,width:1920,height:1080,fps:30,duration:5.0});
