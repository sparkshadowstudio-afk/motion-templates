import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/data/timeline-travel/TimelineTravel';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-timeline-travel--timeline-travel',parameters:{copy1:field.text({"label":"文案 1 · v1.0","default":"v1.0"}),
copy2:field.text({"label":"文案 2 · Public launch","default":"Public launch"}),
copy3:field.text({"label":"文案 3 · Shot recipe cards, a templ","default":"Shot recipe cards, a template and a gallery."}),
copy4:field.text({"label":"文案 4 · v2.0","default":"v2.0"}),
copy5:field.text({"label":"文案 5 · Camera & sound","default":"Camera & sound"}),
copy6:field.text({"label":"文案 6 · 2.5D camera moves with bea","default":"2.5D camera moves with beat-synced SFX."}),
copy7:field.text({"label":"文案 7 · v3.0","default":"v3.0"}),
copy8:field.text({"label":"文案 8 · Motion workbench","default":"Motion workbench"}),
copy9:field.text({"label":"文案 9 · Every shot, tuned in one p","default":"Every shot, tuned in one place."}),
copy10:field.text({"label":"文案 10 · Today","default":"Today"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-timeline-travel--timeline-travel',component,width:1920,height:1080,fps:30,duration:160/30});
