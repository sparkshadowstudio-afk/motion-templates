import React from 'react';
import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {Scene} from './Scene';
import asset0 from '../assets/original-0.png';
const KEYS=["copy1"] as const;
const component=defineComponent({id:"hf-north-korea-locked-down",parameters:{copy1:field.text({"label": "文案 1 · © OpenStreetMap contribut", "default": "© OpenStreetMap contributors © CARTO"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容（主要拍点固定）" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const fonts={};const assetUrls={"__MH_ASSET_0__":useAsset(asset0)};return <Scene values={{...p,cjk,fonts,assetUrls}}/>;}});
export default defineComposition({id:"hf-north-korea-locked-down",component,fonts:[],width:1920,height:1080,fps:30,duration:7.0});
