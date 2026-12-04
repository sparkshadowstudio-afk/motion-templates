import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/hashtag-to-pill-materialize/HashtagToPillMaterialize';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8"] as const;
const component=defineComponent({id:'sc-hashtag-to-pill-materialize--hashtag-to-pill-materialize',parameters:{copy1:field.text({"label":"文案 1 · shots","default":"shots"}),
copy2:field.text({"label":"文案 2 · Notes","default":"Notes"}),
copy3:field.text({"label":"文案 3 · Shots","default":"Shots"}),
copy4:field.text({"label":"文案 4 · Edited just now","default":"Edited just now"}),
copy5:field.text({"label":"文案 5 · My favorite shots","default":"My favorite shots"}),
copy6:field.text({"label":"文案 6 · A few camera moves I keep ","default":"A few camera moves I keep stealing from"}),
copy7:field.text({"label":"文案 7 · video-shotcraft: the crash","default":"video-shotcraft: the crash zoom, the orbit,"}),
copy8:field.text({"label":"文案 8 · the whip pan. Welcome. Bri","default":"the whip pan. Welcome. Bring popcorn."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-hashtag-to-pill-materialize--hashtag-to-pill-materialize',component,width:1920,height:1080,fps:30,duration:120/30});
