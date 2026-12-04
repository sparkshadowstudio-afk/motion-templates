import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/transition/transition-hidden-cut/InvisibleCut';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-transition-hidden-cut--invisible-cut',parameters:{copy1:field.text({"label":"文案 1 · Shot 03","default":"Shot 03"}),
copy2:field.text({"label":"文案 2 · · Golden hour","default":"· Golden hour"}),
copy3:field.text({"label":"文案 3 · Launch film · Final cut","default":"Launch film · Final cut"}),
copy4:field.text({"label":"文案 4 · Direct the film.","default":"Direct the film."}),
copy5:field.text({"label":"文案 5 · Let the","default":"Let the"}),
copy6:field.text({"label":"文案 6 · agent","default":"agent"}),
copy7:field.text({"label":"文案 7 · shoot it.","default":"shoot it."}),
copy8:field.text({"label":"文案 8 · 1080p","default":"1080p"}),
copy9:field.text({"label":"文案 9 · h264 · beat-synced SFX","default":"h264 · beat-synced SFX"}),
copy10:field.text({"label":"文案 10 · Render complete","default":"Render complete"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-transition-hidden-cut--invisible-cut',component,width:1920,height:1080,fps:30,duration:110/30});
