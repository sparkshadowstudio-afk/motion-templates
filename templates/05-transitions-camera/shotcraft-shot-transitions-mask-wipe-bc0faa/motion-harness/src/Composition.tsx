import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/shot-transitions/PortalWipeV2';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-shot-transitions--mask-wipe',parameters:{copy1:field.text({"label":"文案 1 · PROJECT · ANALYTICS","default":"PROJECT · ANALYTICS"}),
copy2:field.text({"label":"文案 2 · Premiere Forecast","default":"Premiere Forecast"}),
copy3:field.text({"label":"文案 3 · Views","default":"Views"}),
copy4:field.text({"label":"文案 4 · Next 90 days","default":"Next 90 days"}),
copy5:field.text({"label":"文案 5 · TODAY","default":"TODAY"}),
copy6:field.text({"label":"文案 6 · MAY","default":"MAY"}),
copy7:field.text({"label":"文案 7 · JUN","default":"JUN"}),
copy8:field.text({"label":"文案 8 · JUL","default":"JUL"}),
copy9:field.text({"label":"文案 9 · AUG","default":"AUG"}),
copy10:field.text({"label":"文案 10 · SEP","default":"SEP"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-shot-transitions--mask-wipe',component,width:1920,height:1080,fps:30,duration:140/30});
