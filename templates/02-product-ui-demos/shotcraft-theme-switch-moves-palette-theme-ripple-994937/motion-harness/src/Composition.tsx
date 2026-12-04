import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/theme-switch-moves/PaletteThemeRipple';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-theme-switch-moves--palette-theme-ripple',parameters:{copy1:field.text({"label":"文案 1 · Gallery","default":"Gallery"}),
copy2:field.text({"label":"文案 2 · 1080p · 30fps · sorted by ","default":"1080p · 30fps · sorted by recent"}),
copy3:field.text({"label":"文案 3 · Launch Film","default":"Launch Film"}),
copy4:field.text({"label":"文案 4 · Preview · Shot 04","default":"Preview · Shot 04"}),
copy5:field.text({"label":"文案 5 · Switch to dark appearance","default":"Switch to dark appearance"}),
copy6:field.text({"label":"文案 6 · Match system appearance","default":"Match system appearance"}),
copy7:field.text({"label":"文案 7 · Appearance settings…","default":"Appearance settings…"}),
copy8:field.text({"label":"文案 8 · Search commands…","default":"Search commands…"}),
copy9:field.text({"label":"文案 9 · esc","default":"esc"}),
copy10:field.text({"label":"文案 10 · ⇧⌘D","default":"⇧⌘D"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-theme-switch-moves--palette-theme-ripple',component,width:1920,height:1080,fps:30,duration:156/30});
