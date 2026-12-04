import { U } from './math.js';
import { MO } from './motion.js';
import { CH } from './chart.js';
import { TY } from './typography.js';

const W = 1920, H = 1080;
const { TAU, lerp, seg } = U;
const zoom = { dur: .6, cx: 1530, cy: 297.65, zoom: 6, live: true, bScale0: .6, bg: '#FFFFFF' };
const effects = {
  zoomThrough(c, A, B, p, o) {
    const cx = o.cx, cy = o.cy, Z = o.zoom || 7, e = (o.ease || MO.smooth)(p);
    const sA = Math.pow(Z, e);
    c.fillStyle = o.bg || '#000'; c.fillRect(0, 0, W, H);
    c.save(); if (!o.live) { c.translate(cx, cy); c.scale(sA, sA); c.translate(-cx, -cy); }
    c.globalAlpha = 1 - (o.bScale0 ? seg(p, 0.5, 0.8) : o.r0 ? seg(p, 0.45, 0.8) : seg(p, 0.6, 0.95));   // 开口外的旧画面早点退，新镜头标题出来时不挂残影
    c.drawImage(A, 0, 0); c.restore();
    c.save();
    if (o.r0) {
      const R = o.r0 * sA; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
      c.fillStyle = o.bg || '#000'; c.globalAlpha = seg(p, 0.18, 0.45); c.fillRect(0, 0, W, H);   // 穿过物体表面：亮面渐暗成内部
    }
    // 新画面从「1/Z 大小、主体 focus 对准 (cx,cy)」走到原位全屏；没有圆形开口时用 bScale0（如 0.6）从较大尺寸起、晚一点溶进来，免得像浮着的小卡片
    const [fx, fy] = o.focus || [W / 2, H / 2], sB = o.bScale0 ? Math.pow(o.bScale0, 1 - e) : Math.pow(Z, e - 1);
    c.globalAlpha = o.r0 ? seg(p, 0.22, 0.55) : o.bScale0 ? seg(p, 0.45, 0.85) : seg(p, 0.25, 0.7);
    const m = MO.smooth(seg(e, 0.55, 1));                // 开口没盖满屏前，主体一直待在开口正中；最后才归位
    c.translate(lerp(cx, fx, m), lerp(cy, fy, m)); c.scale(sB, sB); c.translate(-fx, -fy); c.drawImage(B, 0, 0);
    c.restore();
  },
  slidePush(c, A, B, p, o) {
    const e = MO.bezier(0.7, 0, 0.2, 1)(p), dx = -W * e;
    c.drawImage(A, dx, 0); c.drawImage(B, dx + W, 0);
    if (o.bar) { c.fillStyle = o.bar; c.fillRect(dx + W - 14, 0, 14, H); }
  },
};

export function createFinanceScene({ company, unit, revenues }) {
  const SCENES = {};
  const { clamp, lerp, rng } = U;
  // 颜色：经济学人图表色板（2017 图表风格指南）
  const COL = { red: '#E3120B', blue: '#006BA2', blue2: '#3EBCD2', grey: '#758D99', dim: '#C6D2D8', ink: '#0C0C0C', sub: '#4F5B61', grid: 'rgba(12,12,12,0.13)', bg: '#FFFFFF', up: '#E3120B', down: '#1B9E5A', gold: '#EBB434' };
  const CN = '"NotoSansSC"', NUM = '"RobotoCondensed", "NotoSansSC"';
  const F = { x: 170, y: 270, w: 1580, h: 610 };                            // 绘图区
  // ---- 虚构数据 ----
  const REV = revenues.map((v, index) => ({ y: 2021 + index, v }));
  // 月收盘价 60 个点：带种子的随机游走，2022 回撤、2023-03 跳涨，再整体缩放到 38 → 286.4
  const PRICE = (() => { const r = rng(2025), a = []; let v = 0;
    for (let m = 0; m < 60; m++) { const drift = m < 12 ? 0.02 : m < 24 ? -0.035 : m === 26 ? 0.35 : 0.045; v += drift + (r() - 0.5) * 0.11; a.push(v); }
    const e = a.map(Math.exp), k0 = e[0], k1 = e[59], out = e.map(x => 38 + (x - k0) / (k1 - k0) * (286.4 - 38));
    out[58] = 242; return out; })();                                     // 末点 = 最新价 286.4，倒数第二个月收盘 = 日 K 起点 242（两镜数字对得上）
  // 最近 20 个交易日 K 线：从 242 走到 286.4（+18.3%），有涨有跌
  const KL = (() => { const r = rng(77), out = []; let c = 242;
    for (let i = 0; i < 20; i++) { const tgt = 242 + (286.4 - 242) * (i + 1) / 20; const o = c; const cl = i === 19 ? 286.4 : tgt + (r() - 0.5) * 9 + (i % 5 === 3 ? -7 : 0);
      const hi = Math.max(o, cl) + 1.5 + r() * 4, lo = Math.min(o, cl) - 1.5 - r() * 4; out.push({ o, c: cl, h: hi, l: lo, vol: 0.4 + r() * 0.6 + (Math.abs(cl - o) / 10) }); c = cl; }
    return out; })();

  // ---- 版式（每镜都画）：经济学人式整页版式 CH.frame（顶部红线、左上红色小旗、标题、副标题＝单位、来源、示意数据角标）----
  const frame = (c, lt, { title, sub, source = '来源：示意数据，公司与数字均为虚构' } = {}) => CH.frame(c, lt, { title, sub, source, font: CN, red: COL.red, ink: COL.ink, subCol: COL.sub });
  const T3 = { COL, CN, NUM, F, REV, PRICE, KL, frame };

  // ---- 镜头 1 ----
  const ceiling = Math.max(30, ...revenues);
  const magnitude = 10 ** Math.floor(Math.log10(ceiling / 4));
  const step = Math.ceil(ceiling / 4 / magnitude) * magnitude;
  const yS = CH.lin(0, step * 4, F.y + F.h, F.y);
  const first = REV[0].v;
  const last = REV[4].v;
  const ratio = first > 0 ? last / first : null;
  const metric = ratio === null ? `增加 ${last.toFixed(1)} ${unit}` : `${ratio.toFixed(1)} 倍`;
  const headline = ratio !== null && ratio >= 2
    ? `${company}：营收五年涨到原来的近 ${Math.round(ratio)} 倍`
    : `${company}：五年营收变化`;
  const comparison = ratio === null
    ? `2021 年 0 · 2025 年 ${last.toFixed(1)} ${unit}`
    : `2025 年 ${last.toFixed(1)} ${unit === '亿元' ? '亿' : unit} ÷ 2021 年 ${first.toFixed(1)} ${unit === '亿元' ? '亿' : unit}`;
  const xs = REV.map((d, i) => F.x + 130 + i * ((F.w - 330) / 4));
  SCENES['t3_s1'] = {
    draw(c, lt) {
      c.fillStyle = T3.COL.bg; c.fillRect(0, 0, 1920, 1080);
      const z = 1 + 0.03 * lt / 2.8;                                       // 匀速慢推 1→1.03（财经频道图表镜头的常规呼吸感）
      c.save(); c.translate(960, 575); c.scale(z, z); c.translate(-960, -575);
      frame(c, lt, { title: headline, sub: `年营收，${unit}` });
      CH.grid(c, F, [0, step, 2 * step, 3 * step, 4 * step], yS, MO.seg(lt, 0.25, 0.85), { col: COL.grid, zeroCol: COL.ink, font: `400 30px ${NUM}`, labelCol: '#5b666b', side: 'right', lw: 1.5, zeroLw: 3 });
      CH.xLabels(c, REV.map((d, i) => ({ x: xs[i], label: String(d.y) })), F.y + F.h + 50, MO.seg(lt, 0.45, 1.0), { font: `400 32px ${NUM}`, col: '#3a4246' });
      const hiP = MO.smooth(MO.seg(lt, 1.95, 2.35));
      const tops = CH.bars(c, REV.map((d, i) => ({ x: xs[i], v: d.v })), yS, 150, MO.seg(lt, 0.65, 1.95),
        { lag: 0.22, col: COL.blue, hi: lt > 1.95 ? 4 : -1, hiP, hiCol: COL.blue, dimCol: COL.dim, fmt: v => v.toFixed(1), font: `600 34px ${NUM}`, labelCol: COL.ink });
      // 标注：最后一根柱旁，点 → 引线 → 两行字（数字先说，比较后说）
      CH.callout(c, lt, 2.15, { x: xs[4] - 75, y: tops[4][1], tx: xs[4] - 330, ty: yS(step * 3.2), lines: [metric, comparison],
        col: COL.ink, dotCol: COL.red, font: `700 54px ${NUM}`, font2: `400 28px ${CN}`, align: 'right', r: 9 });
      c.restore();
    },
  };

  {
    const { clamp, lerp } = U;
    const DUR = 2.7;
    SCENES['t3_s2'] = {
      draw(c, lt) {
        const { COL, CN, NUM, F, PRICE, frame } = T3;
        const yS = CH.lin(0, 300, F.y + F.h, F.y), xm = m => F.x + m / 59 * (F.w - 220);
        const pts = PRICE.map((v, m) => [xm(m), yS(v)]);
        const P = pts[59];
        // 相机：镜头内 1 → 1.05，转场期间（lt > DUR）指数推近到 ×6，始终绕最新点（屏幕位置不动）
        const tr = zoom;
        const z = lt <= DUR ? lerp(1, 1.05, MO.smooth(lt / DUR)) : 1.05 * Math.pow(tr.zoom / 1.05, MO.smooth(clamp((lt - DUR) / tr.dur)));
        c.fillStyle = COL.bg; c.fillRect(0, 0, W, H);
        c.save(); c.translate(P[0], P[1]); c.scale(z, z); c.translate(-P[0], -P[1]);
        frame(c, lt, { title: '股价：先跌后涨，五年涨到原来的 7.5 倍', sub: '月收盘价，元' });
        CH.grid(c, F, [0, 100, 200, 300], yS, MO.seg(lt, 0.2, 0.75), { col: COL.grid, zeroCol: COL.ink, font: `400 30px ${NUM}`, labelCol: '#5b666b', side: 'right', lw: 1.5, zeroLw: 3 });
        CH.xLabels(c, [2021, 2022, 2023, 2024, 2025].map((y, i) => ({ x: xm(i * 12 + 5.5), label: String(y) })), F.y + F.h + 50, MO.seg(lt, 0.3, 0.8), { font: `400 32px ${NUM}`, col: '#3a4246' });
        // 年份分隔短刻度
        c.save(); c.strokeStyle = 'rgba(12,12,12,.35)'; c.lineWidth = 2; c.globalAlpha = MO.seg(lt, 0.3, 0.6);
        for (let y = 1; y < 5; y++) { const x = xm(y * 12 - 0.5); c.beginPath(); c.moveTo(x, F.y + F.h); c.lineTo(x, F.y + F.h + 14); c.stroke(); } c.restore();
        // 折线：0.45–1.95s 按时间画出（smooth：起步和落定都慢，最后一个价格「落」在点上）
        const lp = MO.smooth(MO.seg(lt, 0.45, 1.95));
        const hp = CH.line(c, pts, lp, { col: COL.red, lw: 5, headR: 9, area: { top: F.y, base: F.y + F.h, c0: 'rgba(227,18,11,0.14)', c1: 'rgba(227,18,11,0)' } });
        if (hp) {                                                            // 价格标签跟着头走（等宽数字，不抖）
          const v = yS.inv(hp[1]);
          c.save(); c.globalAlpha = 1 - clamp((lt - DUR) / 0.2);           // 推进转场一开始就收掉，免得和下一镜右上的价格叠影
          c.font = `700 38px ${NUM}`; c.fillStyle = COL.red; c.textAlign = 'left'; c.textBaseline = 'middle';
          TY.tabular(c, '¥' + v.toFixed(0), hp[0] + 22, hp[1] - 4); c.restore();
        }
        // 事件标注：线头经过 2023 年 3 月（第 26 个月）时触发
        const m26 = xm(26), tHit = 0.45 + 1.5 * invSmooth((m26 - pts[0][0]) / (pts[59][0] - pts[0][0]));
        CH.callout(c, lt, tHit, { x: m26, y: pts[26][1], tx: m26 - 30, ty: pts[26][1] - 150, lines: ['2023.3', '发布自研大模型'], col: COL.ink, dotCol: COL.ink,
          font: `700 34px ${NUM}`, font2: `400 30px ${CN}`, align: 'right', r: 8 });
        c.restore();
      },
    };
    // smooth 的反函数（二分），用于「线头到达某个 x 的时刻」
    function invSmooth(y) { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (MO.smooth(m) < y) a = m; else b = m; } return (a + b) / 2; }
  }

  {
    const { clamp, lerp } = U;
    const L = (() => {
      const { F, KL } = T3;
      const lo = Math.min(...KL.map(k => k.l)), hi = Math.max(...KL.map(k => k.h));
      const ticks = CH.ticks(lo - 4, hi + 4, 4), y0 = ticks[0], y1 = ticks[ticks.length - 1];
      const PB = F.y + F.h * 0.74;                                           // 价格区底
      const yS = CH.lin(y0, y1, PB, F.y + 10);
      const xs = KL.map((_, i) => F.x + 40 + i * ((F.w - 330) / 19));
      return { ticks, yS, xs, PB, VB: F.y + F.h, VT: F.y + F.h * 0.8 };
    })();
    SCENES['t3_s3'] = {
      focus: [L.xs[19], L.yS(286.4)],
      draw(c, lt) {
        const { COL, CN, NUM, F, KL, frame } = T3;
        c.fillStyle = COL.bg; c.fillRect(0, 0, 1920, 1080);
        const z = 1 + 0.03 * lt / 2.5;                                       // 匀速慢推 1→1.03
        c.save(); c.translate(960, 575); c.scale(z, z); c.translate(-960, -575);
        frame(c, lt + 0.6, { title: '最近 20 个交易日：涨了 18.3%', sub: '日 K 线，元　红涨绿跌（A 股惯例）　纵轴未从 0 开始' });
        const PF = { x: F.x, y: F.y, w: F.w, h: L.PB - F.y };
        CH.grid(c, PF, L.ticks, L.yS, MO.seg(lt, 0.1, 0.6), { col: COL.grid, zeroCol: COL.grid, font: `400 30px ${NUM}`, labelCol: '#5b666b', side: 'right', lw: 1.5 });
        // 成交量区基线
        c.fillStyle = COL.ink; c.fillRect(F.x, L.VB - 1, F.w * MO.quintOut(MO.seg(lt, 0.1, 0.6)), 2);
        c.save(); c.font = `400 26px ${CN}`; c.fillStyle = '#7c868b'; c.textAlign = 'right'; c.globalAlpha = MO.seg(lt, 0.3, 0.6); c.fillText('成交量', F.x + F.w, L.VB - 14); c.restore();   // 放右下角空处，不压 K 线
        // K 线 + 成交量：逐根（lag 0.06），0.2–1.3s
        const kp = MO.seg(lt, 0.2, 1.3);
        CH.candles(c, KL, L.xs, L.yS, 30, kp, { up: COL.up, down: COL.down, lag: 0.06 });
        const VMAX = Math.max(...KL.map(k => k.vol));
        KL.forEach((k, i) => { const q = MO.quintOut(MO.lagged(i, 20, kp, 0.06)); if (q <= 0) return;
          const h = (L.VB - L.VT - 6) * k.vol / VMAX * q;                   // 按最大量归一，量柱不顶到价格区
          c.fillStyle = k.c >= k.o ? 'rgba(227,18,11,.35)' : 'rgba(27,158,90,.35)'; c.fillRect(L.xs[i] - 15, L.VB - h, 30, h); });
        // 右上价格：跟着「最新出现的那根」滚动；涨跌色 = 相对区间起点
        let n = 0; for (let i = 0; i < 20; i++) if (MO.lagged(i, 20, kp, 0.06) > 0) n = i;
        const qn = MO.quintOut(MO.lagged(n, 20, kp, 0.06)), v = lt < 0.2 ? 242 : lerp(KL[n].o, KL[n].c, qn), pct = (v / 242 - 1) * 100;
        c.save(); c.textAlign = 'right'; c.textBaseline = 'alphabetic'; c.font = `700 76px ${NUM}`; c.fillStyle = pct >= 0 ? COL.up : COL.down;
        TY.tabular(c, '¥' + v.toFixed(2), W - 80, 150, { align: 'right' });
        c.font = `700 40px ${NUM}`; TY.tabular(c, (pct >= 0 ? '▲ +' : '▼ ') + pct.toFixed(1) + '%', W - 80, 205, { align: 'right' }); c.restore();
        // 起点参考虚线 + 区间涨幅括注
        const rp = MO.quintOut(MO.seg(lt, 1.35, 1.75));               // 1.75s 落定，停 0.75s 给人读
        if (rp > 0) { const y = L.yS(242); c.save(); c.setLineDash([10, 8]); c.strokeStyle = COL.sub; c.lineWidth = 2; c.beginPath(); c.moveTo(L.xs[0], y); c.lineTo(lerp(L.xs[0], L.xs[19] + 60, rp), y); c.stroke(); c.setLineDash([]);
          const x = L.xs[19] + 60, yt = L.yS(286.4); c.strokeStyle = COL.up; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, lerp(y, yt, rp)); c.stroke();
          c.globalAlpha = MO.seg(lt, 1.5, 1.8); c.font = `700 40px ${NUM}`; c.fillStyle = COL.up; c.fillText('+18.3%', x + 14, (y + yt) / 2 + 14);
          c.font = `400 26px ${CN}`; c.fillStyle = COL.sub; c.textAlign = 'right'; c.fillText('区间起点 ¥242', x - 14, y + 32); c.restore(); }
        c.restore();
      },
    };
  }

  const slideStart = 2.8;
  const zoomStart = 5.5;
  const slideDuration = .5;
  let buffers;

  return function drawFinance(context, time, pixelRatio) {
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (time < slideStart) {
      SCENES.t3_s1.draw(context, time);
    } else if (time < slideStart + slideDuration) {
      const [a, b] = buffers ??= makeBuffers();
      SCENES.t3_s1.draw(a, time);
      SCENES.t3_s2.draw(b, time - slideStart);
      effects.slidePush(context, a.canvas, b.canvas, (time - slideStart) / slideDuration, { bar: COL.red });
    } else if (time < zoomStart) {
      SCENES.t3_s2.draw(context, time - slideStart);
    } else if (time < zoomStart + zoom.dur) {
      const [a, b] = buffers ??= makeBuffers();
      SCENES.t3_s2.draw(a, time - slideStart);
      SCENES.t3_s3.draw(b, time - zoomStart);
      effects.zoomThrough(context, a.canvas, b.canvas, (time - zoomStart) / zoom.dur, { ...zoom, focus: SCENES.t3_s3.focus });
    } else {
      SCENES.t3_s3.draw(context, time - zoomStart);
    }
  };
}

function makeBuffers() {
  return [0, 1].map(() => {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    return canvas.getContext('2d');
  });
}
