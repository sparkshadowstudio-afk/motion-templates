import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/aurora-bloom-bg-flip/AuroraBloomBgFlip';
const KEYS=["copy1"] as const;
const component=defineComponent({id:'sc-aurora-bloom-bg-flip--aurora-bloom-bg-flip',parameters:{copy1:field.text({"label":"文案 1 · Meet","default":"Meet"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-aurora-bloom-bg-flip--aurora-bloom-bg-flip',component,width:1920,height:1080,fps:30,duration:156/30});
