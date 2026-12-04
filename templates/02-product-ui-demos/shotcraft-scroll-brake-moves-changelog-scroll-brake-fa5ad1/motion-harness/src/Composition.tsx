import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/scroll-brake-moves/ChangelogScrollBrake';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-scroll-brake-moves--changelog-scroll-brake',parameters:{copy1:field.text({"label":"文案 1 · Crash zoom shot card","default":"Crash zoom shot card"}),
copy2:field.text({"label":"文案 2 · Faster Remotion renders","default":"Faster Remotion renders"}),
copy3:field.text({"label":"文案 3 · Fix: audio drift on long r","default":"Fix: audio drift on long renders"}),
copy4:field.text({"label":"文案 4 · Beat grid from any BGM","default":"Beat grid from any BGM"}),
copy5:field.text({"label":"文案 5 · Dolly zoom shot card","default":"Dolly zoom shot card"}),
copy6:field.text({"label":"文案 6 · Real page captures","default":"Real page captures"}),
copy7:field.text({"label":"文案 7 · Fix: caption timing at 60 ","default":"Fix: caption timing at 60 fps"}),
copy8:field.text({"label":"文案 8 · Gallery style filters","default":"Gallery style filters"}),
copy9:field.text({"label":"文案 9 · Whip pans","default":"Whip pans"}),
copy10:field.text({"label":"文案 10 · Ink Press template","default":"Ink Press template"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-scroll-brake-moves--changelog-scroll-brake',component,width:1920,height:1080,fps:30,duration:150/30});
