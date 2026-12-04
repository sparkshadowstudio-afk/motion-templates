import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { G, FakeDashboard } from '../../_fixtures/Fixtures';
import { EASE, FONT, Grain, SpeedBlur, mix, ramp, softShadow, tracking, velocity } from '../../_fixtures/Polish';
export function makeScene(values:Record<string,string>){
const BEFORE_AFTER_SLIDER_SCRUB_DURATION = 150;
const PRE = 10;
const T0 = 14;
const FLING = 26;
const BOUNCE = 38;
const HOLD = 56;
const SCRUB = 104;
const posAt = (f: number): number => {
    if (f < T0)
        return mix(8, 6.5, ramp(f, PRE, T0 - PRE, EASE.smooth));
    if (f < FLING)
        return mix(6.5, 76, ramp(f, T0, FLING - T0, EASE.out));
    if (f < BOUNCE)
        return mix(76, 70, ramp(f, FLING, BOUNCE - FLING, EASE.smooth));
    if (f < HOLD)
        return 70;
    return mix(70, 40, ramp(f, HOLD, SCRUB - HOLD, EASE.smooth));
};
const W = 1920;
const H = 1080;
const Tag: React.FC<{
    label: string;
    x: number;
    accent?: boolean;
    muted?: boolean;
}> = ({ label, x, accent, muted }) => (<div style={{
        position: 'absolute',
        left: x,
        top: 15,
        height: 42,
        padding: '0 18px 0 15px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        borderRadius: 21,
        background: accent ? G.ink1 : 'rgba(255,255,255,0.88)',
        border: accent ? '1px solid rgba(255,255,255,0.08)' : `1px solid ${G.hairlineStrong}`,
        boxShadow: `inset 0 1px 0 rgba(255,255,255,${accent ? 0.12 : 0.9}), ${softShadow(accent ? 10 : 4)}`,
        fontFamily: FONT.sans,
        fontSize: 20,
        fontWeight: 600,
        letterSpacing: tracking(20, false),
        color: accent ? '#ffffff' : muted ? G.ink2 : G.ink1,
        whiteSpace: 'nowrap',
    }}>
    <span style={{
        width: 9,
        height: 9,
        borderRadius: 5,
        background: accent ? '#8f96f0' : G.ink3,
        boxShadow: accent ? '0 0 0 3px rgba(143,150,240,0.22)' : 'none',
    }}/>
    {label}
  </div>);
const BeforeAfterSliderScrub: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    const p = posAt(frame); // 杆位置 %
    const x = (p / 100) * W;
    // 速度（px/帧）：驱动手柄拉伸与运动模糊，静止时为 0
    const vx = velocity((f) => (posAt(f) / 100) * W, frame);
    const speed = Math.abs(vx);
    const squish = 1 + Math.min(speed / 110, 1) * 0.18; // 峰值 1.18
    const press = 1 - 0.06 * Math.sin(Math.PI * ramp(frame, PRE, FLING - PRE, EASE.linear)); // 甩动期间手柄被"捏住"微缩
    return (<AbsoluteFill style={{ background: G.bg, overflow: 'hidden' }}>
      {/* before：可信的"处理前"——轻微失焦 + 降饱和 + 低对比，再盖一层暖灰雾面 */}
      <div style={{ position: 'absolute', inset: 0, filter: 'blur(1.6px) saturate(0.18) contrast(0.72) brightness(1.04)' }}>
        <FakeDashboard variant="A"/>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(214,212,206,0.30), rgba(196,194,188,0.38))' }}/>
      <Tag label={values.copy1} x={1372} muted/>

      {/* after：正常清晰版，杆左侧揭出；After 角标长在这一层，随分割线一起被裁 */}
      <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${W - x}px 0 0)` }}>
        <FakeDashboard variant="A"/>
        {/* x 随 FakeDashboard 品牌化后变长的面包屑（video-shotcraft › Overview）右移，两侧（时段切换 / 定格时的分割杆）各留 ~20px */}
        <Tag label={values.copy2} x={646} accent/>
      </div>

      {/* 揭示边沿：after 一侧 24px 极淡的接触暗影，让两层有前后关系（裁进 after 内） */}
      <div style={{
            position: 'absolute',
            left: x - 24,
            top: 0,
            width: 24,
            height: H,
            background: 'linear-gradient(90deg, rgba(16,18,26,0), rgba(16,18,26,0.07))',
        }}/>

      {/* 分割杆 + 圆手柄：快甩时手柄按速度横向拉伸，杆与手柄一起做方向性运动模糊 */}
      <SpeedBlur vx={vx} amount={0.12} max={14}>
        {/* 分割杆：2px 白线 + 发丝描边 + 两侧软影 */}
        <div style={{
            position: 'absolute',
            left: x - 1,
            top: 0,
            width: 2,
            height: H,
            background: '#ffffff',
            boxShadow: '0 0 0 1px rgba(16,18,26,0.10), 0 0 22px rgba(16,18,26,0.22)',
        }}/>
        <div style={{
            position: 'absolute',
            left: x - 38,
            top: H / 2 - 38,
            width: 76,
            height: 76,
            borderRadius: 38,
            background: 'linear-gradient(180deg, #ffffff, #f4f4f2)',
            border: `1px solid ${G.hairlineStrong}`,
            boxShadow: `inset 0 1px 0 #ffffff, ${softShadow(14 + Math.min(speed / 8, 18))}`,
            transform: `scale(${press * squish}, ${press})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
        }}>
          <svg width={36} height={20} viewBox="0 0 36 20" style={{ display: 'block' }}>
            <path d="M11 3 L4 10 L11 17" fill="none" stroke={G.ink2} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M25 3 L32 10 L25 17" fill="none" stroke={G.ink2} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </SpeedBlur>

      <Grain opacity={0.04}/>
    </AbsoluteFill>);
};
return BeforeAfterSliderScrub;
}
