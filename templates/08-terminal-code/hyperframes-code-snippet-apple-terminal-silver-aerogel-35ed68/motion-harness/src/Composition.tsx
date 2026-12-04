import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {Scene} from './Terminal';
const KEYS=["title", "command", "prompt", "typeDuration", "output1", "output2", "output3", "output4", "output5", "output6", "output7", "output8"] as const;
const component=defineComponent({id:"code-snippet-apple-terminal-silver-aerogel",parameters:{title:field.text({"label": "窗口标题", "default": "bash — 80×24"}),command:field.text({"label": "演示命令（仅显示文字）", "default": "df -h && vm_stat"}),prompt:field.text({"label": "命令提示符", "default": "user@Mac ~ % "}),typeDuration:field.number({"label": "打字时长（秒；输出拍点固定）", "default": 1.5, "min": 0.4, "max": 1.6, "step": 0.1}),output1:field.text({"label": "输出第1行", "default": "Last login: Mon Jun 2 09:14:22 on ttys010"}),output2:field.text({"label": "输出第2行", "default": "Checking system resources..."}),output3:field.text({"label": "输出第3行", "default": "Filesystem Size Used Avail Use%"}),output4:field.text({"label": "输出第4行", "default": "/dev/disk3s1s1 460G 142G 302G 32%"}),output5:field.text({"label": "输出第5行", "default": "/dev/disk3s6 460G 5.0G 302G 2%"}),output6:field.text({"label": "输出第6行", "default": "/dev/disk3s2 460G 11G 302G 4%"}),output7:field.text({"label": "输出第7行", "default": "Memory: 14.2 GB / 16.0 GB used (89%)"}),output8:field.text({"label": "输出第8行", "default": "CPU: 8-core, 12% load average"})},
controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,
 component({instanceId,renderField}){return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
 {KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}
 </ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const font='';return <Scene values={{...p,font,cjk}}/>;}});
export default defineComposition({id:"code-snippet-apple-terminal-silver-aerogel-pro",component,width:1920,height:1080,fps:30,duration:12.0});
