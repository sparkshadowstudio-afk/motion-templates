import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/bottom-push-stack-wipe/BottomPushStackWipe';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-bottom-push-stack-wipe--bottom-push-stack-wipe',parameters:{copy1:field.text({"label":"文案 1 · One prompt.\nOne film.","default":"One prompt.\nOne film."}),
copy2:field.text({"label":"文案 2 · Cut on\nthe beat.","default":"Cut on\nthe beat."}),
copy3:field.text({"label":"文案 3 · Delivery,\nautomated.","default":"Delivery,\nautomated."}),
copy4:field.text({"label":"文案 4 · Cut a 30s launch film for ","default":"Cut a 30s launch film for our app."}),
copy5:field.text({"label":"文案 5 · Storyboard ready: 12 shots","default":"Storyboard ready: 12 shots, on beat."}),
copy6:field.text({"label":"文案 6 · # launch-film","default":"# launch-film"}),
copy7:field.text({"label":"文案 7 · 3 members","default":"3 members"}),
copy8:field.text({"label":"文案 8 · Ines","default":"Ines"}),
copy9:field.text({"label":"文案 9 · Render it ↗","default":"Render it ↗"}),
copy10:field.text({"label":"文案 10 · Beat sync · 128 BPM","default":"Beat sync · 128 BPM"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-bottom-push-stack-wipe--bottom-push-stack-wipe',component,width:1920,height:1080,fps:30,duration:170/30});
