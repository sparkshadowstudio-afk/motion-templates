import React from 'react';
import {defineComponent,defineComposition,field,ControlPanel,ControlGroup,useFont} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {makeScene} from './demos/ui-entrance/doc-park-left-pill-deal/DocParkLeftPillDeal';
const KEYS=["copy1","copy2","copy3","copy4","copy5","copy6","copy7","copy8","copy9","copy10"] as const;
const component=defineComponent({id:'sc-doc-park-left-pill-deal--doc-park-left-pill-deal',parameters:{copy1:field.text({"label":"文案 1 · Launch film brief · video-","default":"Launch film brief · video-shotcraft"}),
copy2:field.text({"label":"文案 2 · Prepared by the Shotcraft ","default":"Prepared by the Shotcraft agent  ·  Oct 2  ·  12 captures"}),
copy3:field.text({"label":"文案 3 · PRODUCT","default":"PRODUCT"}),
copy4:field.text({"label":"文案 4 · Agent skill for Claude Cod","default":"Agent skill for Claude Code and Codex, rendered with Remotion."}),
copy5:field.text({"label":"文案 5 · Takes a frontend repo, rea","default":"Takes a frontend repo, real page captures and a one-line prompt."}),
copy6:field.text({"label":"文案 6 · Ships a 1080p promo with b","default":"Ships a 1080p promo with beat-synced cuts and film-grade SFX."}),
copy7:field.text({"label":"文案 7 · OPENER","default":"OPENER"}),
copy8:field.text({"label":"文案 8 · Wants a bold opener that h","default":"Wants a bold opener that hits the hero number on the first beat."}),
copy9:field.text({"label":"文案 9 · Asked twice for camera mov","default":"Asked twice for camera moves instead of static slide transitions."}),
copy10:field.text({"label":"文案 10 · The hook has to read in tw","default":"The hook has to read in two seconds on a muted autoplay feed."})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(values){const cjk=useFont(chinese);const Scene=React.useMemo(()=>makeScene(values),[JSON.stringify(values)]);return <div style={{position:'absolute',inset:0,'--cjk-font':cjk} as React.CSSProperties}><Scene/></div>;}});
export default defineComposition({id:'sc-doc-park-left-pill-deal--doc-park-left-pill-deal',component,width:1920,height:1080,fps:30,duration:174/30});
