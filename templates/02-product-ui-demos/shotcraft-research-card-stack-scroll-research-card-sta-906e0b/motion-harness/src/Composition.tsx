import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/research-card-stack-scroll/ResearchCardStackScroll';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-research-card-stack-scroll--research-card-stack-scroll',parameters:{copy1:field.text({"label":"文案 1 · Sparse Attention Mechanism","default":"Sparse Attention Mechanisms for Long-Context Reasoning"}),
copy2:field.text({"label":"文案 2 · Retrieval Drift in Multi-H","default":"Retrieval Drift in Multi-Hop Agent Pipelines"}),
copy3:field.text({"label":"文案 3 · Latent Caching Reduces Too","default":"Latent Caching Reduces Tool-Call Latency by 41%"}),
copy4:field.text({"label":"文案 4 · On the Calibration of Pref","default":"On the Calibration of Preference Reward Models"}),
copy5:field.text({"label":"文案 5 · Grid-Aligned Motion Priors","default":"Grid-Aligned Motion Priors for UI Animation"}),
copy6:field.text({"label":"文案 6 · Cheap Verifiers Beat Expen","default":"Cheap Verifiers Beat Expensive Samplers"}),
copy7:field.text({"label":"文案 7 · Structured Decoding Withou","default":"Structured Decoding Without Grammar Loss"}),
copy8:field.text({"label":"文案 8 · Depth-Ordered Compositing ","default":"Depth-Ordered Compositing for Live Interfaces"}),
copy9:field.text({"label":"文案 9 · Token-Budget Routing in Ag","default":"Token-Budget Routing in Agent Fleets"}),
copy10:field.text({"label":"文案 10 · Contrastive Layouts for Do","default":"Contrastive Layouts for Document Understanding"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-research-card-stack-scroll--research-card-stack-scroll',component,width:1920,height:1080,fps:30,duration:144/30});
