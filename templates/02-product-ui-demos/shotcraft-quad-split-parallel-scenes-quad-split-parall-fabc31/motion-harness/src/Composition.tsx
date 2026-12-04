import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/rhythm/quad-split-parallel-scenes/QuadSplitParallelScenes';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-quad-split-parallel-scenes--quad-split-parallel-scenes',parameters:{copy1:field.text({"label":"文案 1 · Launch film.","default":"Launch film."}),
copy2:field.text({"label":"文案 2 · Web","default":"Web"}),
copy3:field.text({"label":"文案 3 · bundle 1.8s","default":"bundle 1.8s"}),
copy4:field.text({"label":"文案 4 · frames 900/900","default":"frames 900/900"}),
copy5:field.text({"label":"文案 5 · promo.mp4","default":"promo.mp4"}),
copy6:field.text({"label":"文案 6 · ready","default":"ready"}),
copy7:field.text({"label":"文案 7 · Render","default":"Render"}),
copy8:field.text({"label":"文案 8 · Prompt.","default":"Prompt."}),
copy9:field.text({"label":"文案 9 · Render.","default":"Render."}),
copy10:field.text({"label":"文案 10 · Ship.","default":"Ship."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-quad-split-parallel-scenes--quad-split-parallel-scenes',component,width:1920,height:1080,fps:30,duration:90/30});
