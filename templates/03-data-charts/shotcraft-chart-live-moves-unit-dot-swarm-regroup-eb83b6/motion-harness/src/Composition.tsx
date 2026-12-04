import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/chart-live-moves/UnitDotSwarmRegroupV2';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-chart-live-moves--unit-dot-swarm-regroup',parameters:{copy1:field.text({"label":"文案 1 · · Renders · Q3 2026","default":"· Renders · Q3 2026"}),
copy2:field.text({"label":"文案 2 · Every dot is 40 renders","default":"Every dot is 40 renders"}),
copy3:field.text({"label":"文案 3 · Split by format","default":"Split by format"}),
copy4:field.text({"label":"文案 4 · Stacked by format","default":"Stacked by format"}),
copy5:field.text({"label":"文案 5 · Total renders","default":"Total renders"}),
copy6:field.text({"label":"文案 6 · Each dot ≈ 40 renders","default":"Each dot ≈ 40 renders"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-chart-live-moves--unit-dot-swarm-regroup',component,width:1920,height:1080,fps:30,duration:192/30});
