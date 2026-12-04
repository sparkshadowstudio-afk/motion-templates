import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/blur-slide/BlurSlide';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-blur-slide--blur-slide',parameters:{copy1:field.text({"label":"文案 1 · feel","default":"feel"}),
copy2:field.text({"label":"文案 2 · cinematic.","default":"cinematic."}),
copy3:field.text({"label":"文案 3 · N° 07 — OCTOBER 2026","default":"N° 07 — OCTOBER 2026"}),
copy4:field.text({"label":"文案 4 · PAGE 07","default":"PAGE 07"}),
copy5:field.text({"label":"文案 5 · RELEASE NOTES","default":"RELEASE NOTES"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-blur-slide--blur-slide',component,width:1920,height:1080,fps:30,duration:120/30});
