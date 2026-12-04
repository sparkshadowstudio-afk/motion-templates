import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/line-carry-transition/LineCarryTransition';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-line-carry-transition--line-carry-transition',parameters:{copy1:field.text({"label":"文案 1 · FRAME","default":"FRAME"}),
copy2:field.text({"label":"文案 2 · MOTION","default":"MOTION"}),
copy3:field.text({"label":"文案 3 · CRAFT THE SHOT.","default":"CRAFT THE SHOT."}),
copy4:field.text({"label":"文案 4 · launch-film.mp4","default":"launch-film.mp4"}),
copy5:field.text({"label":"文案 5 · 1920×1080 · 30 fps · h264","default":"1920×1080 · 30 fps · h264"}),
copy6:field.text({"label":"文案 6 · / 48 MB","default":"/ 48 MB"}),
copy7:field.text({"label":"文案 7 · Render","default":"Render"}),
copy8:field.text({"label":"文案 8 · Premiere","default":"Premiere"}),
copy9:field.text({"label":"文案 9 · Crafted with","default":"Crafted with"}),
copy10:field.text({"label":"文案 10 · · 30 fps","default":"· 30 fps"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-line-carry-transition--line-carry-transition',component,width:1920,height:1080,fps:30,duration:190/30});
