import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/outro/ui-strip-away-outro/UiStripAwayOutro';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-ui-strip-away-outro--ui-strip-away-outro',parameters:{copy1:field.text({"label":"文案 1 · LAYERS","default":"LAYERS"}),
copy2:field.text({"label":"文案 2 · Frame","default":"Frame"}),
copy3:field.text({"label":"文案 3 · X","default":"X"}),
copy4:field.text({"label":"文案 4 · Y","default":"Y"}),
copy5:field.text({"label":"文案 5 · W","default":"W"}),
copy6:field.text({"label":"文案 6 · H","default":"H"}),
copy7:field.text({"label":"文案 7 · Layout","default":"Layout"}),
copy8:field.text({"label":"文案 8 · Gap","default":"Gap"}),
copy9:field.text({"label":"文案 9 · Pad","default":"Pad"}),
copy10:field.text({"label":"文案 10 · Fill","default":"Fill"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-ui-strip-away-outro--ui-strip-away-outro',component,width:1920,height:1080,fps:30,duration:144/30});
