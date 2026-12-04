import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/chart-live-moves/AxisRescaleShockV2';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-chart-live-moves--axis-rescale-shock',parameters:{copy1:field.text({"label":"文案 1 · Renders","default":"Renders"}),
copy2:field.text({"label":"文案 2 · · FY2026","default":"· FY2026"}),
copy3:field.text({"label":"文案 3 · Monthly renders","default":"Monthly renders"}),
copy4:field.text({"label":"文案 4 · FY total","default":"FY total"}),
copy5:field.text({"label":"文案 5 · k","default":"k"}),
copy6:field.text({"label":"文案 6 · 340k","default":"340k"}),
copy7:field.text({"label":"文案 7 · ▲ 372% vs Nov","default":"▲ 372% vs Nov"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-chart-live-moves--axis-rescale-shock',component,width:1920,height:1080,fps:30,duration:168/30});
