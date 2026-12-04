import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { interpolate } from 'remotion';
import { G } from '../../_fixtures/Fixtures';
import { Backdrop, EASE, FONT, ramp, tracking } from '../../_fixtures/Polish';
export function makeScene(values:Record<string,string>){
const KARAOKE_FILL_SYNC_DURATION = 150;
type Word = {
    text: string;
    start: number;
    end: number;
};
const LINES: Word[][] = [
    [
        { text: values.copy1, start: 20, end: 38 },
        { text: values.copy2, start: 42, end: 75 },
    ],
    [
        { text: values.copy3, start: 85, end: 103 },
        { text: values.copy4, start: 107, end: 130 },
    ],
];
const ALL = LINES.flat();
const SIZE = 150;
const FEATHER = 4;
const ACC = [91, 99, 211];
const INK = [23, 24, 28];
const rgbMix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const KaraokeWord: React.FC<{
    word: Word;
    frame: number;
}> = ({ word, frame }) => {
    const p = interpolate(frame, [word.start, word.end], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });
    const edge = p * (100 + FEATHER * 2) - FEATHER;
    const mask = `linear-gradient(90deg, #000 ${(edge - FEATHER).toFixed(2)}%, transparent ${(edge + FEATHER).toFixed(2)}%)`;
    const settle = ramp(frame, word.end, 10, EASE.out);
    const fillColor = rgbMix(ACC, INK, settle);
    const retract = ramp(frame, word.end, 6, EASE.swift);
    const showLine = frame >= word.start && retract < 1;
    return (<span style={{ position: 'relative', display: 'inline-block' }}>
      
      <span style={{ color: 'rgba(23,24,28,0.13)' }}>{word.text}</span>
      
      {p > 0 && (<span style={{
                position: 'absolute', inset: 0, color: fillColor,
                WebkitMaskImage: mask, maskImage: mask,
            }}>
          {word.text}
        </span>)}
      
      {showLine && (<span style={{
                position: 'absolute', bottom: -6, height: 8, borderRadius: 4,
                left: `${(retract * p * 100).toFixed(2)}%`,
                width: `${(Math.max(0, p - retract * p) * 100).toFixed(2)}%`,
                background: G.accent, boxShadow: '0 2px 10px rgba(91,99,211,0.35)',
            }}/>)}
    </span>);
};
const BARS = 48;
const WAVE_W = 560;
const WAVE_T0 = 14;
const WAVE_T1 = 136;
const h = (n: number) => {
    const s = Math.sin(n * 91.7 + 13.1) * 43758.5453;
    return s - Math.floor(s);
};
const speechAt = (f: number) => {
    let e = 0.06;
    for (const w of ALL) {
        const fadeIn = ramp(f, w.start - 2, 3, EASE.out);
        const fadeOut = 1 - ramp(f, w.end - 2, 4, EASE.out);
        e = Math.max(e, fadeIn * fadeOut);
    }
    return e;
};
const KaraokeFillSync: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const playhead = (frame - WAVE_T0) / (WAVE_T1 - WAVE_T0);
    return (<div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden', fontFamily: FONT.sans }}>
      <Backdrop tone="light" light={{ x: 0.5, y: 0.22 }} accent="#5b63d3"/>

      
      <div style={{
            position: 'absolute', left: 0, right: 0, top: 0, bottom: 60,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            fontSize: SIZE, fontWeight: 800, letterSpacing: tracking(SIZE, true), lineHeight: 1.18,
        }}>
        {LINES.map((words, li) => (<div key={li} style={{ display: 'flex', gap: 56 }}>
            {words.map((w) => (<KaraokeWord key={w.text} word={w} frame={frame}/>))}
          </div>))}
      </div>

      
      <div style={{
            position: 'absolute', left: 960 - WAVE_W / 2, top: 860, width: WAVE_W, height: 56,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
        {Array.from({ length: BARS }, (_, i) => {
            const u = i / (BARS - 1);
            const at = WAVE_T0 + u * (WAVE_T1 - WAVE_T0);
            const env = speechAt(at);
            const amp = 0.12 + env * (0.35 + 0.65 * h(i * 3 + 1));
            const played = u <= playhead;
            return (<div key={i} style={{
                    width: 4, height: `${(amp * 100).toFixed(1)}%`, borderRadius: 2,
                    background: played ? G.accent : 'rgba(23,24,28,0.16)',
                    opacity: played ? 0.9 : 1,
                }}/>);
        })}
      </div>
    </div>);
};
return KaraokeFillSync;
}
