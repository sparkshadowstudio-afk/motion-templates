import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/rhythm/beat-cut-moves/PaparazziFlash';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-beat-cut-moves--paparazzi-flash',parameters:{copy1:field.text({"label":"文案 1 · Best in Motion · 2026","default":"Best in Motion · 2026"}),
copy2:field.text({"label":"文案 2 · Shot of the Year","default":"Shot of the Year"}),
copy3:field.text({"label":"文案 3 · Take","default":"Take"}),
copy4:field.text({"label":"文案 4 · first","default":"first"}),
copy5:field.text({"label":"文案 5 · prompt,","default":"prompt,"}),
copy6:field.text({"label":"文案 6 · final cut.","default":"final cut."}),
copy7:field.text({"label":"文案 7 · RAW · 45MP","default":"RAW · 45MP"}),
copy8:field.text({"label":"文案 8 · F2.8","default":"F2.8"}),
copy9:field.text({"label":"文案 9 · ISO 1600","default":"ISO 1600"}),
copy10:field.text({"label":"文案 10 · ✓ SAVED","default":"✓ SAVED"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-beat-cut-moves--paparazzi-flash',component,width:1920,height:1080,fps:30,duration:140/30});
