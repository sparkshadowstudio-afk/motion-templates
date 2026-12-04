import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/integration-hub-map/IntegrationHubMap';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-integration-hub-map--integration-hub-map',parameters:{copy1:field.text({"label":"文案 1 · Launch Film v3","default":"Launch Film v3"}),
copy2:field.text({"label":"文案 2 · Shot 04 · Crash Zoom Punch","default":"Shot 04 · Crash Zoom Punch"}),
copy3:field.text({"label":"文案 3 · Pricing Page Captures","default":"Pricing Page Captures"}),
copy4:field.text({"label":"文案 4 · Hero Frame Design","default":"Hero Frame Design"}),
copy5:field.text({"label":"文案 5 · Beat Grid · Soundtrack","default":"Beat Grid · Soundtrack"}),
copy6:field.text({"label":"文案 6 · Render Archive","default":"Render Archive"}),
copy7:field.text({"label":"文案 7 · Render launch film - 1080p","default":"Render launch film - 1080p"}),
copy8:field.text({"label":"文案 8 · RECENT","default":"RECENT"}),
copy9:field.text({"label":"文案 9 · + Add Shot Filter","default":"+ Add Shot Filter"}),
copy10:field.text({"label":"文案 10 · QUICK FILTERS","default":"QUICK FILTERS"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-integration-hub-map--integration-hub-map',component,width:1920,height:1080,fps:30,duration:150/30});
