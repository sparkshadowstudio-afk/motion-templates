import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/brand-frame-snap/BrandFrameSnap';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-brand-frame-snap--brand-frame-snap',parameters:{copy1:field.text({"label":"文案 1 · Landing","default":"Landing"}),
copy2:field.text({"label":"文案 2 · Promo card","default":"Promo card"}),
copy3:field.text({"label":"文案 3 · Layers","default":"Layers"}),
copy4:field.text({"label":"文案 4 · Tokens","default":"Tokens"}),
copy5:field.text({"label":"文案 5 · Assets","default":"Assets"}),
copy6:field.text({"label":"文案 6 · Export","default":"Export"}),
copy7:field.text({"label":"文案 7 · Frame","default":"Frame"}),
copy8:field.text({"label":"文案 8 · Fill","default":"Fill"}),
copy9:field.text({"label":"文案 9 · 14161F","default":"14161F"}),
copy10:field.text({"label":"文案 10 · Auto layout","default":"Auto layout"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-brand-frame-snap--brand-frame-snap',component,width:1920,height:1080,fps:30,duration:140/30});
