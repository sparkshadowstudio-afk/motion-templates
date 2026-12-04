import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/canvas-materialize-moves/PanelToCanvasMaterialize';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-canvas-materialize-moves--panel-to-canvas',parameters:{copy1:field.text({"label":"文案 1 · Crash zoom punch-in","default":"Crash zoom punch-in"}),
copy2:field.text({"label":"文案 2 · Text as mask opener","default":"Text as mask opener"}),
copy3:field.text({"label":"文案 3 · Cursor flyover tour","default":"Cursor flyover tour"}),
copy4:field.text({"label":"文案 4 · Chart axis rescale shock","default":"Chart axis rescale shock"}),
copy5:field.text({"label":"文案 5 · Grain dissolve outro","default":"Grain dissolve outro"}),
copy6:field.text({"label":"文案 6 · · Storyboard","default":"· Storyboard"}),
copy7:field.text({"label":"文案 7 · Launch film","default":"Launch film"}),
copy8:field.text({"label":"文案 8 · shot","default":"shot"}),
copy9:field.text({"label":"文案 9 · pinned","default":"pinned"}),
copy10:field.text({"label":"文案 10 · Shot recipes","default":"Shot recipes"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-canvas-materialize-moves--panel-to-canvas',component,width:1920,height:1080,fps:30,duration:150/30});
