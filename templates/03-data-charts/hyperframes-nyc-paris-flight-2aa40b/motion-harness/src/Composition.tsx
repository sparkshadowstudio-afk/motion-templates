import React from 'react';
import {defineComposition,defineComponent,field,ControlPanel,ControlGroup,defineFont,useFont,useAsset} from '@motionharness/sdk';
import chinese from '../assets/NotoSansSC.ttf';
import {Scene} from './Scene';
import asset0 from '../assets/original-0.png';
const KEYS=["copy1", "copy2", "copy3", "copy4", "copy5", "copy6", "copy7"] as const;
const component=defineComponent({id:"hf-nyc-paris-flight",parameters:{copy1:field.text({"label": "文案 1 · JFK / NYC", "default": "JFK / NYC"}),copy2:field.text({"label": "文案 2 · CDG / FR", "default": "CDG / FR"}),copy3:field.text({"label": "文案 3 · ARRIVED", "default": "ARRIVED"}),copy4:field.text({"label": "文案 4 · Six-second transatlantic ", "default": "Six-second transatlantic hop"}),copy5:field.text({"label": "文案 5 · TO", "default": "TO"}),copy6:field.text({"label": "文案 6 · 5,837 km compressed", "default": "5,837 km compressed"}),copy7:field.text({"label": "文案 7 · © OpenStreetMap contribut", "default": "© OpenStreetMap contributors © CARTO"})},controls:{main:{label:'模板快捷参数',placement:'standard',parameters:KEYS,component({instanceId,renderField}){return <ControlPanel><ControlGroup label="画面内容（主要拍点固定）" defaultOpen>{KEYS.map(name=><div key={name}>{renderField({$instance:instanceId},name)}</div>)}</ControlGroup></ControlPanel>}}},component(p){const cjk=useFont(chinese);const fonts={};const assetUrls={"__MH_ASSET_0__":useAsset(asset0)};return <Scene values={{...p,cjk,fonts,assetUrls}}/>;}});
export default defineComposition({id:"hf-nyc-paris-flight",component,fonts:[],width:1920,height:1080,fps:30,duration:6.0});
