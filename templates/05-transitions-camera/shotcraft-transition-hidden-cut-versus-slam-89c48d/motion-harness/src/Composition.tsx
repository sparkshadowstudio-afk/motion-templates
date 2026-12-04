import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/transition-hidden-cut/VersusSlam';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-transition-hidden-cut--versus-slam',parameters:{copy1:field.text({"label":"文案 1 · Storyboards, keyframes and","default":"Storyboards, keyframes and three rounds of render notes."}),
copy2:field.text({"label":"文案 2 · Your agent shoots, cuts an","default":"Your agent shoots, cuts and scores it to the beat."}),
copy3:field.text({"label":"文案 3 · Product launch film","default":"Product launch film"}),
copy4:field.text({"label":"文案 4 · What does a promo take?","default":"What does a promo take?"}),
copy5:field.text({"label":"文案 5 · VS","default":"VS"}),
copy6:field.text({"label":"文案 6 · Direct the film. Let the a","default":"Direct the film. Let the agent shoot it."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-transition-hidden-cut--versus-slam',component,width:1920,height:1080,fps:30,duration:105/30});
