import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { DesignStage, E, lerp, rand, seg, useT } from '../../_fixtures/Motion';
export function makeScene(values:Record<string,string>){
const RESEARCH_CARD_STACK_SCROLL_DURATION = 144;
const ORANGE = '#FF6A1F';
const ORANGE_SOFT = '#FF8A44';
const INK = '#1A1A1A';
const FONT = '-apple-system,system-ui,"SF Pro Text","PingFang SC",var(--cjk-font), sans-serif';
const W = 480;
const H = 270;
const F = 144;
const PER = 12;
const GAP = 30;
const XOFF = 9;
const LW = 420;
const LH = 250;
const S = Math.min(W / LW, H / LH);
const TITLES = [
    values.copy1,
    values.copy2,
    values.copy3,
    values.copy4,
    values.copy5,
    values.copy6,
    values.copy7,
    values.copy8,
    values.copy9,
    values.copy10,
    'Fast Approximate Re-Ranking at Query Time',
    'Signal Propagation in Deep Residual Agents',
    'A Note on Deterministic Replay of Motion',
];
const CW = 296;
const CH = 96;
const ResearchCardStackScroll: React.FC = () => {
    const t = useT();
    const f = t * F;
    const focus = Math.floor(f / PER);
    return (<DesignStage bg="#FAFAFA">
      
      <div style={{
            position: 'absolute',
            inset: -40,
            backgroundImage: 'linear-gradient(rgba(0,0,0,.055) 1px,transparent 1px)',
            backgroundSize: '100% 24px',
            transform: `translateY(${((f / PER) * GAP * S) % 24}px)`,
        }}/>
      
      <div style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: 0,
            height: 0,
            transformOrigin: '0 0',
            transform: `scale(${S})`,
        }}>
        {TITLES.map((tt, i) => {
            const e = f - i * PER;
            const p = seg(Math.max(0, Math.min(1, (e + 6) / 6)), 0, 1, E.outCubic);
            const drift = (Math.max(0, e) / PER) * GAP;
            const squash = e >= 0 && e < 1.6 ? 0.97 : 1;
            const y = lerp(p, -40, 0) + drift;
            const x = (Math.max(0, e) / PER) * XOFF;
            const depth = Math.min(1, drift / (GAP * 3));
            const opacity = e < -6 ? 0 : Math.min(1, (e + 6) / 2) * (1 - Math.max(0, (drift - GAP * 3.2) / (GAP * 1.6)));
            return (<div key={i} style={{
                    position: 'absolute',
                    left: -CW / 2,
                    top: -CH / 2 - 14,
                    width: CW,
                    height: CH,
                    background: INK,
                    borderRadius: 11,
                    overflow: 'hidden',
                    fontFamily: FONT,
                    zIndex: i,
                    opacity,
                    boxShadow: '0 14px 34px rgba(0,0,0,.22)',
                    border: '1px solid #2A2A2A',
                    boxSizing: 'border-box',
                    transform: `translate(${x}px,${y}px) scale(${lerp(p, 0.94, 1)},${lerp(p, 0.94, 1) * squash})`,
                    filter: `blur(${(depth * 4).toFixed(2)}px) brightness(${(1 - depth * 0.25).toFixed(3)})`,
                }}>
              
              <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: 3,
                    height: '100%',
                    background: i % 4 === 1 ? ORANGE : '#2E2E2E',
                }}/>
              
              <div style={{
                    position: 'absolute',
                    left: 14,
                    top: 11,
                    width: 264,
                    font: `650 9.5px/1.35 ${FONT}`,
                    color: '#F0F0F0',
                }}>
                {tt}
              </div>
              
              <div style={{ position: 'absolute', left: 14, top: 40, width: 266, opacity: i === focus ? 1 : 0 }}>
                <div style={{ font: `500 8px/1 ${FONT}`, color: ORANGE_SOFT, letterSpacing: '.3px' }}>
                  {`A. Author, B. Writer, C. Reader · preprint:24${10 + i}.0${i % 9}${i % 7}`}
                </div>
                {[0, 1, 2, 3].map((k) => (<div key={k} style={{
                        marginTop: k ? 5 : 9,
                        width: `${100 - k * 11 - rand(i * 5 + k) * 12}%`,
                        height: 4,
                        borderRadius: 2,
                        background: '#3A3A3A',
                    }}/>))}
              </div>
            </div>);
        })}
      </div>
    </DesignStage>);
};
return ResearchCardStackScroll;
}
