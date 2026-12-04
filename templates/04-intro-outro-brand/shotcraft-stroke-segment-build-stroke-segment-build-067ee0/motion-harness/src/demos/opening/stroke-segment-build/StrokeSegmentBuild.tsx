import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { interpolate } from 'remotion';
import { EASE, FONT, ramp } from '../../_fixtures/Polish';
import { LOOKS, Stage, alpha, stagger } from '../../_fixtures/Look';
import { BRAND } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const STROKE_SEGMENT_BUILD_DURATION = 165;
const L = LOOKS.aurora;
const TUBE = '#ff5cab';
const GLOW = L.accent2;
const CORE = '#fff2f8';
const LW = 260;
const LH = 400;
const ADV = LW + 70;
const WORD_W = ADV * 3 + LW;
const OX = (1920 - WORD_W) / 2;
const OY = 190;
const SW = 30;
type Seg = {
    d: string;
    key?: boolean;
};
const at = (k: number) => (x: number) => x + ADV * k;
const S = at(0);
const H = at(1);
const I = at(2);
const P = at(3);
const SEGS: Seg[] = [
    { d: `M ${S(228)} 92 C ${S(214)} 44 ${S(176)} 20 ${S(130)} 20` },
    { d: `M ${S(130)} 20 C ${S(72)} 20 ${S(34)} 54 ${S(34)} 104` },
    { d: `M ${S(34)} 104 C ${S(34)} 156 ${S(78)} 178 ${S(130)} 196` },
    { d: `M ${S(130)} 196 C ${S(186)} 214 ${S(228)} 240 ${S(228)} 296`, key: true },
    { d: `M ${S(228)} 296 C ${S(228)} 348 ${S(186)} 380 ${S(130)} 380` },
    { d: `M ${S(130)} 380 C ${S(80)} 380 ${S(42)} 356 ${S(30)} 306` },
    { d: `M ${H(34)} 20 L ${H(34)} 196` },
    { d: `M ${H(34)} 204 L ${H(34)} 380` },
    { d: `M ${H(226)} 20 L ${H(226)} 380` },
    { d: `M ${H(58)} 200 L ${H(202)} 200`, key: true },
    { d: `M ${I(130)} 20 L ${I(130)} 196` },
    { d: `M ${I(130)} 204 L ${I(130)} 380` },
    { d: `M ${P(34)} 20 L ${P(34)} 196` },
    { d: `M ${P(34)} 204 L ${P(34)} 380` },
    { d: `M ${P(58)} 20 L ${P(140)} 20 C ${P(196)} 20 ${P(228)} 56 ${P(228)} 108` },
    { d: `M ${P(228)} 108 C ${P(228)} 160 ${P(196)} 196 ${P(140)} 196 L ${P(58)} 196`, key: true },
];
const ORDER = [14, 5, 8, 10, 0, 13, 6, 1, 11, 4, 12, 7, 2, 3, 9, 15];
const FIRST = 12;
const SPAN = 60;
const KEY_AT = [86, 93, 99];
const STRIKE = 7;
const REVEAL = KEY_AT[2] + 6;
const startOf = (rank: number) => (rank < 13 ? FIRST + stagger(rank, 13, SPAN, EASE.out) : KEY_AT[rank - 13]);
const strike = (f: number, s: number) => interpolate(f, [s, s + 1, s + 2, s + 3, s + 4, s + 5, s + STRIKE], [0, 1, 0.12, 0.95, 0.4, 1, 0.58], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
const hum = (f: number, i: number) => 1 + 0.035 * Math.sin(f * 0.9 + i * 2.3) * Math.sin(f * 0.37 + i);
const Sign: React.FC<{
    frame: number;
    surge: number;
    reveal: number;
    idPrefix: string;
}> = ({ frame, surge, reveal, idPrefix }) => {
    const lit = SEGS.map((seg, i) => {
        const s = startOf(ORDER.indexOf(i));
        if (frame < s)
            return null;
        const b = strike(frame, s);
        const settled = frame >= s + STRIKE;
        const level = settled ? 0.58 + 0.42 * reveal : b;
        return { i, d: seg.d, b: level * (settled ? hum(frame, i) : 1) * (1 + 0.25 * surge) };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
    const dash = { pathLength: 1, strokeDasharray: '0.92 1', strokeDashoffset: -0.04 } as const;
    return (<svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
      <defs>
        <filter id={`${idPrefix}w`} x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="22"/></filter>
        <filter id={`${idPrefix}n`} x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>
      <g transform={`translate(${OX} ${OY})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        
        <g filter={`url(#${idPrefix}w)`}>
          {lit.map((g) => <path key={g.i} d={g.d} stroke={GLOW} strokeWidth={SW + 46} opacity={Math.min(1, 0.4 * g.b + 0.4 * surge)} {...dash}/>)}
        </g>
        
        <g filter={`url(#${idPrefix}n)`}>
          {lit.map((g) => <path key={g.i} d={g.d} stroke={TUBE} strokeWidth={SW + 12} opacity={Math.min(1, 0.75 * g.b)} {...dash}/>)}
        </g>
        
        {lit.map((g) => <path key={g.i} d={g.d} stroke={TUBE} strokeWidth={SW} opacity={Math.min(1, 0.35 + 0.65 * g.b)} {...dash}/>)}
        {lit.map((g) => <path key={g.i} d={g.d} stroke={CORE} strokeWidth={SW * 0.32} opacity={Math.min(1, g.b)} {...dash}/>)}
      </g>
    </svg>);
};
const StrokeSegmentBuild: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const litCount = ORDER.reduce((n, _, rank) => n + (frame >= startOf(rank) + 1 ? 1 : 0), 0);
    const reveal = ramp(frame, REVEAL, 8, EASE.snappy);
    const surge = interpolate(frame, [REVEAL, REVEAL + 3, REVEAL + 22], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out });
    const pulse = 1 + 0.02 * surge;
    const ambient = 0.12 + 0.5 * (litCount / SEGS.length) + 0.35 * reveal + 0.3 * surge;
    const push = 1 + 0.035 * ramp(frame, 0, STROKE_SEGMENT_BUILD_DURATION, EASE.smooth);
    const kicker = ramp(frame, REVEAL + 8, 16, EASE.out);
    const FLOOR = 780;
    return (<AbsoluteFill style={{ background: L.bg[2] }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: '50% 45%' }}>
        <Stage look={L} keyLight={{ x: 0.5, y: 0.0 }} fill={null} intensity={0.35} vignette={0.7}>
          
          <div style={{
            position: 'absolute', left: 160, top: -40, width: 1600, height: 960, opacity: Math.min(1, ambient),
            background: `radial-gradient(ellipse 50% 46% at 50% 46%, ${alpha(GLOW, 0.28)} 0%, ${alpha(L.light, 0.12)} 45%, ${alpha(L.light, 0)} 72%)`,
        }}/>
          
          <div style={{ position: 'absolute', left: 0, right: 0, top: FLOOR, bottom: 0, background: `linear-gradient(180deg, ${alpha('#05030a', 0.55)} 0%, ${alpha('#05030a', 0.85)} 100%)` }}/>
          <div style={{
            position: 'absolute', left: 260, width: 1400, top: FLOOR - 40, height: 120, opacity: Math.min(1, ambient * 0.9),
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha(GLOW, 0.3)} 0%, ${alpha(GLOW, 0)} 70%)`,
        }}/>
        </Stage>

        
        <div style={{
            position: 'absolute', inset: 0, transform: `translateY(${2 * FLOOR}px) scaleY(-1)`, transformOrigin: '0 0', opacity: 0.42,
            filter: 'blur(5px)',
            WebkitMaskImage: `linear-gradient(180deg, transparent ${FLOOR - 340}px, rgba(0,0,0,0.9) ${FLOOR - 40}px, #000 ${FLOOR - 1}px, transparent ${FLOOR}px)`,
        }}>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${pulse})`, transformOrigin: `960px ${OY + LH / 2}px` }}>
            <Sign frame={frame} surge={surge} reveal={reveal} idPrefix="ssbr"/>
          </div>
        </div>

        
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${pulse})`, transformOrigin: `960px ${OY + LH / 2}px` }}>
          <Sign frame={frame} surge={surge} reveal={reveal} idPrefix="ssb"/>
        </div>

        
        <div style={{
            position: 'absolute', left: 0, right: 0, top: OY + LH + 62, textAlign: 'center', fontFamily: FONT.sans,
            fontSize: 32, fontWeight: 600, letterSpacing: '0.34em', color: L.ink2, opacity: kicker,
            transform: `translateY(${((1 - kicker) * 14).toFixed(2)}px)`,
        }}>
          
          <span style={{ fontFamily: BRAND.font, fontWeight: 700, letterSpacing: '0.06em', color: L.ink }}>{BRAND.name}</span>
          <span style={{ color: TUBE, margin: '0 0.5em 0 0.8em' }}>●</span>{values.copy1}</div>
      </AbsoluteFill>
    </AbsoluteFill>);
};
return StrokeSegmentBuild;
}
