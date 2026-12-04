import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/glitch-cycle/GlitchCycle';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7"] as const;
const component=defineComponent({id:'sc-glitch-cycle--glitch-cycle',parameters:{copy1:field.text({"label":"文案 1 · STORYBOARDING","default":"STORYBOARDING"}),
copy2:field.text({"label":"文案 2 · LOCKING BEAT GRID","default":"LOCKING BEAT GRID"}),
copy3:field.text({"label":"文案 3 · RENDERING FRAMES","default":"RENDERING FRAMES"}),
copy4:field.text({"label":"文案 4 · READY TO SHIP","default":"READY TO SHIP"}),
copy5:field.text({"label":"文案 5 · shotcraft/launch-film","default":"shotcraft/launch-film"}),
copy6:field.text({"label":"文案 6 · STEP","default":"STEP"}),
copy7:field.text({"label":"文案 7 · Crafted with","default":"Crafted with"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-glitch-cycle--glitch-cycle',component,width:1920,height:1080,fps:30,duration:168/30});
