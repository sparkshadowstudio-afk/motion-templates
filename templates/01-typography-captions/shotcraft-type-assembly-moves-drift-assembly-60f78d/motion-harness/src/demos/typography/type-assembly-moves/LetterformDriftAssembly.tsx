import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { interpolate, Easing } from 'remotion';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, ramp } from '../../_fixtures/Polish';
import { BRAND } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const LETTERFORM_DRIFT_ASSEMBLY_DURATION = 150;
const h = (n: number) => {
    const s = Math.sin(n * 127.3) * 43758.5453;
    return s - Math.floor(s);
};
const WORD = BRAND.short;
const TRAVEL = 45;
const STAG = 3;
const INK = [23, 24, 28];
const LetterformDriftAssembly: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const chars = WORD.split('');
    const lastLock = (chars.length - 1) * STAG + TRAVEL;
    const breath = frame < 92
        ? interpolate(frame, [80, 92], [1, 1.04], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
        })
        : interpolate(frame, [92, 104], [1.04, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.inOut(Easing.cubic),
        });
    const ground = ramp(frame, lastLock - 6, 30, EASE.out);
    return (<div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <Backdrop tone="light" light={{ x: 0.5, y: 0.32 }} accent={values.accent} grain={0.05} vignette={0.14}/>
      
      <div style={{
            position: 'absolute',
            left: 960 - 520,
            top: 540 + 70,
            width: 1040,
            height: 70,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(20,22,32,0.13), rgba(20,22,32,0) 70%)',
            opacity: ground,
            transform: `scale(${breath})`,
        }}/>
      <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${breath})`,
        }}>
        {chars.map((c, i) => {
            const start = i * STAG;
            const lock = start + TRAVEL;
            const p = interpolate(frame, [start, lock], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: Easing.out(Easing.cubic),
            });
            const ang = h(i + 1) * Math.PI * 2;
            const mag = 260 + h(i + 101) * 100;
            const dx = Math.cos(ang) * mag * (1 - p);
            const dy = Math.sin(ang) * mag * (1 - p);
            const rot = (h(i + 201) - 0.5) * 48 * (1 - p);
            const depth = 1 + 0.22 * (1 - p);
            const blur = 8 * (1 - p);
            const op = interpolate(p, [0, 1], [0.35, 1]);
            const pulse = frame <= lock || frame >= lock + 8
                ? 0
                : frame < lock + 4
                    ? (frame - lock) / 4
                    : (lock + 8 - frame) / 4;
            const color = `rgb(${INK.map((v) => Math.round(v * (1 - pulse))).join(',')})`;
            const strokeW = 3 * pulse;
            const settled = p >= 1 && pulse === 0;
            return (<span key={i} style={{
                    fontFamily: FONT.sans,
                    fontWeight: 700,
                    fontSize: 148,
                    letterSpacing: '0.02em',
                    color: settled ? G.ink1 : color,
                    display: 'inline-block',
                    transform: settled
                        ? undefined
                        : `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${depth.toFixed(4)})`,
                    opacity: op,
                    filter: blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : undefined,
                    WebkitTextStroke: strokeW > 0.01 ? `${strokeW.toFixed(2)}px #000` : undefined,
                }}>
              {c}
            </span>);
        })}
      </div>
    </div>);
};
return LetterformDriftAssembly;
}
