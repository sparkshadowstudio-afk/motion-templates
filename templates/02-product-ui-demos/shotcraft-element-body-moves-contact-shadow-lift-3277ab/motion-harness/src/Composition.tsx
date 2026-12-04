import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/element-body-moves/ContactShadowLift';
const KEYS=["copy1","copy2"] as const;
const component=defineComponent({id:'sc-element-body-moves--contact-shadow-lift',parameters:{copy1:field.text({"label":"文案 1 · SHOT RECIPES · LAUNCH FILM","default":"SHOT RECIPES · LAUNCH FILM"}),
copy2:field.text({"label":"文案 2 · Pick your shot.","default":"Pick your shot."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-element-body-moves--contact-shadow-lift',component,width:1920,height:1080,fps:30,duration:150/30});
