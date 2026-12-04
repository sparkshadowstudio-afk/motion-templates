import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/slam-entrance-moves/KanadaPerspectiveSnap';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-slam-entrance-moves--kanada-perspective-snap',parameters:{copy1:field.text({"label":"文案 1 · FRAME MOTION","default":"FRAME MOTION"}),
copy2:field.text({"label":"文案 2 · CRAFT THE SHOT","default":"CRAFT THE SHOT"}),
copy3:field.text({"label":"文案 3 · FRAME MOTION","default":"FRAME MOTION"}),
copy4:field.text({"label":"文案 4 · PREMIERE","default":"PREMIERE"}),
copy5:field.text({"label":"文案 5 · Launch","default":"Launch"}),
copy6:field.text({"label":"文案 6 · Film","default":"Film"}),
copy7:field.text({"label":"文案 7 · Your product, in motion.","default":"Your product, in motion."}),
copy8:field.text({"label":"文案 8 · 60 SEC · 16:9 · 1080P","default":"60 SEC · 16:9 · 1080P"}),
copy9:field.text({"label":"文案 9 · Watch now","default":"Watch now"}),
copy10:field.text({"label":"文案 10 · Premieres Friday","default":"Premieres Friday"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-slam-entrance-moves--kanada-perspective-snap',component,width:1920,height:1080,fps:30,duration:120/30});
