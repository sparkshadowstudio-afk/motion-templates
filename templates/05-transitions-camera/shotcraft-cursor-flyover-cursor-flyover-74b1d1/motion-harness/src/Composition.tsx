import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/cursor-flyover/CursorFlyover';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8"] as const;
const component=defineComponent({id:'sc-cursor-flyover--cursor-flyover',parameters:{copy1:field.text({"label":"文案 1 · Frames rendered","default":"Frames rendered"}),
copy2:field.text({"label":"文案 2 · Shot previews","default":"Shot previews"}),
copy3:field.text({"label":"文案 3 · 48.2k","default":"48.2k"}),
copy4:field.text({"label":"文案 4 · Sep 22","default":"Sep 22"}),
copy5:field.text({"label":"文案 5 · Release · v4.2","default":"Release · v4.2"}),
copy6:field.text({"label":"文案 6 · Rolling out ·","default":"Rolling out ·"}),
copy7:field.text({"label":"文案 7 · Top shots","default":"Top shots"}),
copy8:field.text({"label":"文案 8 · Search shots ⌘K","default":"Search shots ⌘K"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-cursor-flyover--cursor-flyover',component,width:1920,height:1080,fps:30,duration:240/30});
