import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/slam-entrance-moves/ScoreSlam';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-slam-entrance-moves--score-slam',parameters:{copy1:field.text({"label":"文案 1 · FULL TIME · 90+4′","default":"FULL TIME · 90+4′"}),
copy2:field.text({"label":"文案 2 · Keyframes","default":"Keyframes"}),
copy3:field.text({"label":"文案 3 · MOTION CUP FINAL · BUILT O","default":"MOTION CUP FINAL · BUILT ON REMOTION"}),
copy4:field.text({"label":"文案 4 · Shotcraft lifts the","default":"Shotcraft lifts the"}),
copy5:field.text({"label":"文案 5 ·  Cup.","default":" Cup."}),
copy6:field.text({"label":"文案 6 · Camera moves I would have ","default":"Camera moves I would have keyframed for a week."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-slam-entrance-moves--score-slam',component,width:1920,height:1080,fps:30,duration:135/30});
