import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/card-flock-tumble/CardFlockTumble';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-card-flock-tumble--card-flock-tumble',parameters:{copy1:field.text({"label":"文案 1 · SHOT","default":"SHOT"}),
copy2:field.text({"label":"文案 2 · STATUS","default":"STATUS"}),
copy3:field.text({"label":"文案 3 · Rendered this week","default":"Rendered this week"}),
copy4:field.text({"label":"文案 4 · 4 ahead of plan","default":"4 ahead of plan"}),
copy5:field.text({"label":"文案 5 · Renders","default":"Renders"}),
copy6:field.text({"label":"文案 6 · Jamie Lee","default":"Jamie Lee"}),
copy7:field.text({"label":"文案 7 · + New","default":"+ New"}),
copy8:field.text({"label":"文案 8 · Inbox","default":"Inbox"}),
copy9:field.text({"label":"文案 9 · Shots","default":"Shots"}),
copy10:field.text({"label":"文案 10 · Home","default":"Home"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-card-flock-tumble--card-flock-tumble',component,width:1920,height:1080,fps:30,duration:135/30});
