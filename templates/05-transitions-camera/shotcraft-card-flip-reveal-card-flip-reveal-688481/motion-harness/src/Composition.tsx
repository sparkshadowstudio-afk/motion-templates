import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/card-flip-reveal/CardFlipReveal';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-card-flip-reveal--card-flip-reveal',parameters:{copy1:field.text({"label":"文案 1 · One line in, a whole film ","default":"One line in, a whole film out."}),
copy2:field.text({"label":"文案 2 · faster first cut","default":"faster first cut"}),
copy3:field.text({"label":"文案 3 · Camera moves, pre-tuned.","default":"Camera moves, pre-tuned."}),
copy4:field.text({"label":"文案 4 · time spent keyframing","default":"time spent keyframing"}),
copy5:field.text({"label":"文案 5 · Every shot, one search awa","default":"Every shot, one search away."}),
copy6:field.text({"label":"文案 6 · to find the right move","default":"to find the right move"}),
copy7:field.text({"label":"文案 7 · Make a 30s launch film,","default":"Make a 30s launch film,"}),
copy8:field.text({"label":"文案 8 · open on a crash zoom","default":"open on a crash zoom"}),
copy9:field.text({"label":"文案 9 · and","default":"and"}),
copy10:field.text({"label":"文案 10 · end on the logo sting.","default":"end on the logo sting."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-card-flip-reveal--card-flip-reveal',component,width:1920,height:1080,fps:30,duration:150/30});
