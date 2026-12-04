import {useTime as mhTime,useCompositionSettings as mhSettings} from '@motionharness/sdk';
import {FullFrame as AbsoluteFill} from '../../../NativeLayout';
import React from 'react';
import { LOOKS, SERIF, Stage, alpha } from '../../_fixtures/Look';
import { EASE, FONT, ramp } from '../../_fixtures/Polish';
import { ShotcraftWordmark } from '../../_fixtures/Brand';
export function makeScene(values:Record<string,string>){
const BLUR_SLIDE_DURATION = 120;
const L = LOOKS.paper;
const LEFT = 168;
type Word = {
    text: string;
    start: number;
    dur: number;
    style?: React.CSSProperties;
    track?: [
        number,
        number
    ];
};
const Words: React.FC<{
    words: Word[];
    dy: number;
    blur: number;
    gap: string;
    style: React.CSSProperties;
}> = ({ words, dy, blur, gap, style }) => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    return (<div style={{ display: 'flex', alignItems: 'baseline', gap, whiteSpace: 'nowrap', ...style }}>
      {words.map((w, i) => {
            const p = ramp(frame, w.start, w.dur, EASE.out);
            return (<span key={i} style={{
                    display: 'inline-block',
                    opacity: p,
                    transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`,
                    filter: p >= 0.999 ? undefined : `blur(${((1 - p) * blur).toFixed(2)}px)`,
                    letterSpacing: w.track ? `${(w.track[0] + (w.track[1] - w.track[0]) * p).toFixed(4)}em` : undefined,
                    ...w.style,
                }}>
            {w.text}
          </span>);
        })}
    </div>);
};
const H1_A: Word[] = ['Make', 'every', 'launch'].map((text, i) => ({ text, start: 10 + i * 4, dur: 22 }));
const H1_B: Word[] = [
    { text: values.copy1, start: 26, dur: 22 },
    {
        text: values.copy2, start: 30, dur: 30, track: [0.03, -0.025],
        style: { fontStyle: 'italic', color: L.accent },
    },
];
const H2: Word[] = 'Shot recipes and camera moves, crafted by your agent.'.split(' ').map((text, i) => ({ text, start: 34 + i * 2.4, dur: 20 }));
const BlurSlide: React.FC = () => {
    const frame = Math.floor(mhTime() * 30 + 0.000001);
    // 整组极缓推近：以文字块左缘为原点，全程 smooth，尾段速度归零
    const push = 1 + 0.03 * ramp(frame, 0, 119, EASE.smooth);
    // 刊头发丝线：从左向右画出
    const rule = ramp(frame, 0, 24, EASE.snappy);
    // 栏目眉题：同族 blur-slide，单元 = 整行
    const kick = ramp(frame, 4, 18, EASE.out);
    // 后景刊号：从虚焦里慢慢显影（比标题慢得多，只做空间层次）
    const folio = ramp(frame, 0, 48, EASE.out);
    // 刊脚：副标题收尾时（72f）起画，26f snappy
    const foot = ramp(frame, 72, 26, EASE.snappy);
    const headline: React.CSSProperties = {
        fontFamily: SERIF, fontSize: 170, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.035em', color: L.ink,
    };
    return (<Stage look={L} keyLight={{ x: 0.3, y: 0.18 }} fill={null} breathe={0.6} grain={0.06} vignette={0.1}>
      {/* 纸面右下一抹朱红余温（极淡），让暖白不是死平 */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 40% 50% at 96% 100%, ${alpha(L.accent, 0.06)}, ${alpha(L.accent, 0)} 70%)` }}/>

      {/* 后景：刊号大数字（5% 墨色），比文字层推得更慢且反向漂移 → 前后景视差 */}
      <div style={{
            position: 'absolute', right: 120, top: 150, fontFamily: SERIF, fontSize: 760, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.06em',
            color: alpha(L.ink, 0.045 * folio), filter: folio >= 0.999 ? undefined : `blur(${((1 - folio) * 24).toFixed(2)}px)`,
            transform: `translateX(${(-24 * ramp(frame, 0, 119, EASE.smooth)).toFixed(2)}px)`,
        }}>
        07
      </div>
        {/* 刊头：纹理级小字（不需要读），首帧即在；不随文字推近（页面家具是固定的） */}
        <div style={{ position: 'absolute', left: LEFT, right: LEFT, top: 92, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: FONT.sans, fontSize: 24, fontWeight: 600, letterSpacing: '0.2em', color: L.ink2, opacity: 0.4 + 0.6 * rule }}>
          {/* 刊头字标：video-shotcraft（全小写，字标不加 caps 字距） */}
          <ShotcraftWordmark size={24} markScale={1.5} gap={12} tone="light" color={L.ink2}/>
          <span style={{ color: L.ink3 }}>{values.copy3}</span>
        </div>
        <div style={{ position: 'absolute', left: LEFT, top: 140, width: 1920 - LEFT * 2, height: 1.5, background: alpha(L.ink, 0.22), transform: `scaleX(${rule.toFixed(4)})`, transformOrigin: '0 50%' }}/>

        {/* 刊脚：副标题落定后从右向左画出一条发丝线 + 页码，给 hold 段一个收尾动作并把版面框成完整一页 */}
        <div style={{ position: 'absolute', left: LEFT, top: 972, width: 1920 - LEFT * 2, height: 1.5, background: alpha(L.ink, 0.18), transform: `scaleX(${foot.toFixed(4)})`, transformOrigin: '100% 50%' }}/>
        <div style={{ position: 'absolute', right: LEFT, top: 994, fontFamily: FONT.sans, fontSize: 24, fontWeight: 600, letterSpacing: '0.2em', color: L.ink3, opacity: foot }}>{values.copy4}</div>

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${push.toFixed(5)})`, transformOrigin: `${LEFT}px 560px` }}>
        {/* 栏目眉题 */}
        <div style={{
            position: 'absolute', left: LEFT, top: 318, display: 'flex', alignItems: 'center', gap: 18,
            fontFamily: FONT.sans, fontSize: 30, fontWeight: 650, letterSpacing: '0.16em', color: L.accent,
            opacity: kick, transform: `translateY(${((1 - kick) * 18).toFixed(2)}px)`, filter: kick >= 0.999 ? undefined : `blur(${((1 - kick) * 6).toFixed(2)}px)`,
        }}>
          <span style={{ width: 14, height: 14, background: L.accent, display: 'inline-block' }}/>{values.copy5}</div>

        {/* 主标题两行：衬线 170px，负字距 */}
        <Words words={H1_A} dy={64} blur={18} gap="0.24em" style={{ ...headline, position: 'absolute', left: LEFT - 6, top: 384 }}/>
        <Words words={H1_B} dy={64} blur={18} gap="0.24em" style={{ ...headline, position: 'absolute', left: LEFT - 6, top: 556 }}/>

        {/* 副标题：无衬线 46px，位移与模糊都比主标题小一档 */}
        <Words words={H2} dy={26} blur={9} gap="0.26em" style={{ position: 'absolute', left: LEFT, top: 800, fontFamily: FONT.sans, fontSize: 46, fontWeight: 400, letterSpacing: '-0.012em', color: L.ink2, lineHeight: 1.2 }}/>
      </div>
    </Stage>);
};
return BlurSlide;
}
