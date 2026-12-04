import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/riso-print-hits/RisoMisregistrationHit';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-riso-print-hits--misregistration-hit',parameters:{copy1:field.text({"label":"文案 1 · CRA","default":"CRA"}),
copy2:field.text({"label":"文案 2 · F","default":"F"}),
copy3:field.text({"label":"文案 3 · T IT","default":"T IT"}),
copy4:field.text({"label":"文案 4 · LOUD.","default":"LOUD."}),
copy5:field.text({"label":"文案 5 · ON REGISTER ✶ SHOTCRAFT ✶","default":"ON REGISTER ✶ SHOTCRAFT ✶"}),
copy6:field.text({"label":"文案 6 · VIDEO-SHOTCRAFT — Nº 07","default":"VIDEO-SHOTCRAFT — Nº 07"}),
copy7:field.text({"label":"文案 7 · TWO-COLOUR RISO · 1 OF 300","default":"TWO-COLOUR RISO · 1 OF 300"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-riso-print-hits--misregistration-hit',component,width:1920,height:1080,fps:30,duration:120/30});
