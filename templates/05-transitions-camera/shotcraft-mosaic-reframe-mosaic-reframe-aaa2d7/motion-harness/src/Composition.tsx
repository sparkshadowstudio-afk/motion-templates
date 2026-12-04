import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/mosaic-reframe/MosaicReframe';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-mosaic-reframe--mosaic-reframe',parameters:{copy1:field.text({"label":"文案 1 · Storyboard","default":"Storyboard"}),
copy2:field.text({"label":"文案 2 · Every shot,","default":"Every shot,"}),
copy3:field.text({"label":"文案 3 · in sequence.","default":"in sequence."}),
copy4:field.text({"label":"文案 4 · Featured shot","default":"Featured shot"}),
copy5:field.text({"label":"文案 5 · Golden Hour","default":"Golden Hour"}),
copy6:field.text({"label":"文案 6 · Shot 01 · Crash zoom · 4.5","default":"Shot 01 · Crash zoom · 4.5 s"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-mosaic-reframe--mosaic-reframe',component,width:1920,height:1080,fps:30,duration:214/30});
