import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/rhythm/panel-grid-moves/ComicPanelSplit';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-panel-grid-moves--comic-panel-split',parameters:{copy1:field.text({"label":"文案 1 · Three angles, cut on the b","default":"Three angles, cut on the beat."}),
copy2:field.text({"label":"文案 2 · Frame motion.","default":"Frame motion."}),
copy3:field.text({"label":"文案 3 · 0.3 m → ∞","default":"0.3 m → ∞"}),
copy4:field.text({"label":"文案 4 · f/1.2","default":"f/1.2"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-panel-grid-moves--comic-panel-split',component,width:1920,height:1080,fps:30,duration:156/30});
