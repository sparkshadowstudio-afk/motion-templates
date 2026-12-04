import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { EASE, FONT, SpeedBlur, mix, ramp } from '../../_fixtures/Polish';
import { LOOKS, Stage, TextReveal, alpha, glow, springAt, type } from '../../_fixtures/Look';
import { BRAND, PITCH } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const BRACE_EXPAND_DURATION = 120;
const L = LOOKS.midnight;
const CY = 520;
const HALF = 676;
const BRACE_FS = 300;
const BRACE_INNER = 64;
const TITLE = BRAND.name;
const TITLE_FS = 164;
const APPEAR = 6;
const EXPAND = 14;
const expandAt = (f: number) => (f < EXPAND ? 0 : springAt(f, EXPAND, { damping: 14, stiffness: 130 }));
const braceX = (f: number) => {
    const ex = expandAt(f);
    return (HALF - BRACE_INNER) * ex * mix(0.4, 1, ex);
};
const Brace: React.FC<{
    ch: string;
    x: number;
    sc: number;
    v: number;
    glowK: number;
}> = ({ ch, x, sc, v, glowK }) => (<SpeedBlur vx={v} amount={0.22} max={16}>
    <div style={{
        position: 'absolute', left: 960 + x, top: CY, transform: `translate(-50%, -52%) scale(${sc.toFixed(4)})`,
        fontFamily: FONT.mono, fontSize: BRACE_FS, fontWeight: 500, lineHeight: 1, color: L.accent,
        textShadow: glow(L.accent, 0.5 + 0.5 * glowK),
    }}>{ch}</div>
  </SpeedBlur>);
const BraceExpand: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const on = frame >= APPEAR;
    const ex = expandAt(frame);
    const sc = mix(0.4, 1, ex);
    const x = braceX(frame);
    const v = braceX(frame + 0.5) - braceX(frame - 0.5);
    const clipW = Math.max(0, 2 * x);
    const bx = x + BRACE_INNER * sc;
    const feather = Math.min(14, clipW / 4);
    const mask = `linear-gradient(90deg, transparent 0px, #000 ${feather}px, #000 calc(100% - ${feather}px), transparent 100%)`;
    const relax = ramp(frame, 40, 24, EASE.smooth);
    const ls = mix(-0.05, -0.03, relax);
    const glowK = Math.min(1, ex) * (1 - ramp(frame, 34, 30, EASE.out));
    const caretOn = !on && Math.floor(frame / 3) % 2 === 0;
    const cam = 1 + 0.012 * ramp(frame, 70, 50, EASE.smooth);
    return (<AbsoluteFill style={{ background: L.bg[1], overflow: 'hidden' }}>
      <Stage look={L} keyLight={{ x: 0.5, y: 0.02 }} fill={null} horizon={0.66} breathe={0.4}>
        
        <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `radial-gradient(circle, ${alpha('#a9bcff', 0.16)} 1.4px, transparent 1.8px)`,
            backgroundSize: '32px 32px', backgroundPosition: '16px 8px',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 55% at 50% 48%, #000 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
            maskImage: 'radial-gradient(ellipse 60% 55% at 50% 48%, #000 0%, rgba(0,0,0,0.35) 55%, transparent 85%)',
        }}/>
        
        <div style={{
            position: 'absolute', left: 960 - (x + 120), width: 2 * (x + 120), top: CY + 150, height: 90,
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${alpha(L.accent, 0.22 * Math.min(1, ex))} 0%, ${alpha(L.accent, 0)} 70%)`,
        }}/>
      </Stage>

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${cam.toFixed(5)})`, transformOrigin: `50% ${CY}px` }}>
        
        <div style={{
            position: 'absolute', left: 0, right: 0, top: CY - 248, textAlign: 'center', color: L.accent2,
            ...type(32, 500, { mono: true }), letterSpacing: `${mix(0.5, 0.08, ramp(frame, 44, 20, EASE.snappy)).toFixed(3)}em`,
            opacity: ramp(frame, 44, 14, EASE.out),
        }}>{values.copy1}</div>

        
        {on && (<div style={{
                position: 'absolute', left: 960 - clipW / 2, width: clipW, top: CY - 110, height: 220, overflow: 'hidden',
                WebkitMaskImage: mask, maskImage: mask,
            }}>
            <div style={{
                position: 'absolute', left: clipW / 2, top: 110, transform: `translate(-50%, -54%) scale(${sc.toFixed(4)})`,
                fontFamily: FONT.sans, fontSize: TITLE_FS, fontWeight: 800, letterSpacing: `${ls.toFixed(4)}em`, lineHeight: 1,
                whiteSpace: 'nowrap',
                backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #e8eeff 55%, #a9b9e8 100%)',
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', paddingBottom: 8,
            }}>{TITLE}</div>
          </div>)}

        {on && <Brace ch="{" x={-bx} sc={sc} v={-v} glowK={glowK}/>}
        {on && <Brace ch="}" x={bx} sc={sc} v={v} glowK={glowK}/>}

        
        {caretOn && (<div style={{
                position: 'absolute', left: 960 - 4, top: CY - 60, width: 8, height: 120, borderRadius: 2,
                background: L.accent, boxShadow: glow(L.accent, 0.6),
            }}/>)}

        
        <div style={{ position: 'absolute', left: 0, right: 0, top: CY + 170, textAlign: 'center', color: L.ink2, ...type(44, 450) }}>
          <TextReveal text={PITCH.en.motto} by="word" variant="blur" start={54} each={16} gap={3}/>
        </div>
      </div>
    </AbsoluteFill>);
};
return BraceExpand;
}
