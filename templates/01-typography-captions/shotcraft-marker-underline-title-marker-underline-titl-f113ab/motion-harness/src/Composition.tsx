import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/marker-underline-title/MarkerUnderlineTitle';
const KEYS=["copy1","copy2"] as const;
const component=defineComponent({id:'sc-marker-underline-title--marker-underline-title',parameters:{copy1:field.text({"label":"文案 1 · Meet the","default":"Meet the"}),
copy2:field.text({"label":"文案 2 · new","default":"new"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-marker-underline-title--marker-underline-title',component,width:1920,height:1080,fps:30,duration:75/30});
