import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/impact-feedback/HitCounter';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-impact-feedback--hit-counter',parameters:{copy1:field.text({"label":"文案 1 · Pick a move, not a blank c","default":"Pick a move, not a blank canvas."}),
copy2:field.text({"label":"文案 2 · Every cut lands on the mus","default":"Every cut lands on the music."}),
copy3:field.text({"label":"文案 3 · Real pages, filmed in dept","default":"Real pages, filmed in depth."}),
copy4:field.text({"label":"文案 4 · What’s new","default":"What’s new"}),
copy5:field.text({"label":"文案 5 · Combo","default":"Combo"}),
copy6:field.text({"label":"文案 6 · Up to a week back on every","default":"Up to a week back on every promo."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-impact-feedback--hit-counter',component,width:1920,height:1080,fps:30,duration:176/30});
