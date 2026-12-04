import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/pill-slot-cycle/PillSlotCycle';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8"] as const;
const component=defineComponent({id:'sc-pill-slot-cycle--pill-slot-cycle',parameters:{copy1:field.text({"label":"文案 1 · Storyboard it","default":"Storyboard it"}),
copy2:field.text({"label":"文案 2 · Capture the page","default":"Capture the page"}),
copy3:field.text({"label":"文案 3 · Move the camera","default":"Move the camera"}),
copy4:field.text({"label":"文案 4 · Cut on the beat","default":"Cut on the beat"}),
copy5:field.text({"label":"文案 5 · Design the sound","default":"Design the sound"}),
copy6:field.text({"label":"文案 6 · Render the film","default":"Render the film"}),
copy7:field.text({"label":"文案 7 · do it all.","default":"do it all."}),
copy8:field.text({"label":"文案 8 · do it all.","default":"do it all."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-pill-slot-cycle--pill-slot-cycle',component,width:1920,height:1080,fps:30,duration:200/30});
