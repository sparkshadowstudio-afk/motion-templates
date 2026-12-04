import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/type-assembly-moves/TextOnPath';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-type-assembly-moves--text-on-path',parameters:{copy1:field.text({"label":"文案 1 · $48.6M","default":"$48.6M"}),
copy2:field.text({"label":"文案 2 · ARR","default":"ARR"}),
copy3:field.text({"label":"文案 3 · FY2026 · Annual report","default":"FY2026 · Annual report"}),
copy4:field.text({"label":"文案 4 · Every quarter beat the las","default":"Every quarter beat the last one."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-type-assembly-moves--text-on-path',component,width:1920,height:1080,fps:30,duration:160/30});
