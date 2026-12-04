import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/theme-switch-moves/ThemeSweepToggle';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-theme-switch-moves--theme-sweep-toggle',parameters:{copy1:field.text({"label":"文案 1 · Today","default":"Today"}),
copy2:field.text({"label":"文案 2 · September 14 – 18","default":"September 14 – 18"}),
copy3:field.text({"label":"文案 3 · WEEK 38","default":"WEEK 38"}),
copy4:field.text({"label":"文案 4 · Launch film · ships Friday","default":"Launch film · ships Friday"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-theme-switch-moves--theme-sweep-toggle',component,width:1920,height:1080,fps:30,duration:140/30});
