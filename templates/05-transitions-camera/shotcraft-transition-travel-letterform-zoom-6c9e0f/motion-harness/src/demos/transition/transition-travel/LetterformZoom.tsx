import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React, { useId } from 'react';
import { EASE, FONT, Grain, bezier, mix, ramp } from '../../_fixtures/Polish';
import { LOOKS, alpha, springAt, type } from '../../_fixtures/Look';
import { BRAND, ShotcraftMark } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const LETTERFORM_ZOOM_DURATION = 150;
const L = LOOKS.ember;
const WORD = 'EDITS';
const FS = 560;
const BASELINE = 712;
const ORIGIN = { x: 973, y: 515 };
const ZOOM_MAX = 30;
const PUSH0 = 34;
const PUSH1 = 86;
const PAGE_ZOOM = 0.08;
const GHOSTS = [
    { lag: 3.2, a: 0.12 },
    { lag: 2.4, a: 0.16 },
    { lag: 1.6, a: 0.22 },
    { lag: 0.8, a: 0.3 },
];
const pushCurve = bezier(0.6, 0, 0.85, 0.5);
const plateScale = (f: number) => {
    const creep = 1 + 0.03 * ramp(f, 0, 26, EASE.smooth);
    const inhale = 1 - 0.02 * ramp(f, 26, 8, EASE.smooth) * (1 - ramp(f, PUSH0, 8, EASE.out));
    const u = ramp(f, PUSH0, PUSH1 - PUSH0, pushCurve);
    return creep * inhale * Math.pow(ZOOM_MAX, u);
};
const pageScale = (f: number) => {
    const u = ramp(f, PUSH0, PUSH1 - PUSH0, pushCurve);
    const P = f <= PUSH1 ? 0.7 * u : 0.7 + 0.3 * ramp(f, PUSH1, 30, EASE.out);
    return 1 + PAGE_ZOOM * P;
};
const titleFont: React.CSSProperties = { fontFamily: FONT.sans, fontWeight: 900, fontSize: FS, letterSpacing: '-0.02em' };
const SHOTS = [
    { code: 'sh01', name: 'Invisible cut', f: 110 },
    { code: 'sh02', name: 'Letterform zoom', f: 150 },
    { code: 'sh03', name: 'Light leak burn', f: 130 },
    { code: 'sh04', name: 'Versus slam', f: 105 },
];
const INK = '#1c0a02';
const REVEAL0 = 64;
const REVEAL_DUR = 26;
const NextPage: React.FC<{
    frame: number;
}> = ({ frame }) => {
    const reveal = ramp(frame, REVEAL0, REVEAL_DUR, EASE.out);
    const defocus = 18 * (1 - reveal);
    const count = Math.round(12 * ramp(frame, 96, 30, EASE.snappy));
    const live = springAt(frame, 124, { damping: 15, stiffness: 240 });
    return (<AbsoluteFill style={{ overflow: 'hidden' }}>
      
      <AbsoluteFill style={{ background: 'linear-gradient(128deg, #ffcf5a 0%, #ff9a3c 34%, #ff6b2c 62%, #c2370e 100%)' }}/>
      <AbsoluteFill style={{ background: 'radial-gradient(circle 520px at 1450px 540px, rgba(255,236,170,0.75) 0%, rgba(255,200,110,0.25) 45%, rgba(255,160,80,0) 72%)' }}/>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 60% at 20% 100%, rgba(120,20,0,0.35) 0%, rgba(120,20,0,0) 70%)' }}/>
      
      <AbsoluteFill style={{
            opacity: 1 - reveal,
            background: 'radial-gradient(ellipse 380px 340px at 1390px 580px, rgba(255,246,228,0.55) 0%, rgba(255,240,220,0) 100%), ' +
                'radial-gradient(ellipse 520px 260px at 560px 500px, rgba(110,25,0,0.22) 0%, rgba(110,25,0,0) 100%)',
        }}/>

      
      {reveal > 0 && (<AbsoluteFill style={{ opacity: reveal, filter: defocus > 0.05 ? `blur(${defocus.toFixed(2)}px)` : undefined }}>
      
      <div style={{ position: 'absolute', left: 200, right: 230, top: 122, display: 'flex', alignItems: 'center', color: INK }}>
        
        <div style={{ width: 46, height: 46, borderRadius: 13, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ShotcraftMark size={34} tone="dark"/>
        </div>
        <div style={{ fontFamily: BRAND.font, fontSize: 34, fontWeight: 700, letterSpacing: '0.03em', marginLeft: 16 }}>{BRAND.name}</div>
        <div style={{ flex: 1 }}/>
        {['Shots', 'Workbench', 'Gallery'].map((s) => (<div key={s} style={{ ...type(28, 550), marginLeft: 48, opacity: 0.72 }}>{s}</div>))}
        <div style={{ ...type(28, 650), marginLeft: 48, padding: '14px 28px', borderRadius: 999, background: INK, color: '#ffe7c4' }}>{values.copy1}</div>
      </div>

      
      <div style={{ position: 'absolute', left: 200, top: 312, width: 860, color: INK }}>
        <div style={{ ...type(26, 750, { caps: true }), letterSpacing: '0.2em', opacity: 0.62 }}>{values.copy2}</div>
        <div style={{ ...type(140, 820), letterSpacing: '-0.05em', lineHeight: 0.92, marginTop: 30 }}>{values.copy3}<br />{values.copy4}</div>
        <div style={{ ...type(40, 480), lineHeight: 1.3, marginTop: 40, opacity: 0.78, width: 720 }}>{values.copy5}</div>
      </div>

      
      <div style={{
                position: 'absolute', left: 1070, top: 282, width: 640, height: 600, borderRadius: 32,
                background: 'linear-gradient(180deg, rgba(255,250,242,0.94) 0%, rgba(255,240,224,0.88) 100%)',
                border: `1px solid ${alpha('#ffffff', 0.7)}`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 14px rgba(110,30,0,0.18), 0 50px 100px -24px rgba(120,30,0,0.45)`,
                padding: '40px 48px', boxSizing: 'border-box', color: INK,
            }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ ...type(26, 500, { mono: true }), color: alpha(INK, 0.55) }}>{values.copy6}</div>
          <div style={{ flex: 1 }}/>
          <div style={{
                ...type(22, 750, { caps: true }), letterSpacing: '0.16em', padding: '8px 16px', borderRadius: 999,
                background: INK, color: '#ffd46a', display: 'flex', alignItems: 'center', gap: 10,
                transform: `scale(${mix(0.6, 1, live).toFixed(4)})`, opacity: Math.min(1, live * 1.5),
            }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: '#ffb02e', boxShadow: '0 0 10px #ffb02e' }}/>{values.copy7}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 34 }}>
          <div style={{ ...type(132, 820), letterSpacing: '-0.05em', width: 168, textAlign: 'right' }}>{count}</div>
          <div style={{ ...type(60, 650), color: alpha(INK, 0.32), marginLeft: 14 }}>/12</div>
          <div style={{ ...type(32, 520), color: alpha(INK, 0.6), marginLeft: 22 }}>{values.copy8}</div>
        </div>
        <div style={{ marginTop: 34 }}>
          {SHOTS.map((r, i) => {
                const fill = ramp(frame, 100 + [0, 4, 10, 18][i], 22, EASE.snappy);
                const on = fill > 0.02;
                return (<div key={r.code} style={{ marginTop: i ? 22 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <div style={{ ...type(30, 650) }}>{r.name}</div>
                  <div style={{ ...type(22, 500, { mono: true }), color: alpha(INK, 0.4), marginLeft: 14 }}>{r.code}</div>
                  <div style={{ flex: 1 }}/>
                  <div style={{ ...type(30, 600, { mono: true }), color: alpha(INK, on ? 0.9 : 0.3) }}>{on ? `${r.f}f` : '—'}</div>
                </div>
                <div style={{ marginTop: 10, height: 6, borderRadius: 3, background: alpha(INK, 0.08), overflow: 'hidden' }}>
                  <div style={{ width: `${(fill * (r.f / 1.6)).toFixed(2)}%`, height: '100%', borderRadius: 3, background: `linear-gradient(90deg, ${L.accent}, #ffb02e)` }}/>
                </div>
              </div>);
            })}
        </div>
      </div>
      </AbsoluteFill>)}
      <Grain opacity={0.05}/>
    </AbsoluteFill>);
};
const Plate: React.FC<{
    scale: number;
    id: string;
    ghost?: boolean;
    blur?: number;
    intro?: number;
}> = ({ scale, id, ghost, blur = 0, intro = 1 }) => {
    const k = 1 / scale;
    return (<div style={{
            position: 'absolute', inset: 0, transform: `scale(${scale.toFixed(5)})`, transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
            filter: blur > 0.05 ? `blur(${(blur * k).toFixed(3)}px)` : undefined,
        }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <defs>
          <radialGradient id={`${id}g`} cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#2a1810"/>
            <stop offset="45%" stopColor="#150b07"/>
            <stop offset="100%" stopColor="#080403"/>
          </radialGradient>
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-200} y={-200} width={2320} height={1480}>
            <rect x={-200} y={-200} width={2320} height={1480} fill="#fff"/>
            <text x={960} y={BASELINE} textAnchor="middle" fill="#000" style={titleFont}>{WORD}</text>
          </mask>
          {!ghost && (<filter id={`${id}f`} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation={(16 * k).toFixed(3)}/>
            </filter>)}
        </defs>
        <g mask={`url(#${id}m)`}>
          <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}g)`}/>
          {!ghost && (<>
              
              <text x={960} y={BASELINE} textAnchor="middle" fill="none" stroke={L.accent} strokeWidth={22 * k} opacity={0.55} filter={`url(#${id}f)`} style={titleFont}>{WORD}</text>
              
              <text x={960} y={BASELINE} textAnchor="middle" fill="none" stroke="#ffd9b0" strokeWidth={3 * k} opacity={0.5} style={titleFont}>{WORD}</text>
            </>)}
        </g>
      </svg>
      {!ghost && (<>
          <div style={{
                position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', color: L.accent,
                ...type(30, 750, { caps: true }), letterSpacing: `${mix(0.8, 0.42, intro).toFixed(3)}em`, opacity: intro,
            }}>{values.copy9}</div>
          <div style={{
                position: 'absolute', left: 0, right: 0, top: 790, textAlign: 'center', color: L.ink2, ...type(44, 480),
                opacity: intro, transform: `translateY(${((1 - intro) * 24).toFixed(2)}px)`,
            }}>{values.copy10}</div>
        </>)}
    </div>);
};
const LetterformZoom: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const id = `lfz${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
    const s = plateScale(frame);
    const u = ramp(frame, PUSH0, PUSH1 - PUSH0, pushCurve);
    const plateOpacity = 1 - ramp(s, 14, 12, EASE.linear);
    const blur = 20 * ramp(u, 0.35, 0.65, EASE.swift);
    const ghostK = ramp(u, 0.5, 0.2, EASE.out) * plateOpacity;
    const intro = ramp(frame, 2, 16, EASE.snappy);
    const expo = 1 + 0.12 * ramp(frame, 76, 8, EASE.out) * (1 - ramp(frame, 86, 14, EASE.smooth));
    const ps = pageScale(frame);
    const drift = 28 * (1 - ramp(frame, 0, 100, EASE.smooth));
    return (<AbsoluteFill style={{ background: L.bg[2], overflow: 'hidden' }}>
      <div style={{
            position: 'absolute', inset: 0, transform: `translateX(${drift.toFixed(2)}px) scale(${ps.toFixed(5)})`, transformOrigin: `${ORIGIN.x}px ${ORIGIN.y}px`,
            filter: expo > 1.002 ? `brightness(${expo.toFixed(3)})` : undefined,
        }}>
        <NextPage frame={frame}/>
      </div>

      {plateOpacity > 0 && (<div style={{ position: 'absolute', inset: 0, opacity: plateOpacity }}>
          
          {ghostK > 0.01 && GHOSTS.map((g, i) => (<div key={i} style={{ position: 'absolute', inset: 0, opacity: g.a * ghostK }}>
              <Plate scale={plateScale(frame - g.lag)} id={`${id}g${i}`} ghost blur={blur}/>
            </div>))}
          <div style={{ position: 'absolute', inset: 0 }}>
            <Plate scale={s} id={id} blur={blur} intro={intro}/>
          </div>
        </div>)}
      
      {plateOpacity > 0 && <Grain opacity={0.08 * plateOpacity} blend="soft-light"/>}
    </AbsoluteFill>);
};
return LetterformZoom;
}
