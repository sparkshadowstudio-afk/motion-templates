import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/typography/paper-title-card/PaperTitleCard';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8"] as const;
const component=defineComponent({id:'sc-paper-title-card--paper-title-card',parameters:{copy1:field.text({"label":"文案 1 · Direct","default":"Direct"}),
copy2:field.text({"label":"文案 2 · the","default":"the"}),
copy3:field.text({"label":"文案 3 · film.","default":"film."}),
copy4:field.text({"label":"文案 4 · Let","default":"Let"}),
copy5:field.text({"label":"文案 5 · the","default":"the"}),
copy6:field.text({"label":"文案 6 · agent","default":"agent"}),
copy7:field.text({"label":"文案 7 · shoot","default":"shoot"}),
copy8:field.text({"label":"文案 8 · it.","default":"it."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-paper-title-card--paper-title-card',component,width:1920,height:1080,fps:30,duration:55/30});
