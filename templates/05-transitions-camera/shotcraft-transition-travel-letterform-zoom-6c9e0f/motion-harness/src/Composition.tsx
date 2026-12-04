import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/transition-travel/LetterformZoom';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-transition-travel--letterform-zoom',parameters:{copy1:field.text({"label":"文案 1 · Render","default":"Render"}),
copy2:field.text({"label":"文案 2 · Launch film · Final cut","default":"Launch film · Final cut"}),
copy3:field.text({"label":"文案 3 · Every shot.","default":"Every shot."}),
copy4:field.text({"label":"文案 4 · One prompt.","default":"One prompt."}),
copy5:field.text({"label":"文案 5 · Storyboard, animate, sound","default":"Storyboard, animate, sound-design and deliver — cut to the beat."}),
copy6:field.text({"label":"文案 6 · launch-film.mp4","default":"launch-film.mp4"}),
copy7:field.text({"label":"文案 7 · Done","default":"Done"}),
copy8:field.text({"label":"文案 8 · shots rendered","default":"shots rendered"}),
copy9:field.text({"label":"文案 9 · Chapter 02","default":"Chapter 02"}),
copy10:field.text({"label":"文案 10 · Your product, in motion.","default":"Your product, in motion."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-transition-travel--letterform-zoom',component,width:1920,height:1080,fps:30,duration:150/30});
