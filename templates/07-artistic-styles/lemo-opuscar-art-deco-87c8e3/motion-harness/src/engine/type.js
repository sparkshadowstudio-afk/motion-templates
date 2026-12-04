// Art Deco engine · typography & graphic components (title bar, numerals, year badge, dial, clock, subtitle card).
import { C, TAU, clamp, lerp, seg, ss, eo, eio, back, mix, rgba, goldGrad, gline, toPath, arcPts, sunburst, fan, sparkle, glow, polyPart } from './deco.js';

export const FONTS = { title: 'Limelight', deco: 'Poiret', sans: 'Josefin', serif: 'Italiana' };

// Gold-filled text with an engraved shadow and an optional moving sheen. align: 'center' | 'left' | 'right'.
export function goldText(g, text, x, y, { size = 72, font = FONTS.title, weight = '', align = 'center', sheen = .4, track = 0, sx = 1, sy = 1, shadow = true, fill = null, alpha = 1, stroke = 0 } = {}) {
  g.save(); g.globalAlpha *= alpha;
  g.font = `${weight} ${size}px ${font}`.trim(); g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  if ('letterSpacing' in g) g.letterSpacing = `${track}px`;
  const w = g.measureText(text).width - (track ? track : 0);
  const x0 = align === 'center' ? -w / 2 : align === 'right' ? -w : 0;
  g.translate(x, y); g.scale(sx, sy);
  if (shadow) { g.fillStyle = 'rgba(0,0,0,.65)'; g.fillText(text, x0 + size * .03, size * .045); }
  g.fillStyle = fill || goldGrad(g, x0, -size * .9, x0 + w, size * .15, { sheen });
  g.fillText(text, x0, 0);
  if (stroke) { g.strokeStyle = C.gold0; g.lineWidth = stroke; g.strokeText(text, x0, 0); }
  g.restore();
  return w * sx;
}
export function measure(g, text, size, font = FONTS.title, track = 0, weight = '') {
  g.save(); g.font = `${weight} ${size}px ${font}`.trim(); if ('letterSpacing' in g) g.letterSpacing = `${track}px`; const w = g.measureText(text).width; g.restore(); return w;
}

// Plaque outline: a rectangle whose short ends step outward like a ziggurat (pointing left/right).
function plaquePts(cx, cy, w, h, step = .18) {
  const hw = w / 2, hh = h / 2, s = h * step;
  return [[cx - hw, cy - hh], [cx + hw, cy - hh], [cx + hw, cy - hh + s], [cx + hw + s, cy - hh + s], [cx + hw + s, cy - hh + 2 * s], [cx + hw + 2 * s, cy - hh + 2 * s],
  [cx + hw + 2 * s, cy + hh - 2 * s], [cx + hw + s, cy + hh - 2 * s], [cx + hw + s, cy + hh - s], [cx + hw, cy + hh - s], [cx + hw, cy + hh],
  [cx - hw, cy + hh], [cx - hw, cy + hh - s], [cx - hw - s, cy + hh - s], [cx - hw - s, cy + hh - 2 * s], [cx - hw - 2 * s, cy + hh - 2 * s],
  [cx - hw - 2 * s, cy - hh + 2 * s], [cx - hw - s, cy - hh + 2 * s], [cx - hw - s, cy - hh + s], [cx - hw, cy - hh + s], [cx - hw, cy - hh]];
}

// ---------- gold title bar ----------
// p: 0→1 entrance (line from a point → bar unfolds symmetrically → letters rise → wings & glint). out: 0→1 exit (reverse, closes to a line then a point).
export function titleBar(g, text, cx, cy, o = {}) {
  const { p = 1, out = 0, size = 76, font = FONTS.title, track = 6, sub = null, subSize = null, wings = true, pad = null, sheen = null, fillBar = true } = o;
  const k = p * (1 - out);
  if (k <= 0) return;
  const ssz0 = subSize ?? size * .34;
  const tw = Math.max(measure(g, text, size, font, track), sub ? measure(g, sub, ssz0, FONTS.sans, ssz0 * .45, 600) : 0), padX = pad ?? size * .9;
  const W = tw + padX * 2, H = size * (sub ? 2.05 : 1.45);
  const lineP = ss(seg(k, 0, .35)), open = eio(seg(k, .22, .6)), txt = ss(seg(k, .42, .85)), orn = back(seg(k, .62, 1));
  const sh = sheen ?? lerp(-.2, 1.2, seg(p, .45, 1));
  g.save();
  // 1) centre line grows from a point
  const lw = W * .5 * lineP + (wings ? Math.min(W * .16, size * 1.9) * orn : 0);
  if (lineP > 0) {
    glow(g, cx, cy, 60 + 200 * lineP, '#ffcf7a', .25 * (1 - open * .6));
    if (open < .98) gline(g, [[cx - lw, cy], [cx + lw, cy]], { w: 2.2, glow: .6 * (1 - open) });
  }
  // 2) bar unfolds (top/bottom borders part from the centre line)
  if (open > 0) {
    const hh = H / 2 * open;
    const pts = plaquePts(cx, cy, W, hh * 2, .16);
    if (fillBar) {
      const gr = g.createLinearGradient(0, cy - hh, 0, cy + hh); gr.addColorStop(0, '#16120c'); gr.addColorStop(.5, '#050403'); gr.addColorStop(1, '#16120c');
      g.fillStyle = gr; g.fill(toPath(pts, true));
    }
    gline(g, pts, { w: 2.6, closed: true, bb: [cx - W / 2, cy - hh, cx + W / 2, cy + hh], sheen: .3 + sh * .4 });
    const inner = plaquePts(cx, cy, W - 22, Math.max(2, hh * 2 - 22), .16);
    if (hh > 14) gline(g, inner, { w: 1.2, closed: true, bb: [cx - W / 2, cy - hh, cx + W / 2, cy + hh], sheen: .5 });
    // wings: stepped rules that extend beyond the plaque
    if (wings && orn > 0) {
      const s = hh * 2 * .16, ex = W / 2 + 2 * s + 10;
      for (const sg of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          const y = cy + (i - 1) * hh * .32, L = Math.min(W * .16, size * 1.9) * (i % 2 ? .7 : 1) * orn;
          gline(g, [[cx + sg * ex, y], [cx + sg * (ex + L), y]], { w: i === 1 ? 2 : 1.2 });
        }
        fan(g, cx + sg * (ex + Math.min(W * .16, size * 1.9) * orn + 16), cy, Math.min(22, size * .3) * orn, { a0: sg > 0 ? -Math.PI / 2 : Math.PI / 2, a1: sg > 0 ? Math.PI / 2 : Math.PI * 1.5, ribs: 5, open: orn, fill: C.gold1, ring: .3 });
      }
    }
  }
  // 3) letters rise out of the centre line, clipped to the bar
  if (txt > 0) {
    g.save();
    const hh = H / 2 * open; g.beginPath(); g.rect(cx - W, cy - hh + 3, W * 2, hh * 2 - 6); g.clip();
    const ty = cy + (sub ? -size * .02 : size * .34) + (1 - txt) * size * .5;
    goldText(g, text, cx, ty, { size, font, track, sheen: sh, alpha: txt });
    if (sub) {
      const ssz = subSize ?? size * .34;
      goldText(g, sub, cx, cy + size * .66 + (1 - txt) * size * .3, { size: ssz, font: FONTS.sans, weight: 600, track: ssz * .45, sheen: sh + .2, alpha: txt, shadow: false });
    }
    g.restore();
  }
  if (orn > .6 && out < .2) sparkle(g, cx + W / 2 - 8, cy - H / 2 * open + 4, 24 * (1 - Math.abs(seg(p, .8, 1) - .5) * 2), { alpha: 1 });
  g.restore();
  return { w: W, h: H };
}

// ---------- numerals ----------
// Tall deco digits: Poiret One stretched vertically, gold, with twin rules above & below.
export function decoDigits(g, str, x, y, size, { align = 'center', rules = true, sheen = .4, sy = 1.45, font = FONTS.deco, track = null, alpha = 1 } = {}) {
  const tr = track ?? size * .08;
  const w = goldText(g, str, x, y, { size, font, align, sheen, sy, track: tr, alpha });
  if (rules) {
    const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    for (const d of [-size * sy * .82, size * .18]) { gline(g, [[x0 - 8, y + d], [x0 + w + 8, y + d]], { w: 1.6, alpha }); gline(g, [[x0 - 8, y + d + (d < 0 ? -6 : 6)], [x0 + w + 8, y + d + (d < 0 ? -6 : 6)]], { w: .9, alpha }); }
  }
  return w;
}
// Year badge: a lozenge with "19" over a rule over "30", rays behind.
export function yearBadge(g, year, cx, cy, r, { p = 1, sheen = .4, rays = true } = {}) {
  const a = year.slice(0, 2), b = year.slice(2);
  const k = eo(p);
  if (rays) sunburst(g, cx, cy, { rays: 40, r0: r * 1.05, r1: r * (1.05 + .5 * k), mode: 'lines', w: 1.6, alpha: .9 * k });
  const d = r * k, pts = [[cx, cy - d], [cx + d * .82, cy], [cx, cy + d], [cx - d * .82, cy], [cx, cy - d]];
  g.save(); const gr = g.createRadialGradient(cx, cy, 0, cx, cy, d); gr.addColorStop(0, '#1b150d'); gr.addColorStop(1, '#050403'); g.fillStyle = gr; g.fill(toPath(pts, true)); g.restore();
  gline(g, pts, { w: 2.6, glow: .3 }); gline(g, pts.map(([x, y]) => [cx + (x - cx) * .88, cy + (y - cy) * .88]), { w: 1.1 });
  if (p > .4) {
    const al = ss(seg(p, .4, .9));
    goldText(g, a, cx, cy - r * .06, { size: r * .5, font: FONTS.deco, sy: 1.3, sheen, alpha: al, track: r * .04 });
    gline(g, [[cx - r * .42, cy + r * .04], [cx + r * .42, cy + r * .04]], { w: 1.6, alpha: al });
    goldText(g, b, cx, cy + r * .6, { size: r * .5, font: FONTS.deco, sy: 1.3, sheen: sheen + .2, alpha: al, track: r * .04 });
  }
}
