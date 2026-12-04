import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/list-reveal/ListReveal';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-list-reveal--list-reveal',parameters:{copy1:field.text({"label":"文案 1 · Home","default":"Home"}),
copy2:field.text({"label":"文案 2 · Shots","default":"Shots"}),
copy3:field.text({"label":"文案 3 · Renders","default":"Renders"}),
copy4:field.text({"label":"文案 4 · Reviews","default":"Reviews"}),
copy5:field.text({"label":"文案 5 · Settings","default":"Settings"}),
copy6:field.text({"label":"文案 6 · Sign out","default":"Sign out"}),
copy7:field.text({"label":"文案 7 · video-shotcraft · workbenc","default":"video-shotcraft · workbench"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-list-reveal--list-reveal',component,width:1920,height:1080,fps:30,duration:120/30});
