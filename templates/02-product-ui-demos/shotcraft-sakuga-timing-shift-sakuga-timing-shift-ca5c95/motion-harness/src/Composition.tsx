import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/rhythm/sakuga-timing-shift/SakugaTimingShift';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8"] as const;
const component=defineComponent({id:'sc-sakuga-timing-shift--sakuga-timing-shift',parameters:{copy1:field.text({"label":"文案 1 · render 2048","default":"render 2048"}),
copy2:field.text({"label":"文案 2 · fps","default":"fps"}),
copy3:field.text({"label":"文案 3 · every frame, crafted","default":"every frame, crafted"}),
copy4:field.text({"label":"文案 4 · 12 FLD","default":"12 FLD"}),
copy5:field.text({"label":"文案 5 · ON","default":"ON"}),
copy6:field.text({"label":"文案 6 · SC 012 · CUT 04","default":"SC 012 · CUT 04"}),
copy7:field.text({"label":"文案 7 · Exposure sheet","default":"Exposure sheet"}),
copy8:field.text({"label":"文案 8 · 1 sec · 30 frames","default":"1 sec · 30 frames"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-sakuga-timing-shift--sakuga-timing-shift',component,width:1920,height:1080,fps:30,duration:150/30});
