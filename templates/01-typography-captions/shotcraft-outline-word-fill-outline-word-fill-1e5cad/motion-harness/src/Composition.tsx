import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/outline-word-fill/OutlineWordFill';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-outline-word-fill--outline-word-fill',parameters:{copy1:field.text({"label":"文案 1 · BEFORE","default":"BEFORE"}),
copy2:field.text({"label":"文案 2 · 1 week","default":"1 week"}),
copy3:field.text({"label":"文案 3 · AFTER","default":"AFTER"}),
copy4:field.text({"label":"文案 4 · 4 hrs","default":"4 hrs"}),
copy5:field.text({"label":"文案 5 · One prompt to a finished p","default":"One prompt to a finished promo."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-outline-word-fill--outline-word-fill',component,width:1920,height:1080,fps:30,duration:90/30});
