import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, Grain, SpeedBlur, mix, ramp, tracking } from '../../_fixtures/Polish';
import { BRAND } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const LETTER_DROP_PHYSICS_DURATION = 150;
const h = (n: number) => {
    const s = Math.sin(n * 127.3) * 43758.5453;
    return s - Math.floor(s);
};
const WORD = BRAND.short;
const SIZE = 176;
const FLOOR_Y = 600;
const BASE = Math.round(SIZE * 0.886);
const ROW_TOP = FLOOR_Y - BASE;
const PAD = 200;
const DROP = 720;
const T_FALL = 24;
const T_B1 = 16;
const T_B2 = 8;
const SNAP = 110;
const SNAP_DUR = 6;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const startOf = (i: number) => 4 + 36 * (1 - Math.pow(1 - i / (WORD.length - 1), 1.5));
const dropY = (t: number): number => {
    if (t <= 0)
        return -DROP;
    if (t < T_FALL)
        return -DROP + DROP * (t / T_FALL) ** 2;
    if (t < T_FALL + T_B1) {
        const u = (t - T_FALL) / T_B1;
        return -DROP * 0.3 * 4 * u * (1 - u);
    }
    if (t < T_FALL + T_B1 + T_B2) {
        const u = (t - T_FALL - T_B1) / T_B2;
        return -DROP * 0.09 * 4 * u * (1 - u);
    }
    return 0;
};
const IMPACTS: [
    number,
    number
][] = [
    [T_FALL, 1],
    [T_FALL + T_B1, 0.45],
    [T_FALL + T_B1 + T_B2, 0.18],
];
const squashAt = (t: number) => {
    let s = 0;
    for (const [t0, k] of IMPACTS) {
        const d = t - t0;
        if (d < 0 || d > 16)
            continue;
        s += k * Math.exp(-d / 2.6) * Math.cos(d * 0.85);
    }
    return s;
};
const LetterDropPhysics: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const inhale = ramp(frame, SNAP - 2, 2, EASE.out);
    const snap = ramp(frame, SNAP, SNAP_DUR, EASE.snappy);
    const snapRot = ramp(frame, SNAP, SNAP_DUR + 2, EASE.overshoot);
    const pulse = 0.06 * inhale * (1 - snap);
    const sub = ramp(frame, SNAP + 4, 18, EASE.out);
    return (<div style={{ width: 1920, height: 1080, overflow: 'hidden', position: 'relative', fontFamily: FONT.sans }}>
      <Backdrop tone="light" light={{ x: 0.5, y: 0.16 }} grain={0} vignette={0.16}/>

      
      <div style={{
            position: 'absolute', left: 0, right: 0, top: FLOOR_Y, bottom: 0,
            background: 'linear-gradient(180deg, rgba(40,42,52,0.035) 0%, rgba(40,42,52,0.012) 30%, rgba(40,42,52,0) 64%)',
        }}/>
      <div style={{
            position: 'absolute', left: 160, right: 160, top: FLOOR_Y, height: 1,
            background: 'linear-gradient(90deg, rgba(20,22,28,0) 0%, rgba(20,22,28,0.16) 22%, rgba(20,22,28,0.16) 78%, rgba(20,22,28,0) 100%)',
        }}/>
      <div style={{
            position: 'absolute', left: 160, right: 160, top: FLOOR_Y + 1, height: 1,
            background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 30%, rgba(255,255,255,0.7) 70%, rgba(255,255,255,0) 100%)',
        }}/>

      
      <div style={{
            position: 'absolute', left: 0, right: 0, top: ROW_TOP, height: SIZE,
            display: 'flex', justifyContent: 'center',
            fontSize: SIZE, fontWeight: 800, lineHeight: 1, letterSpacing: tracking(SIZE, true), color: G.ink1,
        }}>
        {WORD.split('').map((ch, i) => {
            const t = frame - startOf(i);
            const y = dropY(t);
            const vy = dropY(t + 0.5) - dropY(t - 0.5);
            const air = -y;
            const tiltTarget = (h(i + 1) - 0.5) * 12;
            const landP = EASE.out(clamp01((t - T_FALL) / 6));
            const rot = tiltTarget * landP * (1 - snapRot);
            const jitter = -Math.sin((Math.abs(rot) * Math.PI) / 180) * 48;
            const stretch = Math.min(1, Math.abs(vy) / 60) * 0.1 * (t < T_FALL ? 1 : 0.6);
            const sq = squashAt(t);
            const sy = (1 + stretch) * (1 - 0.2 * sq) + pulse;
            const sx = (1 - stretch * 0.55) * (1 + 0.15 * sq) + pulse;
            const lift = clamp01(air / 420);
            const shOp = (t < 0 ? 0 : 0.2) * (1 - lift * 0.85) * clamp01((t + 2) / 8);
            const shW = mix(0.74, 1.3, lift) * (1 + 0.12 * Math.max(0, sq));
            const shBlur = mix(7, 28, lift);
            return (<span key={i} style={{ position: 'relative', display: 'inline-block' }}>
              
              <span style={{ visibility: 'hidden' }}>{ch}</span>
              
              <div style={{
                    position: 'absolute', left: '50%', top: BASE - 7, width: '84%', height: 14,
                    transform: `translateX(-50%) scaleX(${shW.toFixed(3)})`,
                    borderRadius: '50%', background: 'rgba(22,24,34,1)',
                    opacity: shOp, filter: `blur(${shBlur.toFixed(1)}px)`,
                }}/>
              
              
              <div style={{
                    position: 'absolute', left: -PAD, right: -PAD, top: -PAD, bottom: -PAD,
                    transform: `translateY(${(y + jitter).toFixed(2)}px)`,
                }}>
                <SpeedBlur vx={0} vy={vy} amount={t < T_FALL ? 0.26 : 0.12} max={16}>
                  <div style={{
                    position: 'absolute', left: PAD, right: PAD, top: PAD, bottom: PAD, textAlign: 'center',
                    transform: `rotate(${rot.toFixed(3)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
                    transformOrigin: '50% 86%',
                }}>
                    {ch}
                  </div>
                </SpeedBlur>
              </div>
            </span>);
        })}
      </div>

      
      <div style={{
            position: 'absolute', left: 0, right: 0, top: FLOOR_Y + 70, textAlign: 'center',
            fontSize: 36, fontWeight: 500, letterSpacing: tracking(36), color: G.ink2,
            opacity: sub, transform: `translateY(${((1 - sub) * 10).toFixed(2)}px)`,
        }}>{values.copy1}</div>

      <Grain opacity={0.05}/>
    </div>);
};
return LetterDropPhysics;
}
