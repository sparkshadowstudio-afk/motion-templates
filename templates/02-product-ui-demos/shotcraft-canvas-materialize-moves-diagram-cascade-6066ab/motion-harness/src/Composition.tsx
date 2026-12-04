import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/canvas-materialize-moves/DiagramCascadeBuild';
const KEYS=["copy1"] as const;
const component=defineComponent({id:'sc-canvas-materialize-moves--diagram-cascade',parameters:{copy1:field.text({"label":"文案 1 · 7 tables · 6 links","default":"7 tables · 6 links"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-canvas-materialize-moves--diagram-cascade',component,width:1920,height:1080,fps:30,duration:180/30});
