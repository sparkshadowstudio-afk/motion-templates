import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, ramp } from '../../_fixtures/Polish';
import { BRAND, ShotcraftMark } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const TYPEWRITER_ERROR_RETYPE_DURATION = 160;
const TEXT1 = 'just a slideshow';
const KEEP = 5;
const DEL = TEXT1.length - KEEP;
const TEXT2 = 'your cinematic crew';
const T1 = 2;
const PAUSE_START = T1 + (TEXT1.length - 1) * 2;
const DS = PAUSE_START + 16;
const RS = 68;
const TYPE2_END = RS + (TEXT2.length - 1) * 1.5;
const CURSOR_OFF = 115;
const SIZE = 100;
const CHAR_W = 60;
const LEFT = (1920 - 24 * CHAR_W) / 2;
const HL_START = 96;
const HL_DUR = 14;
const HL_FROM = 10;
const HL_LEN = 14;
const cursorOn = (f: number): boolean => {
    if (f >= CURSOR_OFF)
        return false;
    if (f >= TYPE2_END) {
        return Math.floor((f - TYPE2_END) / 5) % 2 === 0;
    }
    if (f >= DS)
        return true;
    if (f >= PAUSE_START) {
        return Math.floor((f - PAUSE_START) / 4) % 2 === 0;
    }
    return true;
};
const TypewriterErrorRetype: React.FC = () => {
    const f = Math.floor(mhTime() * 30 + 0.000001);
    const n1 = f < T1 ? 0 : Math.min(TEXT1.length, Math.floor((f - T1) / 2) + 1);
    const removed = f < DS ? 0 : Math.min(DEL, Math.floor((f - DS) / 1.5) + 1);
    const n2 = f < RS ? 0 : Math.min(TEXT2.length, Math.floor((f - RS) / 1.5) + 1);
    const shown = TEXT1.slice(0, Math.max(KEEP, n1 - removed)).slice(0, n1) +
        TEXT2.slice(0, n2);
    const chars = shown.split('');
    const hl = ramp(f, HL_START, HL_DUR, EASE.snappy);
    return (<div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <Backdrop tone="light" light={{ x: 0.42, y: 0.3 }} accent="#5b63d3"/>
      
      {hl > 0 && (<div style={{
                position: 'absolute', left: LEFT + HL_FROM * CHAR_W - 10, top: 540 + SIZE * 0.06,
                width: (HL_LEN * CHAR_W + 20) * hl, height: SIZE * 0.36, borderRadius: 6,
                background: 'linear-gradient(90deg, rgba(91,99,211,0.26) 0%, rgba(91,99,211,0.20) 100%)',
            }}/>)}
      
      <div style={{
            position: 'absolute', left: LEFT + 6, top: 540 - SIZE * 0.55 - 70,
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: FONT.sans, fontSize: 34, fontWeight: 500, letterSpacing: '0.01em', color: G.ink3,
            opacity: ramp(f, 0, 10, EASE.out),
        }}>
        <ShotcraftMark size={40} tone="light" style={{ marginTop: -2 }}/>
        <span>{values.copy1}<span style={{ fontFamily: BRAND.font, fontWeight: 700, letterSpacing: '0.03em', color: G.ink1 }}>{BRAND.name}</span></span>
      </div>
      
      <div style={{
            position: 'absolute',
            left: LEFT,
            top: 540 - (SIZE * 1.1) / 2,
            display: 'flex',
            alignItems: 'center',
            height: SIZE * 1.1,
        }}>
        {chars.map((c, i) => (<span key={i} style={{
                display: 'inline-block',
                width: CHAR_W,
                textAlign: 'center',
                fontFamily: FONT.mono,
                fontSize: SIZE,
                fontWeight: 600,
                color: G.ink1,
                lineHeight: 1.1,
            }}>
            {c === ' ' ? '\u00a0' : c}
          </span>))}
        
        {cursorOn(f) && (<span style={{
                display: 'inline-block',
                width: 6,
                height: SIZE * 0.98,
                marginLeft: 4,
                borderRadius: 3,
                background: G.accent,
                boxShadow: '0 0 12px rgba(91,99,211,0.35)',
            }}/>)}
      </div>
    </div>);
};
return TypewriterErrorRetype;
}
