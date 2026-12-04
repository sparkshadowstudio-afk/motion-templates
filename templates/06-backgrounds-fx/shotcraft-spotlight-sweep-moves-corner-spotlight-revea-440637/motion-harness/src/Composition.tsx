import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/spotlight-sweep-moves/CornerSpotlightReveal';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-spotlight-sweep-moves--corner-spotlight-reveal',parameters:{copy1:field.text({"label":"文案 1 · Shots","default":"Shots"}),
copy2:field.text({"label":"文案 2 · All","default":"All"}),
copy3:field.text({"label":"文案 3 · Camera","default":"Camera"}),
copy4:field.text({"label":"文案 4 · Effects","default":"Effects"}),
copy5:field.text({"label":"文案 5 · Data","default":"Data"}),
copy6:field.text({"label":"文案 6 · Outro","default":"Outro"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-spotlight-sweep-moves--corner-spotlight-reveal',component,width:1920,height:1080,fps:30,duration:130/30});
