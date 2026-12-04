import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/overhead-camera-moves/TiltReveal';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-overhead-camera-moves--tilt-reveal',parameters:{copy1:field.text({"label":"文案 1 · Overview","default":"Overview"}),
copy2:field.text({"label":"文案 2 · Shots","default":"Shots"}),
copy3:field.text({"label":"文案 3 · Renders","default":"Renders"}),
copy4:field.text({"label":"文案 4 · Gallery","default":"Gallery"}),
copy5:field.text({"label":"文案 5 · Last 12 months","default":"Last 12 months"}),
copy6:field.text({"label":"文案 6 · Render studio · Q3 Overvie","default":"Render studio · Q3 Overview"}),
copy7:field.text({"label":"文案 7 · Renders are up","default":"Renders are up"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-overhead-camera-moves--tilt-reveal',component,width:1920,height:1080,fps:30,duration:120/30});
