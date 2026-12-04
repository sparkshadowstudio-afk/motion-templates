import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/opening/text-as-mask/TextAsMask';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-text-as-mask--text-as-mask',parameters:{copy1:field.text({"label":"文案 1 · Render throughput","default":"Render throughput"}),
copy2:field.text({"label":"文案 2 · Live","default":"Live"}),
copy3:field.text({"label":"文案 3 · Last 24 hours","default":"Last 24 hours"}),
copy4:field.text({"label":"文案 4 · Frames rendered","default":"Frames rendered"}),
copy5:field.text({"label":"文案 5 · M","default":"M"}),
copy6:field.text({"label":"文案 6 · Avg shot render","default":"Avg shot render"}),
copy7:field.text({"label":"文案 7 · s","default":"s"}),
copy8:field.text({"label":"文案 8 · Render queue","default":"Render queue"}),
copy9:field.text({"label":"文案 9 · Frames / sec","default":"Frames / sec"}),
copy10:field.text({"label":"文案 10 · fps · 1s buckets","default":"fps · 1s buckets"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-text-as-mask--text-as-mask',component,width:1920,height:1080,fps:30,duration:165/30});
