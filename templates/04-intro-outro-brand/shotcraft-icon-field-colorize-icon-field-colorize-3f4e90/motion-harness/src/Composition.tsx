import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/opening/icon-field-colorize/IconFieldColorize';
const KEYS=["copy1","copy2"] as const;
const component=defineComponent({id:'sc-icon-field-colorize--icon-field-colorize',parameters:{copy1:field.text({"label":"文案 1 · Every shot,","default":"Every shot,"}),
copy2:field.text({"label":"文案 2 · one place.","default":"one place."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-icon-field-colorize--icon-field-colorize',component,width:1920,height:1080,fps:30,duration:170/30});
