import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/countdown-arc-scatter/CountdownArcScatter';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-countdown-arc-scatter--countdown-arc-scatter',parameters:{copy1:field.text({"label":"文案 1 · min","default":"min"}),
copy2:field.text({"label":"文案 2 · to","default":"to"}),
copy3:field.text({"label":"文案 3 · install","default":"install"}),
copy4:field.text({"label":"文案 4 · SETUP TIME","default":"SETUP TIME"}),
copy5:field.text({"label":"文案 5 · npx skills add Vincentwei1","default":"npx skills add Vincentwei1021/video-shotcraft"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-countdown-arc-scatter--countdown-arc-scatter',component,width:1920,height:1080,fps:30,duration:100/30});
