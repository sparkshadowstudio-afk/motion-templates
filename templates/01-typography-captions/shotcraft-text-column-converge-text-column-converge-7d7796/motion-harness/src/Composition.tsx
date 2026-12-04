import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/text-column-converge/TextColumnConverge';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-text-column-converge--text-column-converge',parameters:{copy1:field.text({"label":"文案 1 · SHOT RECIPE CARDS","default":"SHOT RECIPE CARDS"}),
copy2:field.text({"label":"文案 2 · PAGE CAPTURES","default":"PAGE CAPTURES"}),
copy3:field.text({"label":"文案 3 · 2.5D CAMERA MOVES","default":"2.5D CAMERA MOVES"}),
copy4:field.text({"label":"文案 4 · BEAT-SYNCED CUTS","default":"BEAT-SYNCED CUTS"}),
copy5:field.text({"label":"文案 5 · FILM-GRADE SFX","default":"FILM-GRADE SFX"}),
copy6:field.text({"label":"文案 6 · MOTION WORKBENCH","default":"MOTION WORKBENCH"}),
copy7:field.text({"label":"文案 7 · REMOTION RENDER","default":"REMOTION RENDER"}),
copy8:field.text({"label":"文案 8 · JIANYING EXPORT","default":"JIANYING EXPORT"}),
copy9:field.text({"label":"文案 9 · NEW","default":"NEW"}),
copy10:field.text({"label":"文案 10 · CRAFT THE SHOT.","default":"CRAFT THE SHOT."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-text-column-converge--text-column-converge',component,width:1920,height:1080,fps:30,duration:180/30});
