import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/circle-match-iris/CircleMatchIris';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9"] as const;
const component=defineComponent({id:'sc-circle-match-iris--circle-match-iris',parameters:{copy1:field.text({"label":"文案 1 · · Berlin Studio","default":"· Berlin Studio"}),
copy2:field.text({"label":"文案 2 · Week 41","default":"Week 41"}),
copy3:field.text({"label":"文案 3 · Shots rendered","default":"Shots rendered"}),
copy4:field.text({"label":"文案 4 · MK","default":"MK"}),
copy5:field.text({"label":"文案 5 · of 54-shot goal","default":"of 54-shot goal"}),
copy6:field.text({"label":"文案 6 · Your week · Mara K.","default":"Your week · Mara K."}),
copy7:field.text({"label":"文案 7 · Almost there.","default":"Almost there."}),
copy8:field.text({"label":"文案 8 · 7 shots left — one more re","default":"7 shots left — one more render."}),
copy9:field.text({"label":"文案 9 · 6 shots to pass Aiko for","default":"6 shots to pass Aiko for"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-circle-match-iris--circle-match-iris',component,width:1920,height:1080,fps:30,duration:165/30});
