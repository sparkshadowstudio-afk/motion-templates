import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/steep-tilt-glide/SteepTiltGlide';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9"] as const;
const component=defineComponent({id:'sc-steep-tilt-glide--steep-tilt-glide',parameters:{copy1:field.text({"label":"文案 1 · Shot recipes","default":"Shot recipes"}),
copy2:field.text({"label":"文案 2 · Home","default":"Home"}),
copy3:field.text({"label":"文案 3 · Inbox","default":"Inbox"}),
copy4:field.text({"label":"文案 4 · W","default":"W"}),
copy5:field.text({"label":"文案 5 · Launch film shots","default":"Launch film shots"}),
copy6:field.text({"label":"文案 6 · List","default":"List"}),
copy7:field.text({"label":"文案 7 · Board","default":"Board"}),
copy8:field.text({"label":"文案 8 · IN PROGRESS","default":"IN PROGRESS"}),
copy9:field.text({"label":"文案 9 · SHOT NAME","default":"SHOT NAME"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-steep-tilt-glide--steep-tilt-glide',component,width:1920,height:1080,fps:30,duration:120/30});
