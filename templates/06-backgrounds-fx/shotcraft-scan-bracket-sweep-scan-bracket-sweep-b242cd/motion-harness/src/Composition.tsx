import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/scan-bracket-sweep/ScanBracketSweep';
const KEYS=["copy1","copy2","copy3"] as const;
const component=defineComponent({id:'sc-scan-bracket-sweep--scan-bracket-sweep',parameters:{copy1:field.text({"label":"文案 1 · Launch Film — Shot List","default":"Launch Film — Shot List"}),
copy2:field.text({"label":"文案 2 · · Storyboard v3 · 1080p · ","default":"· Storyboard v3 · 1080p · 30 fps"}),
copy3:field.text({"label":"文案 3 · 7 SHOTS · 0:28","default":"7 SHOTS · 0:28"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-scan-bracket-sweep--scan-bracket-sweep',component,width:1920,height:1080,fps:30,duration:150/30});
