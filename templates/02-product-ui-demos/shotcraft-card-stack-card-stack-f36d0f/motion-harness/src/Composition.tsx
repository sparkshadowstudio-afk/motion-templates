import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/card-stack/CardStack';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-card-stack--card-stack',parameters:{copy1:field.text({"label":"文案 1 · Beat-synced cuts","default":"Beat-synced cuts"}),
copy2:field.text({"label":"文案 2 · Bar chart rise","default":"Bar chart rise"}),
copy3:field.text({"label":"文案 3 · Growth line draw","default":"Growth line draw"}),
copy4:field.text({"label":"文案 4 · Gauge readout","default":"Gauge readout"}),
copy5:field.text({"label":"文案 5 · Launch film","default":"Launch film"}),
copy6:field.text({"label":"文案 6 · Render queue","default":"Render queue"}),
copy7:field.text({"label":"文案 7 · Storyboard grid","default":"Storyboard grid"}),
copy8:field.text({"label":"文案 8 · Shot list","default":"Shot list"}),
copy9:field.text({"label":"文案 9 · Stat count-up","default":"Stat count-up"}),
copy10:field.text({"label":"文案 10 · Start from a shot recipe.","default":"Start from a shot recipe."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-card-stack--card-stack',component,width:1920,height:1080,fps:30,duration:150/30});
