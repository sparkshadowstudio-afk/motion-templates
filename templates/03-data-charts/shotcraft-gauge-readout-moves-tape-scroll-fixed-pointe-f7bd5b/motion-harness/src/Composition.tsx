import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/gauge-readout-moves/TapeScrollFixedPointer';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-gauge-readout-moves--tape-scroll-fixed-pointer',parameters:{copy1:field.text({"label":"文案 1 · Old limit","default":"Old limit"}),
copy2:field.text({"label":"文案 2 · New limit","default":"New limit"}),
copy3:field.text({"label":"文案 3 · k","default":"k"}),
copy4:field.text({"label":"文案 4 · · frames / hour","default":"· frames / hour"}),
copy5:field.text({"label":"文案 5 · Throughput","default":"Throughput"}),
copy6:field.text({"label":"文案 6 · tripled.","default":"tripled."}),
copy7:field.text({"label":"文案 7 · 140k → 420k","default":"140k → 420k"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-gauge-readout-moves--tape-scroll-fixed-pointer',component,width:1920,height:1080,fps:30,duration:150/30});
