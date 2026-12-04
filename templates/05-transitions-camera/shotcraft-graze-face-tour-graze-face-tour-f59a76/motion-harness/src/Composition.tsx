import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/camera/graze-face-tour/GrazeFaceTour';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-graze-face-tour--graze-face-tour',parameters:{copy1:field.text({"label":"文案 1 · List","default":"List"}),
copy2:field.text({"label":"文案 2 · Gallery","default":"Gallery"}),
copy3:field.text({"label":"文案 3 · SPACES","default":"SPACES"}),
copy4:field.text({"label":"文案 4 · Launch film","default":"Launch film"}),
copy5:field.text({"label":"文案 5 · Add shot · crash zoom","default":"Add shot · crash zoom"}),
copy6:field.text({"label":"文案 6 · Home","default":"Home"}),
copy7:field.text({"label":"文案 7 · Home","default":"Home"}),
copy8:field.text({"label":"文案 8 · Home","default":"Home"}),
copy9:field.text({"label":"文案 9 · Search shots, recipes…","default":"Search shots, recipes…"}),
copy10:field.text({"label":"文案 10 · ⌘K","default":"⌘K"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-graze-face-tour--graze-face-tour',component,width:1920,height:1080,fps:30,duration:150/30});
