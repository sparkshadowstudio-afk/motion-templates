import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { interpolate, Easing } from 'remotion';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT as PFONT, ramp } from '../../_fixtures/Polish';
export function makeScene(values:Record<string,string>){
const SPLIT_TEXT_STAGGER_DURATION = 130;
const TEXT = 'FRAME MOTION.';
const START = 12;
const RISE = 14;
const SETTLE = 6;
const OVERSHOOT = -10;
const FONT = 136;
const LINE_H = 1.05;
const charY = (f: number, idx: number): number => {
    const t0 = START + idx * 2;
    if (f < t0 + RISE) {
        return interpolate(f, [t0, t0 + RISE], [115, OVERSHOOT], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
        });
    }
    return interpolate(f, [t0 + RISE, t0 + RISE + SETTLE], [OVERSHOOT, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.quad),
    });
};
const SplitTextStagger: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const chars = TEXT.split('');
    const lineW = ramp(frame, START, 30, EASE.snappy) * 100;
    return (<div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <Backdrop tone="light" light={{ x: 0.42, y: 0.3 }} accent={values.accent} grain={0.045} vignette={0.12}/>
      <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
        
        <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ display: 'flex' }}>
            {chars.map((c, i) => {
            const y = charY(frame, i);
            const vy = Math.abs(charY(frame + 0.5, i) - charY(frame - 0.5, i)) * FONT * LINE_H * 0.01;
            const blur = Math.min(10, vy * 0.32);
            const id = `sts-vb-${i}`;
            return (<div key={i} style={{
                    overflow: 'hidden',
                    height: FONT * 1.35,
                    display: 'flex',
                    alignItems: 'flex-end',
                }}>
                  {blur > 0.3 && (<svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden>
                      <filter id={id} x="-10%" y="-50%" width="120%" height="200%">
                        <feGaussianBlur stdDeviation={`0 ${blur.toFixed(2)}`}/>
                      </filter>
                    </svg>)}
                  <span style={{
                    display: 'inline-block',
                    fontFamily: PFONT.sans,
                    fontWeight: 700,
                    fontSize: FONT,
                    lineHeight: LINE_H,
                    color: G.ink1,
                    letterSpacing: '-0.015em',
                    transform: `translateY(${y.toFixed(3)}%)`,
                    filter: blur > 0.3 ? `url(#${id})` : undefined,
                }}>
                    {c === ' ' ? '\u00a0' : c}
                  </span>
                </div>);
        })}
          </div>
          
          <div style={{ marginTop: 12, height: 3, display: 'flex' }}>
            <div style={{
            height: 3,
            width: `${lineW.toFixed(3)}%`,
            borderRadius: 2,
            background: `linear-gradient(90deg, ${G.accent}, #7c83e6)`,
        }}/>
          </div>
        </div>
      </div>
    </div>);
};
return SplitTextStagger;
}
