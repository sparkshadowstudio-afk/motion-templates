import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { FONT, Grain, SpeedBlur, Vignette, ramp, EASE } from '../../_fixtures/Polish';
export function makeScene(values:Record<string,string>){
const BRAND_WORD = 'video-shotcraft';
const STEPS: {
    word: string;
    dur: number;
}[] = [
    { word: values.copy1, dur: 16 },
    { word: values.copy2, dur: 12 },
    { word: values.copy3, dur: 9 },
    { word: values.copy4, dur: 8 },
    { word: values.copy5, dur: 7 },
    { word: values.copy6, dur: 8 },
    { word: values.copy7, dur: 10 },
    { word: values.copy8, dur: 12 },
    { word: BRAND_WORD, dur: 999 },
];
const START = 8;
const NEW_LEFT_EDGE = 618;
const WORD_RIGHT_EDGE = 1302;
const FS = 42;
const LSP = 3;
const ADV = 0.6 * FS + LSP;
const LINE_W = (4 + BRAND_WORD.length) * ADV;
const MERGED_LEFT = 960 - LINE_W / 2;
const MERGED_RIGHT = 960 + LINE_W / 2;
const CONVERGE_DUR = 36;
const CONVERGE_DELAY = 10;
const SUB_DELAY = 18;
const TEXT_COLUMN_CONVERGE_DURATION = 180;
const INK = '#eeeef2';
const INK_NEW = '#8a8c96';
const INK_SUB = '#a3a5ae';
const LAST_START = START + STEPS.slice(0, -1).reduce((a, s) => a + s.dur, 0);
const cvAt = (frame: number) => interpolate(frame - LAST_START - CONVERGE_DELAY, [0, CONVERGE_DUR], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
});
const mixHex = (a: string, b: string, t: number) => {
    const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
    return `rgb(${pa.map((v, k) => Math.round(v + (pb[k] - v) * t)).join(',')})`;
};
const TextColumnConverge: React.FC = () => {
    const f = Math.floor(mhTime() * 30 + 0.000001);
    const t = f - START;
    let acc = 0;
    let idx = 0;
    let stepStart = 0;
    for (let i = 0; i < STEPS.length; i++) {
        if (t >= acc) {
            idx = i;
            stepStart = acc;
        }
        acc += STEPS[i].dur;
    }
    const cur = STEPS[idx];
    const isLast = idx === STEPS.length - 1;
    const local = t - stepStart;
    const cvT = isLast ? local - CONVERGE_DELAY : -1;
    const cv = interpolate(cvT, [0, CONVERGE_DUR], [0, 1], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        easing: Easing.inOut(Easing.cubic),
    });
    const newLeft = interpolate(cv, [0, 1], [NEW_LEFT_EDGE, MERGED_LEFT]);
    const wordRight = interpolate(cv, [0, 1], [WORD_RIGHT_EDGE, MERGED_RIGHT]);
    const converged = cv >= 1;
    const subT = converged ? cvT - CONVERGE_DUR - SUB_DELAY : -1;
    const subOp = interpolate(subT, [0, 4], [0, 1], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    const visible = t >= 0;
    const font: React.CSSProperties = {
        fontFamily: FONT.mono,
        fontWeight: 500,
        fontSize: FS,
        letterSpacing: LSP,
        color: INK,
        whiteSpace: 'nowrap',
        lineHeight: 1,
    };
    const flash = local === 0 && idx > 0 ? 1 : 0;
    const wordColor = flash ? '#ffffff' : INK;
    const wordGlow = flash ? '0 0 14px rgba(200,210,255,0.35)' : 'none';
    const span = MERGED_LEFT - NEW_LEFT_EDGE;
    const v = (cvAt(f + 0.5) - cvAt(f - 0.5)) * span;
    const glow = ramp(cvT, CONVERGE_DUR - 6, 24, EASE.out);
    return (<AbsoluteFill style={{ background: '#08090c', overflow: 'hidden' }}>
      
      <AbsoluteFill style={{
            background: 'radial-gradient(ellipse 60% 55% at 50% 40%, rgba(120,130,170,0.10), rgba(120,130,170,0) 70%), ' +
                'linear-gradient(180deg, #0d0e12 0%, #08090c 60%, #060709 100%)',
        }}/>
      
      <div style={{
            position: 'absolute', left: 960 - 520, top: 540 - 150, width: 1040, height: 300,
            background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(170,180,230,0.10), rgba(170,180,230,0) 70%)',
            opacity: glow,
        }}/>
      {visible && (<div style={{ position: 'absolute', inset: 0 }}>
          
          <SpeedBlur vx={v} amount={0.35} max={4}>
            <div style={{
                ...font, position: 'absolute',
                left: newLeft, top: 519,
                color: mixHex(INK_NEW, INK, ramp(cvT, 0, CONVERGE_DUR * 0.8, EASE.smooth)),
            }}>{values.copy9}</div>
          </SpeedBlur>
          
          <SpeedBlur vx={-v} amount={0.35} max={4}>
            <div style={{
                ...font, position: 'absolute',
                right: 1920 - wordRight, top: 519,
                color: wordColor, textShadow: wordGlow,
            }}>
              {cur.word}
            </div>
          </SpeedBlur>

          
          <div style={{
                ...font,
                fontStyle: 'italic',
                color: INK_SUB,
                position: 'absolute',
                left: MERGED_LEFT, top: 519 + FS + 14,
                opacity: subOp,
            }}>{values.copy10}</div>
        </div>)}
      <Vignette strength={0.5} inner={0.45} color="#000000"/>
      <Grain opacity={0.07} blend="soft-light"/>
    </AbsoluteFill>);
};
return TextColumnConverge;
}
