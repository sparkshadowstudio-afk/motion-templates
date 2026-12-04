import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/light-play-moves/SheenSweepRetry';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-light-play-moves--sheen-sweep',parameters:{copy1:field.text({"label":"文案 1 · Director","default":"Director"}),
copy2:field.text({"label":"文案 2 · A. MORENO","default":"A. MORENO"}),
copy3:field.text({"label":"文案 3 · Studio","default":"Studio"}),
copy4:field.text({"label":"文案 4 · Shot recipe cards for your","default":"Shot recipe cards for your agent."}),
copy5:field.text({"label":"文案 5 · From screenshot to showree","default":"From screenshot to showreel."}),
copy6:field.text({"label":"文案 6 · Make your first film","default":"Make your first film"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-light-play-moves--sheen-sweep',component,width:1920,height:1080,fps:30,duration:150/30});
