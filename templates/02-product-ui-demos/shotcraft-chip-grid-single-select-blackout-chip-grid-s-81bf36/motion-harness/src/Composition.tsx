import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-chip-grid-single-select-blackout--chip-grid-single-select-blackout',parameters:{copy1:field.text({"label":"文案 1 · · Billing cycle","default":"· Billing cycle"}),
copy2:field.text({"label":"文案 2 · How would you like to pay?","default":"How would you like to pay?"}),
copy3:field.text({"label":"文案 3 · /mo","default":"/mo"}),
copy4:field.text({"label":"文案 4 · Save 18% · billed $413.28 ","default":"Save 18% · billed $413.28 yearly"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-chip-grid-single-select-blackout--chip-grid-single-select-blackout',component,width:1920,height:1080,fps:30,duration:165/30});
