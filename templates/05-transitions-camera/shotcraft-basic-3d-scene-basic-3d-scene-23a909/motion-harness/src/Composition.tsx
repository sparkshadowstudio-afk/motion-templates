import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/basic-3d-scene/Basic3DScene';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-basic-3d-scene--basic-3d-scene',parameters:{copy1:field.text({"label":"文案 1 · Frame.","default":"Frame."}),
copy2:field.text({"label":"文案 2 · Craft.","default":"Craft."}),
copy3:field.text({"label":"文案 3 · Ship.","default":"Ship."}),
copy4:field.text({"label":"文案 4 · Chapter ·","default":"Chapter ·"}),
copy5:field.text({"label":"文案 5 · · Three chapters, one film","default":"· Three chapters, one film"}),
copy6:field.text({"label":"文案 6 · Craft the shot.","default":"Craft the shot."}),
copy7:field.text({"label":"文案 7 · Shot recipes for cinematic","default":"Shot recipes for cinematic product films."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-basic-3d-scene--basic-3d-scene',component,width:1920,height:1080,fps:30,duration:225/30});
