import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/print-texture-transitions/InkBleedReveal';
const KEYS=["copy1","copy2","copy3","copy4"] as const;
const component=defineComponent({id:'sc-print-texture-transitions--ink-bleed-reveal',parameters:{copy1:field.text({"label":"文案 1 · CHAPTER 02","default":"CHAPTER 02"}),
copy2:field.text({"label":"文案 2 · Frame motion.","default":"Frame motion."}),
copy3:field.text({"label":"文案 3 · Craft the shot.","default":"Craft the shot."}),
copy4:field.text({"label":"文案 4 · Every shot, tuned in one p","default":"Every shot, tuned in one place."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-print-texture-transitions--ink-bleed-reveal',component,width:1920,height:1080,fps:30,duration:130/30});
