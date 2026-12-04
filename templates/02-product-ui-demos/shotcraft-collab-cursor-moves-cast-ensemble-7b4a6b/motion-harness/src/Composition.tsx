import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/collab-cursor-moves/CursorCastEnsemble';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-collab-cursor-moves--cast-ensemble',parameters:{copy1:field.text({"label":"文案 1 · Open on a crash zoom","default":"Open on a crash zoom"}),
copy2:field.text({"label":"文案 2 · Logo sting outro","default":"Logo sting outro"}),
copy3:field.text({"label":"文案 3 · Beat map at 120 BPM","default":"Beat map at 120 BPM"}),
copy4:field.text({"label":"文案 4 · Real page captures","default":"Real page captures"}),
copy5:field.text({"label":"文案 5 · Renders: 214","default":"Renders: 214"}),
copy6:field.text({"label":"文案 6 · SFX pass","default":"SFX pass"}),
copy7:field.text({"label":"文案 7 · Project brief","default":"Project brief"}),
copy8:field.text({"label":"文案 8 · Due Thu, Oct 16","default":"Due Thu, Oct 16"}),
copy9:field.text({"label":"文案 9 · 3 owners · 12 shots","default":"3 owners · 12 shots"}),
copy10:field.text({"label":"文案 10 · Launch Film Kickoff","default":"Launch Film Kickoff"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-collab-cursor-moves--cast-ensemble',component,width:1920,height:1080,fps:30,duration:156/30});
