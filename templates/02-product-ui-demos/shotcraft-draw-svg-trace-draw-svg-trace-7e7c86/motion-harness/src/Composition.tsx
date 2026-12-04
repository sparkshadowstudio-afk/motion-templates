import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/draw-svg-trace/DrawSvgTrace';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6"] as const;
const component=defineComponent({id:'sc-draw-svg-trace--draw-svg-trace',parameters:{copy1:field.text({"label":"文案 1 · LAUNCH FILM · RENDER","default":"LAUNCH FILM · RENDER"}),
copy2:field.text({"label":"文案 2 · v3 · 1080p30","default":"v3 · 1080p30"}),
copy3:field.text({"label":"文案 3 · Cuts on the beat","default":"Cuts on the beat"}),
copy4:field.text({"label":"文案 4 · Every cut snaps to the dow","default":"Every cut snaps to the downbeat. Rendered by video-shotcraft."}),
copy5:field.text({"label":"文案 5 · ENERGY · PER SHOT","default":"ENERGY · PER SHOT"}),
copy6:field.text({"label":"文案 6 · agent · rendered 2m ago","default":"agent · rendered 2m ago"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-draw-svg-trace--draw-svg-trace',component,width:1920,height:1080,fps:30,duration:132/30});
