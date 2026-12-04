import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/scanline-annotate-focus/ScanlineAnnotateFocus';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-scanline-annotate-focus--scanline-annotate-focus',parameters:{copy1:field.text({"label":"文案 1 · Recipes","default":"Recipes"}),
copy2:field.text({"label":"文案 2 · Gallery","default":"Gallery"}),
copy3:field.text({"label":"文案 3 · Docs","default":"Docs"}),
copy4:field.text({"label":"文案 4 · GitHub","default":"GitHub"}),
copy5:field.text({"label":"文案 5 · Your product,","default":"Your product,"}),
copy6:field.text({"label":"文案 6 · in","default":"in"}),
copy7:field.text({"label":"文案 7 · motion.","default":"motion."}),
copy8:field.text({"label":"文案 8 · Cinematic product videos, ","default":"Cinematic product videos, crafted by your agent. From screenshot to showreel."}),
copy9:field.text({"label":"文案 9 · Render a launch film","default":"Render a launch film"}),
copy10:field.text({"label":"文案 10 · ▶ Tide Vase launch film","default":"▶ Tide Vase launch film"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-scanline-annotate-focus--scanline-annotate-focus',component,width:1920,height:1080,fps:30,duration:150/30});
