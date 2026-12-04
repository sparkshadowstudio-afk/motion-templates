import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/wipe-transitions/BlindsSlice';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-wipe-transitions--blinds-slice',parameters:{copy1:field.text({"label":"文案 1 · Shot Recipe Journal","default":"Shot Recipe Journal"}),
copy2:field.text({"label":"文案 2 · Nº 07 — 2026","default":"Nº 07 — 2026"}),
copy3:field.text({"label":"文案 3 · Frame","default":"Frame"}),
copy4:field.text({"label":"文案 4 · Craft","default":"Craft"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-wipe-transitions--blinds-slice',component,width:1920,height:1080,fps:30,duration:132/30});
