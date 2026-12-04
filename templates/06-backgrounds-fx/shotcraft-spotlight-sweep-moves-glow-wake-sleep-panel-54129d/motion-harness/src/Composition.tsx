import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/spotlight-sweep-moves/GlowWakeSleepPanel';
const KEYS=["accent"] as const;
const component=defineComponent({id:'sc-spotlight-sweep-moves--glow-wake-sleep-panel',parameters:{accent:field.color({"label":"主画面配色","default":"#3a3a3a"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-spotlight-sweep-moves--glow-wake-sleep-panel',component,width:1920,height:1080,fps:30,duration:140/30});
