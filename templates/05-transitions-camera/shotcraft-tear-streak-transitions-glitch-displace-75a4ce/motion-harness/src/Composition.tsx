import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/tear-streak-transitions/GlitchDisplace';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-tear-streak-transitions--glitch-displace',parameters:{copy1:field.text({"label":"文案 1 · Releases","default":"Releases"}),
copy2:field.text({"label":"文案 2 · is","default":"is"}),
copy3:field.text({"label":"文案 3 · live.","default":"live."}),
copy4:field.text({"label":"文案 4 · ms","default":"ms"}),
copy5:field.text({"label":"文案 5 · 4.0.0 · SHA 9F3C2E1","default":"4.0.0 · SHA 9F3C2E1"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-tear-streak-transitions--glitch-displace',component,width:1920,height:1080,fps:30,duration:135/30});
