import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/icon-performance-moves/AttentionBounce';
const KEYS=["copy1","copy2","copy3","copy4","copy5"] as const;
const component=defineComponent({id:'sc-icon-performance-moves--attention-bounce',parameters:{copy1:field.text({"label":"文案 1 · Hero push-in","default":"Hero push-in"}),
copy2:field.text({"label":"文案 2 · Beat-synced cuts","default":"Beat-synced cuts"}),
copy3:field.text({"label":"文案 3 · Logo sting","default":"Logo sting"}),
copy4:field.text({"label":"文案 4 · New in","default":"New in"}),
copy5:field.text({"label":"文案 5 · Every shot, tuned.","default":"Every shot, tuned."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-icon-performance-moves--attention-bounce',component,width:1920,height:1080,fps:30,duration:156/30});
