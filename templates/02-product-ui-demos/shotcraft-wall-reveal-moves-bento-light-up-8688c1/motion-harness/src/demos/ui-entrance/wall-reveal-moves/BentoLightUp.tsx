import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { Card } from '../../_fixtures/Fixtures';
import { BRAND, PITCH, ShotcraftMark } from '../../_fixtures/Brand';
import { Backdrop, FONT, Grain } from '../../_fixtures/Polish';
export function makeScene(values:Record<string,string>){
const BENTO_LIGHT_UP_DURATION = 150;
const AMBER = values.accent;
const FIRST = 20;
const GAP = 12;
const CELL_H = 330;
const GUT = 44;
const U = 480;
const ROW_W = U * 3 + GUT * 2;
const LEFT = (1920 - ROW_W) / 2;
const TOP = (1080 - (CELL_H * 2 + GUT)) / 2 + 44;
const WIDTHS = [
    [1.25, 0.875, 0.875],
    [0.875, 0.875, 1.25],
];
const CELLS = WIDTHS.flatMap((row, r) => {
    let x = LEFT;
    return row.map((k) => {
        const w = k * U;
        const c = { x, y: TOP + r * (CELL_H + GUT), w };
        x += w + GUT;
        return c;
    });
});
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const Cell: React.FC<{
    i: number;
    frame: number;
}> = ({ i, frame }) => {
    const start = FIRST + i * GAP;
    const { x, y, w } = CELLS[i];
    const draw = interpolate(frame, [start, start + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const strokeFade = interpolate(frame, [start + 12, start + 26], [1, 0.4], { ...clamp, easing: Easing.out(Easing.quad) });
    const ring = interpolate(frame, [start + 2, start + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const lit = interpolate(frame, [start + 6, start + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const rise = interpolate(frame, [start + 6, start + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.4, 0.5, 1) });
    const opacity = 0.18 + 0.82 * lit;
    const ty = 20 * (1 - rise);
    const jitter = Math.abs((Math.sin(i * 127.3) * 43758.5453) % 1);
    const pulse = lit * (1 - lit) * 4;
    const head = 100 * draw;
    const TAIL = 22;
    return (<div style={{ position: 'absolute', left: x, top: y, width: w, height: CELL_H }}>
      
      <div style={{ opacity, transform: `translateY(${ty.toFixed(2)}px)`, borderRadius: 14 }}>
        <Card w={w} h={CELL_H} seed={i + 1} tone="dark"/>
        
        <div style={{
            position: 'absolute', inset: 0, borderRadius: 14, pointerEvents: 'none',
            background: `radial-gradient(90% 70% at 50% 0%, rgba(232,180,94,${(0.16 * pulse * (0.8 + jitter * 0.4)).toFixed(3)}), rgba(232,180,94,0) 70%)`,
        }}/>
      </div>
      
      {draw > 0 && (<svg width={w} height={CELL_H} viewBox={`0 0 ${w} ${CELL_H}`} style={{ position: 'absolute', left: 0, top: ty, overflow: 'visible' }}>
          <defs>
            <filter id={`blu-glow-${i}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={4 + jitter * 2}/>
            </filter>
          </defs>
          
          <rect x={0.75} y={0.75} width={w - 1.5} height={CELL_H - 1.5} rx={14} fill="none" stroke={AMBER} strokeWidth={1.5} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - draw)} opacity={ring * strokeFade}/>
          
          {[0, 1].map((k) => (<rect key={k} x={1.5} y={1.5} width={w - 3} height={CELL_H - 3} rx={14} fill="none" stroke={k ? '#ffe3ae' : AMBER} strokeWidth={k ? 2.5 : 6} strokeLinecap="round" pathLength={100} strokeDasharray={`${TAIL} ${100 - TAIL}`} strokeDashoffset={TAIL - head} opacity={(1 - interpolate(frame, [start + 8, start + 16], [0, 1], clamp)) * (k ? 1 : 0.8)} filter={k ? undefined : `url(#blu-glow-${i})`}/>))}
        </svg>)}
    </div>);
};
const BentoLightUp: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const push = interpolate(frame, [96, 121], [1, 1.04], { ...clamp, easing: Easing.bezier(0.33, 0, 0.2, 1) });
    const titleLit = interpolate(frame, [FIRST, FIRST + 20], [0.25, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const allLit = interpolate(frame, [FIRST + 5 * GAP + 6, FIRST + 5 * GAP + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    return (<AbsoluteFill style={{ overflow: 'hidden' }}>
      <Backdrop tone="dark" light={{ x: 0.5, y: 0.1 }} accent={AMBER} grain={0} vignette={0.55}/>
      <AbsoluteFill style={{
            background: 'radial-gradient(ellipse 50% 40% at 50% 62%, rgba(232,180,94,0.10), rgba(232,180,94,0) 70%)',
            opacity: 0.3 + 0.7 * allLit,
        }}/>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${push.toFixed(5)})`, transformOrigin: '960px 540px' }}>
        <div style={{ position: 'absolute', left: LEFT, top: TOP - 132, fontFamily: FONT.sans, opacity: titleLit }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, height: 18 }}>
            <ShotcraftMark size={24} tone="dark"/>
            <span style={{ fontFamily: BRAND.font, fontSize: 17, fontWeight: 700, letterSpacing: '0.03em', color: AMBER, opacity: 0.9, lineHeight: 1 }}>{BRAND.name}</span>
          </div>
          <div style={{ marginTop: 10, fontSize: 56, fontWeight: 700, letterSpacing: '-0.03em', color: '#f1efe9', lineHeight: 1 }}>
            {PITCH.en.taglines[2]}
          </div>
        </div>
        {CELLS.map((_, i) => (<Cell key={i} i={i} frame={frame}/>))}
      </div>
      <Grain opacity={0.08} blend="soft-light"/>
    </AbsoluteFill>);
};
return BentoLightUp;
}
