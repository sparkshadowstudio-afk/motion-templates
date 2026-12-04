import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/flying-words/FlyingWords';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-flying-words--flying-words',parameters:{copy1:field.text({"label":"文案 1 · Timeline","default":"Timeline"}),
copy2:field.text({"label":"文案 2 · Keyframes","default":"Keyframes"}),
copy3:field.text({"label":"文案 3 · Easing","default":"Easing"}),
copy4:field.text({"label":"文案 4 · Camera","default":"Camera"}),
copy5:field.text({"label":"文案 5 · Depth","default":"Depth"}),
copy6:field.text({"label":"文案 6 · Parallax","default":"Parallax"}),
copy7:field.text({"label":"文案 7 · Motion blur","default":"Motion blur"}),
copy8:field.text({"label":"文案 8 · Springs","default":"Springs"}),
copy9:field.text({"label":"文案 9 · Layers","default":"Layers"}),
copy10:field.text({"label":"文案 10 · Shot cards","default":"Shot cards"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-flying-words--flying-words',component,width:1920,height:1080,fps:30,duration:180/30});
