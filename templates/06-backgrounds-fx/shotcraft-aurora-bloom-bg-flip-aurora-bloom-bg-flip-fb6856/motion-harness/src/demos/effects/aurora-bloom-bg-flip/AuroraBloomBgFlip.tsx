import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { DesignStage, E, lerp, seg, useT } from '../../_fixtures/Motion';
import { EASE, FONT as PF, Grain, Vignette } from '../../_fixtures/Polish';
import { BRAND } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const AURORA_BLOOM_BG_FLIP_DURATION = 156;
const mix = (a: number[], b: number[], k: number) => `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)})`;
const DEEPP = [124, 92, 255];
const WHITE = [245, 245, 250];
const LIGHT = [236, 236, 236];
const DARK = [10, 10, 18];
const INK = [22, 23, 28];
const WA = 'Promos took weeks'.split(' ');
const WB = [values.copy1, BRAND.name];
const RISE: [
    number,
    number
] = [0.04, 0.56];
const FLIP: [
    number,
    number
] = [0.57, 0.64];
const A_OUT = 0.4;
const B_IN = 0.7;
const AuroraBloomBgFlip: React.FC = () => {
    const t = useT();
    // blob 升起 + 放大
    const rise = seg(t, RISE[0], RISE[1], E.outCubic);
    const flip = seg(t, FLIP[0], FLIP[1], E.inOutQuad); // 快速压暗，故意只 ~0.35s
    // 反转时 blob 组轻收：压成余晖的"收"，带一点阻尼回弹（overshoot 读作被按下去又稳住）
    const squash = seg(t, FLIP[0], FLIP[1] + 0.06, EASE.overshoot);
    // 橙核 / 品红层的相对漂移（不同频、不同相，blob 内部有流动而不是整块升降）
    const drift = Math.sin(t * Math.PI * 2.2);
    const drift2 = Math.sin(t * Math.PI * 1.6 + 1.1);
    const blob = (style: React.CSSProperties, color: string, stop = 68): React.CSSProperties => ({
        position: 'absolute',
        borderRadius: '50%',
        filter: 'blur(60px)',
        background: `radial-gradient(circle,${color} 0%,${color.replace(/[\d.]+\)$/, '0)')} ${stop}%)`,
        ...style,
    });
    return (<DesignStage bg={mix(LIGHT, DARK, flip)}>
      {/* 亮场顶部柔光（反转时收掉）+ 暗场冷色天光（反转后出现），两种底色都有方向光 */}
      <div style={{
            position: 'absolute', inset: 0, opacity: 1 - flip,
            background: 'radial-gradient(ellipse 70% 60% at 50% 8%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 70%)',
        }}/>
      <div style={{
            position: 'absolute', inset: 0, opacity: flip,
            background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(70,72,120,0.22) 0%, rgba(70,72,120,0) 70%)',
        }}/>
      {/* 柔焦 blob 组：整体 translateY 升起 + scale 放大，flip 后压成余晖 */}
      <div style={{
            position: 'absolute',
            inset: '-10%',
            transform: `translateY(${lerp(rise, 32, -6)}%) scale(${lerp(rise, 1, 1.25) * (1 - 0.06 * squash)})`,
            opacity: lerp(flip, 1, 0.4),
        }}>
        {/* 紫色主 blob */}
        <div style={blob({ left: '8%', bottom: '-45%', width: '90%', height: '85%' }, 'rgba(107,79,224,.85)')}/>
        {/* 品红过渡层：紫与橙之间的中间色，避免两色硬拼出灰带 */}
        <div style={blob({ left: '22%', bottom: '-36%', width: '60%', height: '58%', transform: `translateX(${drift2 * 6}%)` }, 'rgba(176,86,170,.6)', 64)}/>
        {/* 橙色核心：横向慢漂，比主层略高，升起时先露头 */}
        <div style={blob({ left: '32%', bottom: '-18%', width: '44%', height: '46%', transform: `translateX(${drift * 8}%)` }, 'rgba(217,122,74,.9)', 66)}/>
        {/* 白色融边：暗场里收掉 */}
        <div style={{
            ...blob({ left: '-12%', bottom: '-40%', width: '64%', height: '60%' }, 'rgba(255,255,255,.8)', 62),
            opacity: 1 - flip,
        }}/>
      </div>

      {/* 文案行：flex 居中，两句各自绝对定位（同点居中，互不占位） */}
      <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: PF.sans, fontWeight: 600, fontSize: 26, letterSpacing: '-0.022em',
        }}>
        {/* 文案 A：静置期极缓推近，blob 上升期逐词 blur-out（被光吞掉时随光上浮） */}
        <div style={{ position: 'absolute', transform: `scale(${lerp(seg(t, 0, A_OUT + 0.18, EASE.swift), 1, 1.035)})` }}>
          {WA.map((w, i) => {
            const out = seg(t, A_OUT + i * 0.04, A_OUT + 0.1 + i * 0.04, E.inQuad);
            return (<span key={i} style={{
                    display: 'inline-block',
                    margin: '0 .16em',
                    color: mix(INK, INK, 0), // 亮场文字色
                    opacity: 1 - out,
                    filter: out > 0.005 ? `blur(${out * 8}px)` : 'none',
                    transform: `translateY(${-out * 5}px)`,
                }}>
                {w}
              </span>);
        })}
        </div>
        {/* 空档后文案 B：逐词 blur-in + 上浮落位 + 紫→白收色（落定瞬间转白 = 定稿） */}
        <div style={{ position: 'absolute' }}>
          {WB.map((w, i) => {
            const d0 = B_IN + i * 0.05;
            const a = seg(t, d0, d0 + 0.11, E.outQuint);
            const c = seg(t, d0 + 0.06, d0 + 0.15, E.outQuad);
            return (<span key={i} style={{
                    display: 'inline-block',
                    margin: '0 .16em',
                    opacity: a,
                    filter: a < 0.995 ? `blur(${(1 - a) * 8}px)` : 'none',
                    transform: `translateY(${(1 - a) * 6}px)`,
                    color: mix(DEEPP, WHITE, c),
                    // 收色前的紫字带一点自发光，转白后收掉
                    textShadow: `0 0 ${10 * (1 - c)}px rgba(124,92,255,${(0.45 * a * (1 - c)).toFixed(3)})`,
                }}>
                {w}
              </span>);
        })}
        </div>
      </div>

      <Vignette strength={lerp(flip, 0.07, 0.55)} inner={0.45} color="#0c0c16"/>
      <Grain opacity={lerp(flip, 0.05, 0.09)} blend="soft-light" scale={0.25}/>
    </DesignStage>);
};
return AuroraBloomBgFlip;
}
