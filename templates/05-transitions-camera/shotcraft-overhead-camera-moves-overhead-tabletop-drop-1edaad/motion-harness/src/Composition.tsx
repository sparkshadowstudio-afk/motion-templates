import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/overhead-camera-moves/OverheadTabletopDrop';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-overhead-camera-moves--overhead-tabletop-drop',parameters:{copy1:field.text({"label":"文案 1 · View on GitHub","default":"View on GitHub"}),
copy2:field.text({"label":"文案 2 · Launch film","default":"Launch film"}),
copy3:field.text({"label":"文案 3 · 0:42 · 30 fps","default":"0:42 · 30 fps"}),
copy4:field.text({"label":"文案 4 · Hero shot","default":"Hero shot"}),
copy5:field.text({"label":"文案 5 · 120f","default":"120f"}),
copy6:field.text({"label":"文案 6 · For Claude Code &amp; Code","default":"For Claude Code &amp; Codex"}),
copy7:field.text({"label":"文案 7 · Frame motion.","default":"Frame motion."}),
copy8:field.text({"label":"文案 8 · Craft the shot.","default":"Craft the shot."}),
copy9:field.text({"label":"文案 9 · Cinematic product videos, ","default":"Cinematic product videos, crafted by your agent. From screenshot to showreel."}),
copy10:field.text({"label":"文案 10 · Get the skill","default":"Get the skill"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-overhead-camera-moves--overhead-tabletop-drop',component,width:1920,height:1080,fps:30,duration:140/30});
