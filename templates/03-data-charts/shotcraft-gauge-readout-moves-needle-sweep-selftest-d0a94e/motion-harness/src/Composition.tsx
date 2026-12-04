import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/gauge-readout-moves/NeedleSweepSelftest';
const KEYS=["copy1","copy2"] as const;
const component=defineComponent({id:'sc-gauge-readout-moves--needle-sweep-selftest',parameters:{copy1:field.text({"label":"文案 1 · Render node health","default":"Render node health"}),
copy2:field.text({"label":"文案 2 · · render-node-02 · 3 senso","default":"· render-node-02 · 3 sensors"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-gauge-readout-moves--needle-sweep-selftest',component,width:1920,height:1080,fps:30,duration:140/30});
