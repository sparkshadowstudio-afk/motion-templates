import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/radial-ripple-phone-chips/RadialRipplePhoneChips';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-radial-ripple-phone-chips--radial-ripple-phone-chips',parameters:{copy1:field.text({"label":"文案 1 · Graze face tour","default":"Graze face tour"}),
copy2:field.text({"label":"文案 2 · Riso print hit","default":"Riso print hit"}),
copy3:field.text({"label":"文案 3 · Text as mask","default":"Text as mask"}),
copy4:field.text({"label":"文案 4 · Timeline travel","default":"Timeline travel"}),
copy5:field.text({"label":"文案 5 · Grain dissolve","default":"Grain dissolve"}),
copy6:field.text({"label":"文案 6 · Cursor flyover","default":"Cursor flyover"}),
copy7:field.text({"label":"文案 7 · Logo sting","default":"Logo sting"}),
copy8:field.text({"label":"文案 8 · Exploded view","default":"Exploded view"}),
copy9:field.text({"label":"文案 9 · Today · 3 new shots","default":"Today · 3 new shots"}),
copy10:field.text({"label":"文案 10 · Shot library","default":"Shot library"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-radial-ripple-phone-chips--radial-ripple-phone-chips',component,width:1920,height:1080,fps:30,duration:168/30});
