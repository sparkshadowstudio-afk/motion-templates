import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/light-play-moves/SpotlightSweepReveal';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-light-play-moves--spotlight-sweep',parameters:{copy1:field.text({"label":"文案 1 · Craft the","default":"Craft the"}),
copy2:field.text({"label":"文案 2 · shot.","default":"shot."}),
copy3:field.text({"label":"文案 3 · Tonight · World premiere","default":"Tonight · World premiere"}),
copy4:field.text({"label":"文案 4 · Cinematic product videos, ","default":"Cinematic product videos, crafted by your agent."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-light-play-moves--spotlight-sweep',component,width:1920,height:1080,fps:30,duration:170/30});
