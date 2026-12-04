import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/bezier-source-converge-merge/BezierSourceConvergeMerge';
const KEYS=["accent"] as const;
const component=defineComponent({id:'sc-bezier-source-converge-merge--bezier-source-converge-merge',parameters:{accent:field.color({"label":"主画面配色","default":"#17181c"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-bezier-source-converge-merge--bezier-source-converge-merge',component,width:1920,height:1080,fps:30,duration:168/30});
