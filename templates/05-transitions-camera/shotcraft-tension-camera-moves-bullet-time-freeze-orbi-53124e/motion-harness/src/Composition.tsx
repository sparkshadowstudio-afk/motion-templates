import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/tension-camera-moves/BulletTimeFreezeOrbit';
const KEYS=["copy1","copy2","copy3"] as const;
const component=defineComponent({id:'sc-tension-camera-moves--bullet-time-freeze-orbit',parameters:{copy1:field.text({"label":"文案 1 · Render farm · promo","default":"Render farm · promo"}),
copy2:field.text({"label":"文案 2 · Frames rendered","default":"Frames rendered"}),
copy3:field.text({"label":"文案 3 · k","default":"k"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-tension-camera-moves--bullet-time-freeze-orbit',component,width:1920,height:1080,fps:30,duration:170/30});
