import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/product-card-progressive-assemble/ProductCardProgressiveAssemble';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-product-card-progressive-assemble--product-card-progressive-assemble',parameters:{copy1:field.text({"label":"文案 1 · Shot recipes that ","default":"Shot recipes that "}),
copy2:field.text({"label":"文案 2 · direct every move","default":"direct every move"}),
copy3:field.text({"label":"文案 3 · Built on ","default":"Built on "}),
copy4:field.text({"label":"文案 4 · real page captures","default":"real page captures"}),
copy5:field.text({"label":"文案 5 ·  and 2.5D,","default":" and 2.5D,"}),
copy6:field.text({"label":"文案 6 · cut to the beat, rendered ","default":"cut to the beat, rendered in Remotion."}),
copy7:field.text({"label":"文案 7 · VIDEO-SHOTCRAFT · AGENT SK","default":"VIDEO-SHOTCRAFT · AGENT SKILL"}),
copy8:field.text({"label":"文案 8 · Shotcraft","default":"Shotcraft"}),
copy9:field.text({"label":"文案 9 · Free","default":"Free"}),
copy10:field.text({"label":"文案 10 · OPEN SOURCE","default":"OPEN SOURCE"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-product-card-progressive-assemble--product-card-progressive-assemble',component,width:1920,height:1080,fps:30,duration:172/30});
