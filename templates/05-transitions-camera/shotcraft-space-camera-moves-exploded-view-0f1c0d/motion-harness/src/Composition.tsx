import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/space-camera-moves/ExplodedView';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-space-camera-moves--exploded-view',parameters:{copy1:field.text({"label":"文案 1 · Add a shot or search recip","default":"Add a shot or search recipes…"}),
copy2:field.text({"label":"文案 2 · ⌘K","default":"⌘K"}),
copy3:field.text({"label":"文案 3 · Render volume","default":"Render volume"}),
copy4:field.text({"label":"文案 4 · Last 14 days","default":"Last 14 days"}),
copy5:field.text({"label":"文案 5 · Assistant","default":"Assistant"}),
copy6:field.text({"label":"文案 6 · Hero shot lands 6f late. S","default":"Hero shot lands 6f late. Snap the cut to the kick?"}),
copy7:field.text({"label":"文案 7 · “Moved the crash zoom to f","default":"“Moved the crash zoom to f240, right on the beat, and…”"}),
copy8:field.text({"label":"文案 8 · Approve","default":"Approve"}),
copy9:field.text({"label":"文案 9 · Edit","default":"Edit"}),
copy10:field.text({"label":"文案 10 · Built in layers.","default":"Built in layers."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-space-camera-moves--exploded-view',component,width:1920,height:1080,fps:30,duration:170/30});
