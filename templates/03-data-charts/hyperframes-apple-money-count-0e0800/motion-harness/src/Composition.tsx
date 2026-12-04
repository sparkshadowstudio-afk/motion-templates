import { ControlPanel, ControlGroup, defineComponent, defineComposition, field, useTime, useFont, defineFont } from '@motionharness/sdk';
import { defineAudioComponent, Instance } from '@motionharness/sdk';
import { Scene } from './Scene';
import sound from '../assets/original-sfx.wav';

const OriginalSound = defineAudioComponent({id:'money-original-sfx', asset:sound});
const KEYS = ['target', 'symbol', 'countDuration'] as const;
const component = defineComponent({id:'money-count', parameters: {
  target: field.number({label:'目标金额', default:10000, min:1, max:999999, step:1}),
  symbol: field.select({label:'货币符号', default:'$', options:[{label:'美元 $', value:'$'}, {label:'人民币 ¥',value:'¥'}, {label:'欧元 €',value:'€'}]}),
  countDuration: field.number({label:'数额增长时长（秒；庆祝拍点固定）', default:3.16, min:1.5, max:3.16, step:0.05}),
  soundtrack: field.component({label:'原稿音效', component:OriginalSound, initialProps:{volumeDb:-0.72424}, timing:{start:0,duration:5}, editableTiming:false}),
},
controls: { main: { label: '模板快捷参数', placement: 'standard', parameters: KEYS,
    component({ instanceId, renderField }) { return <ControlPanel><ControlGroup label="内容与节奏" defaultOpen>
      {KEYS.map(name => <div key={name}>{renderField({$instance: instanceId}, name)}</div>)}
    </ControlGroup></ControlPanel>; } } },
component({soundtrack, ...values}) { return <><Scene values={values}/><Instance value={soundtrack}/></>; }
});
export default defineComposition({id:'money-count-pro',component,width:1920,height:1080,fps:30,duration:5});
