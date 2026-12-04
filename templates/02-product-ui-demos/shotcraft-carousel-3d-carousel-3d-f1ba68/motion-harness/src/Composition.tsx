import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/carousel-3d/Carousel3D';
const KEYS=["copy1","copy2"] as const;
const component=defineComponent({id:'sc-carousel-3d--carousel-3d',parameters:{copy1:field.text({"label":"文案 1 · 1080P · 30 FPS","default":"1080P · 30 FPS"}),
copy2:field.text({"label":"文案 2 · FPS","default":"FPS"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-carousel-3d--carousel-3d',component,width:1920,height:1080,fps:30,duration:168/30});
