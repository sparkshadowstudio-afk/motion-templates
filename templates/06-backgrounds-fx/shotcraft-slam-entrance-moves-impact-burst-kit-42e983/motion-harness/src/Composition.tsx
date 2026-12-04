import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/slam-entrance-moves/ImpactBurstKit';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-slam-entrance-moves--impact-burst-kit',parameters:{copy1:field.text({"label":"文案 1 · Cut a teaser","default":"Cut a teaser"}),
copy2:field.text({"label":"文案 2 · Render launch film","default":"Render launch film"}),
copy3:field.text({"label":"文案 3 · Storyboard it","default":"Storyboard it"}),
copy4:field.text({"label":"文案 4 · · formats","default":"· formats"}),
copy5:field.text({"label":"文案 5 · One prompt to a finished p","default":"One prompt to a finished promo."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-slam-entrance-moves--impact-burst-kit',component,width:1920,height:1080,fps:30,duration:140/30});
