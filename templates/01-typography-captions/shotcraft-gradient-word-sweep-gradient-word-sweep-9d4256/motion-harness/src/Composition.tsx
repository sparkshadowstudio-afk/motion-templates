import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/gradient-word-sweep/GradientWordSweep';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9"] as const;
const component=defineComponent({id:'sc-gradient-word-sweep--gradient-word-sweep',parameters:{copy1:field.text({"label":"文案 1 · Supercharged","default":"Supercharged"}),
copy2:field.text({"label":"文案 2 · Supercharged","default":"Supercharged"}),
copy3:field.text({"label":"文案 3 · Supercharged","default":"Supercharged"}),
copy4:field.text({"label":"文案 4 · Supercharged","default":"Supercharged"}),
copy5:field.text({"label":"文案 5 · Supercharged","default":"Supercharged"}),
copy6:field.text({"label":"文案 6 · Supercharged","default":"Supercharged"}),
copy7:field.text({"label":"文案 7 · Supercharged","default":"Supercharged"}),
copy8:field.text({"label":"文案 8 · product films","default":"product films"}),
copy9:field.text({"label":"文案 9 · made with","default":"made with"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-gradient-word-sweep--gradient-word-sweep',component,width:1920,height:1080,fps:30,duration:105/30});
