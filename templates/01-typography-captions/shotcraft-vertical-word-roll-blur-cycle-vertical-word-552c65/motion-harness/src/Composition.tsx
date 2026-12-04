import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/vertical-word-roll-blur-cycle/VerticalWordRollBlurCycle';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-vertical-word-roll-blur-cycle--vertical-word-roll-blur-cycle',parameters:{copy1:field.text({"label":"文案 1 · Launches","default":"Launches"}),
copy2:field.text({"label":"文案 2 · Demos","default":"Demos"}),
copy3:field.text({"label":"文案 3 · Promos","default":"Promos"}),
copy4:field.text({"label":"文案 4 · Every Shot","default":"Every Shot"}),
copy5:field.text({"label":"文案 5 · Crafted for","default":"Crafted for"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-vertical-word-roll-blur-cycle--vertical-word-roll-blur-cycle',component,width:1920,height:1080,fps:30,duration:150/30});
