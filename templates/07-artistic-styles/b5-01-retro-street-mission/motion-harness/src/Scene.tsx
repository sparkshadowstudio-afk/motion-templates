import { useEffect, useMemo, useRef } from 'react';
import { defineComponent, field, useTime } from '@motionharness/sdk';

const JSON_PARAM_KEYS = new Set<string>([]);
const SCENE_URL = new URL('../../hyperframes/scene/index.html?render=1', import.meta.url).href;

function decodeParams(raw: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (JSON_PARAM_KEYS.has(key) && typeof value === 'string') {
      try {
        out[key] = JSON.parse(value);
      } catch {
        out[key] = value;
      }
    } else {
      out[key] = value;
    }
  }
  return out;
}

export const templateComponent = defineComponent({
  id: "b5-01-retro-street-mission-scene",
  parameters: {
    "title": field.text({ label: "title", default: "任务达成" }),
    "subtitle": field.text({ label: "subtitle", default: "声望 +100% · 街头传奇" }),
    "rewardText": field.text({ label: "rewardText", default: "+ ¥50,000" }),
    "promptText": field.text({ label: "promptText", default: "手刹漂移过弯" }),
    "promptButton": field.text({ label: "promptButton", default: "×" }),
    "cashBase": field.number({ label: "cashBase", default: 48500, min: -48500, max: 145500, step: 0.1 }),
    "cashBonus": field.number({ label: "cashBonus", default: 50000, min: -50000, max: 150000, step: 0.1 }),
    "clockText": field.text({ label: "clockText", default: "23:48" }),
    "districtText": field.text({ label: "districtText", default: "霓虹东街 · 核心区" }),
    "starsCount": field.number({ label: "starsCount", default: 5, min: -5, max: 100, step: 0.1 }),
    "heroCarColor": field.color({ label: "heroCarColor", default: "#e2c48c" }),
    "heroAccentColor": field.color({ label: "heroAccentColor", default: "#d9435f" }),
    "neonPrimary": field.color({ label: "neonPrimary", default: "#ff3b7f" }),
    "neonSecondary": field.color({ label: "neonSecondary", default: "#00e5ff" }),
    "neonWarm": field.color({ label: "neonWarm", default: "#ffb32c" }),
    "plateText": field.text({ label: "plateText", default: "HY-2004" }),
  },
  component(props) {
    const time = useTime();
    const frameRef = useRef<HTMLIFrameElement>(null);
    const readyRef = useRef(false);
    const decodedParams = useMemo(() => decodeParams(props as Record<string, unknown>), [props]);
    const latestRef = useRef({ time, params: decodedParams });
    latestRef.current = { time, params: decodedParams };

    const syncFrame = (nextParams: Record<string, unknown>, nextTime: number) => {
      const win = frameRef.current?.contentWindow as
        | (Window & {
            __applyParams?: (p: Record<string, unknown>) => void;
            __hfSeek?: (t: number) => void;
            renderAt?: (t: number) => void;
          })
        | null
        | undefined;
      if (!win) return;
      let paramsHandled = false;
      let seekHandled = false;
      try {
        if (typeof win.__applyParams === 'function') {
          win.__applyParams(nextParams);
          paramsHandled = true;
        }
      } catch {
        paramsHandled = false;
      }
      try {
        if (typeof win.__hfSeek === 'function') {
          win.__hfSeek(nextTime);
          seekHandled = true;
        } else if (typeof win.renderAt === 'function') {
          win.renderAt(nextTime);
          seekHandled = true;
        }
      } catch {
        seekHandled = false;
      }
      if (!paramsHandled) win.postMessage({ type: 'mh:params', params: nextParams }, '*');
      if (!seekHandled) win.postMessage({ type: 'mh:seek', time: nextTime }, '*');
    };

    useEffect(() => {
      if (!readyRef.current) return;
      syncFrame(decodedParams, time);
    }, [decodedParams, time]);

    return (
      <iframe
        ref={frameRef}
        src={SCENE_URL}
        onLoad={() => {
          readyRef.current = true;
          const { params, time: cur } = latestRef.current;
          syncFrame(params, cur);
        }}
        style={{ width: 1920, height: 1080, border: 0, display: 'block', background: '#08090c' }}
        title="千禧年街头开放世界任务结算"
      />
    );
  },
});
