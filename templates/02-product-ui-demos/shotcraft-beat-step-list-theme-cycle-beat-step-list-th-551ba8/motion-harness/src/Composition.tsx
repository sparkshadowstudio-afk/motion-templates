import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/rhythm/beat-step-list-theme-cycle/BeatStepListThemeCycle';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-beat-step-list-theme-cycle--beat-step-list-theme-cycle',parameters:{copy1:field.text({"label":"文案 1 · minimal","default":"minimal"}),
copy2:field.text({"label":"文案 2 · clean","default":"clean"}),
copy3:field.text({"label":"文案 3 · modern","default":"modern"}),
copy4:field.text({"label":"文案 4 · playful","default":"playful"}),
copy5:field.text({"label":"文案 5 · expressive","default":"expressive"}),
copy6:field.text({"label":"文案 6 · bold","default":"bold"}),
copy7:field.text({"label":"文案 7 · yours.","default":"yours."}),
copy8:field.text({"label":"文案 8 · timeless","default":"timeless"}),
copy9:field.text({"label":"文案 9 · quiet","default":"quiet"}),
copy10:field.text({"label":"文案 10 · Make it","default":"Make it"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-beat-step-list-theme-cycle--beat-step-list-theme-cycle',component,width:1920,height:1080,fps:30,duration:140/30});
