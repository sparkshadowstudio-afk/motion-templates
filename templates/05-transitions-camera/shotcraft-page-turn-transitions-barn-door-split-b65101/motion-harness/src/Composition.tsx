import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/page-turn-transitions/BarnDoorSplit';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9"] as const;
const component=defineComponent({id:'sc-page-turn-transitions--barn-door-split',parameters:{copy1:field.text({"label":"文案 1 · Median render","default":"Median render"}),
copy2:field.text({"label":"文案 2 · Manual keyframes","default":"Manual keyframes"}),
copy3:field.text({"label":"文案 3 · Preview fps","default":"Preview fps"}),
copy4:field.text({"label":"文案 4 · Current release","default":"Current release"}),
copy5:field.text({"label":"文案 5 · Shotcraft 3","default":"Shotcraft 3"}),
copy6:field.text({"label":"文案 6 · Shot recipes for product f","default":"Shot recipes for product films."}),
copy7:field.text({"label":"文案 7 · Introducing","default":"Introducing"}),
copy8:field.text({"label":"文案 8 · Shotcraft","default":"Shotcraft"}),
copy9:field.text({"label":"文案 9 · One prompt to a finished p","default":"One prompt to a finished promo."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-page-turn-transitions--barn-door-split',component,width:1920,height:1080,fps:30,duration:150/30});
