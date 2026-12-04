import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/neon-frame-orbit-drop/NeonFrameForerunOrbit';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-neon-frame-orbit-drop--neon-frame-orbit-drop',parameters:{copy1:field.text({"label":"文案 1 · SPACES","default":"SPACES"}),
copy2:field.text({"label":"文案 2 · Good morning, Dana","default":"Good morning, Dana"}),
copy3:field.text({"label":"文案 3 · Tuesday, Oct 14","default":"Tuesday, Oct 14"}),
copy4:field.text({"label":"文案 4 · Search shots, recipes and ","default":"Search shots, recipes and renders…"}),
copy5:field.text({"label":"文案 5 · ⌘K","default":"⌘K"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-neon-frame-orbit-drop--neon-frame-orbit-drop',component,width:1920,height:1080,fps:30,duration:140/30});
