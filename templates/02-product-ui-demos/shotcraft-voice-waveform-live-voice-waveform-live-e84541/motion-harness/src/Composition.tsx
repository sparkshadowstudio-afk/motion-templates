import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/interaction/voice-waveform-live/VoiceWaveformLive';
const KEYS=["copy1","copy2","copy3"] as const;
const component=defineComponent({id:'sc-voice-waveform-live--voice-waveform-live',parameters:{copy1:field.text({"label":"文案 1 · Describe your next shot…","default":"Describe your next shot…"}),
copy2:field.text({"label":"文案 2 · &nbsp; Sent to","default":"&nbsp; Sent to"}),
copy3:field.text({"label":"文案 3 · is listening","default":"is listening"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-voice-waveform-live--voice-waveform-live',component,width:1920,height:1080,fps:30,duration:172/30});
