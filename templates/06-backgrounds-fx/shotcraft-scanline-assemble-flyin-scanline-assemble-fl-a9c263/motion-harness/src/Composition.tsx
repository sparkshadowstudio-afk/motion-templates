import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/effects/scanline-assemble-flyin/ScanlineAssembleFlyin';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-scanline-assemble-flyin--scanline-assemble-flyin',parameters:{copy1:field.text({"label":"文案 1 · Recipes","default":"Recipes"}),
copy2:field.text({"label":"文案 2 · Gallery","default":"Gallery"}),
copy3:field.text({"label":"文案 3 · Docs","default":"Docs"}),
copy4:field.text({"label":"文案 4 · Get the skill","default":"Get the skill"}),
copy5:field.text({"label":"文案 5 · NEW","default":"NEW"}),
copy6:field.text({"label":"文案 6 · Motion workbench","default":"Motion workbench"}),
copy7:field.text({"label":"文案 7 · Shoot the","default":"Shoot the"}),
copy8:field.text({"label":"文案 8 · launch film.","default":"launch film."}),
copy9:field.text({"label":"文案 9 · One prompt to a finished p","default":"One prompt to a finished promo. Your agent lines up every cut for you."}),
copy10:field.text({"label":"文案 10 · Start shooting","default":"Start shooting"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-scanline-assemble-flyin--scanline-assemble-flyin',component,width:1920,height:1080,fps:30,duration:156/30});
