import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';
import { FONT, Grain, Vignette } from '../../_fixtures/Polish';
import { BRAND, PITCH, ShotcraftMark } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const LOGO_SHRINK_WORDMARK_LOCKUP_DURATION = 132;
const ACCENT = values.accent;
const WORDMARK = BRAND.name;
const ICON = 30;
const MARK = 32;
const WORD_W = 172;
const GAP = 9;
const SHIFT = -(ICON + GAP + WORD_W) / 2 + ICON / 2;
const ROW_LEFT = SHIFT + ICON / 2 + GAP;
const STAGGER = (0.7 - 0.46) / WORDMARK.length;
const DT = 1 / 131;
const arcPath = (cx: number, cy: number, r: number, a0: number, a1: number) => {
    const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
    const [x0, y0] = p(a0);
    const [x1, y1] = p(a1);
    const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${large} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`;
};
const Arcs: React.FC<{
    a0: number;
    a1: number;
    col: string;
    w: number;
    blur: number;
    opacity: number;
    stroke?: string;
}> = ({ a0, a1, col, w, blur, opacity, stroke, }) => (<g opacity={opacity}>
    {[
        [a0, a1],
        [a0 + 180, a1 + 180],
    ].map(([b0, b1], i) => (<path key={i} d={arcPath(15, 15, 10.5, b0, b1)} fill="none" stroke={stroke ?? col} strokeWidth={w} strokeLinecap="round" style={blur ? { filter: `blur(${blur}px)` } : undefined}/>))}
  </g>);
const scaleAt = (t: number) => {
    const k = seg(t, 0.02, 0.28, E.inOutCubic);
    const brake = Math.sin(seg(t, 0.26, 0.37) * Math.PI) * 0.06;
    return lerp(k, 5.4, 1) * (1 + brake);
};
const spinAt = (t: number) => -150 * seg(t, 0.0, 0.3, E.outCubic);
const LogoShrinkWordmarkLockup: React.FC = () => {
    const t = useT();
    const s = scaleAt(t);
    const spin = spinAt(t);
    const shift = seg(t, 0.34, 0.47, E.inOutCubic) * SHIFT;
    const heal = seg(t, 0.10, 0.28, E.inOutQuad);
    const markIn = seg(t, 0.24, 0.32, E.inOutQuad);
    const ds = Math.abs(scaleAt(t) - scaleAt(t - DT));
    const trail = Math.min(1, ds / 0.35);
    const wave = seg(t, 0.28, 0.46, E.outCubic);
    const haloR = lerp(seg(t, 0.02, 0.3, E.inOutCubic), 150, 34);
    const haloA = 0.5 - 0.32 * seg(t, 0.3, 0.5, E.outCubic);
    const icon = (sc: number, rot: number, opacity: number, ghost = false) => (<div style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: ICON,
            height: ICON,
            margin: `${-ICON / 2}px 0 0 ${-ICON / 2}px`,
            transform: `translateX(${shift}px) scale(${sc})`,
            opacity,
        }}>
      <svg viewBox="0 0 30 30" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', transform: `rotate(${rot}deg)` }}>
        
        <Arcs a0={-32} a1={122} col="rgba(118,96,255,.62)" w={6.5} blur={2.5} opacity={1 - heal}/>
        
        {!ghost && (<Arcs a0={-32} a1={122} col="#dfe9ff" w={3.4} blur={0} opacity={(1 - heal * 0.75) * (1 - markIn)} stroke={heal > 0.5 ? '#fff' : '#dfe9ff'}/>)}
        
        {!ghost && <circle cx={15} cy={15} r={10.5} fill="none" stroke="#fff" strokeWidth={5.5} opacity={heal * (1 - markIn)}/>}
      </svg>
      
      {!ghost && markIn > 0 && (<ShotcraftMark size={MARK} tone="dark" style={{ position: 'absolute', left: (ICON - MARK) / 2, top: (ICON - MARK) / 2, opacity: markIn }}/>)}
    </div>);
    return (<AbsoluteFill>
    <DesignStage bg="#06070c" raster="zoom">
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #0d0f17 0%, #07080d 60%, #05060a 100%)' }}/>
        
        <div style={{
            position: 'absolute',
            left: `calc(50% + ${shift}px - ${haloR}px)`,
            top: `calc(50% - ${haloR}px)`,
            width: haloR * 2,
            height: haloR * 2,
            borderRadius: '50%',
            opacity: haloA,
            background: 'radial-gradient(circle, rgba(110,92,255,0.42) 0%, rgba(110,92,255,0.12) 38%, rgba(110,92,255,0) 70%)',
        }}/>
        
        {wave > 0 && wave < 1 && (<div style={{
                position: 'absolute',
                left: `calc(50% - ${lerp(wave, 16, 70)}px)`,
                top: `calc(50% - ${lerp(wave, 16, 70)}px)`,
                width: lerp(wave, 32, 140),
                height: lerp(wave, 32, 140),
                borderRadius: '50%',
                boxSizing: 'border-box',
                border: `${lerp(wave, 0.9, 0.25)}px solid rgba(214,220,255,${(0.55 * (1 - wave)).toFixed(3)})`,
                boxShadow: `0 0 ${lerp(wave, 4, 10)}px rgba(130,112,255,${(0.45 * (1 - wave)).toFixed(3)})`,
            }}/>)}
        
        {trail > 0.02 && icon(scaleAt(t - 2 * DT), spinAt(t - 2 * DT), 0.16 * trail, true)}
        {trail > 0.02 && icon(scaleAt(t - DT), spinAt(t - DT), 0.3 * trail, true)}
        
        {icon(s, spin, 1)}
        
        <div style={{
            position: 'absolute',
            left: `calc(50% + ${ROW_LEFT}px)`,
            top: '50%',
            height: ICON,
            marginTop: -ICON / 2,
            display: 'flex',
            alignItems: 'center',
            gap: 0,
        }}>
          {[...WORDMARK].map((ch, i) => {
            const lk = seg(t, 0.46 + i * STAGGER, 0.46 + i * STAGGER + 0.10, E.outCubic);
            return (<span key={i} style={{
                    color: '#f3f5fb',
                    font: `700 22px/1 ${BRAND.font}`,
                    letterSpacing: 0.66,
                    whiteSpace: 'pre',
                    opacity: lk,
                    transform: `translateX(${lerp(lk, 8, 0)}px)`,
                    filter: lk < 0.999 ? `blur(${lerp(lk, 2.5, 0).toFixed(2)}px)` : undefined,
                    textShadow: '0 0 12px rgba(150,140,255,0.18)',
                }}>
                {ch}
              </span>);
        })}
        </div>
        
        <div style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 'calc(50% + 34px)',
            textAlign: 'center',
            color: ACCENT,
            font: `600 12.5px/1 ${FONT.sans}`,
            letterSpacing: 2.6,
            opacity: seg(t, 0.72, 0.84, E.outQuad),
            transform: `translateY(${lerp(seg(t, 0.72, 0.86, E.outCubic), 3, 0)}px)`,
        }}>
          {PITCH.en.motto.toUpperCase()}
        </div>
      </div>
    </DesignStage>
    
    <Vignette strength={0.55} inner={0.4} color="#000000"/>
    <Grain opacity={0.07} blend="soft-light"/>
    </AbsoluteFill>);
};
return LogoShrinkWordmarkLockup;
}
