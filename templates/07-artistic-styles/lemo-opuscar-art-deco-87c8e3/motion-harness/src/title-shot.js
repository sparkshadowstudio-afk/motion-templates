import * as D from './engine/deco.js';
import * as T from './engine/type.js';

const beat = 60 / 116;
const titleHit = 4 * beat;
const street = 12 * beat;

export function titleShot(g, t, { title, subtitle, year, event, unfold }) {
  const hit = titleHit, k = D.seg(t, .05, hit);            // draw-on follows the glissando (slow → fast, like pitch rising)
  const d = Math.pow(k, 1.8);
  const push = 1 + .06 * D.seg(t, 0, street);
  g.fillStyle = '#050403'; g.fillRect(0, 0, 1920, 1080);
  g.save(); g.translate(960, 560); g.scale(push, push); g.translate(-960, -560);
  D.sunburst(g, 960, 560, { rays: 72, r0: 30, r1: 1400, mode: 'wedges', colorA: 'rgba(201,162,75,.07)' });
  D.glow(g, 960, 560, 520, '#c9a24b', .2);
  // radial lines
  if (d > 0) D.sunburst(g, 960, 560, { rays: 72, r0: 40, r1: 60 + d * 1300, mode: 'lines', w: 1.8, alpha: .75 * Math.min(1, d * 3), sheen: .3 + d * .5 });
  if (t > hit) D.sunburst(g, 960, 560, { rays: 72, r0: 40, r1: 1400, mode: 'wedges', colorA: `rgba(201,162,75,${.06 * D.eo(D.seg(t, hit, hit + .6))})` });
  // three stepped arches draw on, outer first
  for (let i = 0; i < 3; i++) {
    const pts = D.stepArchPts(960, 1000, 1180 - i * 170, 900 - i * 110, { steps: 3, crown: 'round' });
    D.gline(g, pts, { w: i ? 1.6 : 2.6, part: D.ss(D.seg(d, .15 + i * .15, .75 + i * .08)), glow: .5 });
  }
  // the travelling spark (head of the draw-on)
  if (t < hit) { const r = 20 + d * 60; D.glow(g, 960, 560, 80 + d * 200, '#ffd88a', .5); D.sparkle(g, 960, 560, r, { rot: t * 2 }); }
  g.restore();
  // title bar + year badge
  if (t >= hit - .02) {
    const p = D.seg(t, hit, hit + unfold);
    D.glow(g, 960, 470, 700, '#ffcf7a', .18 * D.eo(p));
    const titleWidth = T.measure(g, title, 96, T.FONTS.title, 6);
    const subtitleWidth = T.measure(g, subtitle, 30, T.FONTS.sans, 13.5, 600);
    const fit = Math.min(1, 1180 / Math.max(titleWidth, subtitleWidth));
    T.titleBar(g, title, 960, 440, { p, size: 96 * fit, track: 6 * fit, sub: subtitle, subSize: 30 * fit, sheen: D.lerp(-.2, 1.2, D.seg(t, hit + .3, hit + 1.6)) });
    T.yearBadge(g, year, 960, 700, 78, { p: D.seg(t, hit + .45, hit + 1.2) });
    const lab = D.ss(D.seg(t, hit + 1.0, hit + 1.6));
    if (lab > 0) {
      const eventWidth = T.measure(g, event, 26, T.FONTS.sans, 12, 600);
      const eventFit = Math.min(1, 1560 / eventWidth);
      T.goldText(g, event, 960, 830, { size: 26 * eventFit, font: 'Josefin', weight: 600, track: 12 * eventFit, alpha: lab, shadow: false });
    }
  }
  D.vignette(g, 1920, 1080, .5);
}
