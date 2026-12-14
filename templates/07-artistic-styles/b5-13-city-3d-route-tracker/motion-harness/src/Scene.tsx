import { useEffect, useMemo, useRef } from 'react';
import { defineComponent, field, useTime } from '@motionharness/sdk';

const JSON_PARAM_KEYS = new Set<string>(["places"]);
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
  id: "b5-13-city-3d-route-tracker-scene",
  parameters: {
    "title": field.text({ label: "title", default: "城市智行 · 3D 街区导航" }),
    "subtitle": field.text({ label: "subtitle", default: "SPATIAL ROUTE VISUALIZATION" }),
    "destination": field.text({ label: "destination", default: "云港创客中心" }),
    "startName": field.text({ label: "startName", default: "滨江出发点" }),
    "distanceKm": field.number({ label: "distanceKm", default: 3.6, min: -3.6, max: 100, step: 0.1 }),
    "minutes": field.number({ label: "minutes", default: 12, min: -12, max: 100, step: 0.1 }),
    "speedKmh": field.number({ label: "speedKmh", default: 18.4, min: -18.4, max: 100, step: 0.1 }),
    "unit": field.text({ label: "unit", default: "km" }),
    "accent": field.color({ label: "accent", default: "#FF5A36" }),
    "accentGlow": field.color({ label: "accentGlow", default: "#FF8C5A" }),
    "places": field.text({ label: "places (JSON)", default: "[\"滨江绿道\",\"中央生态公园\",\"星海商业广场\",\"云溪东岸\",\"云溪河大桥\"]" }),
    "seed": field.number({ label: "seed", default: 42, min: -42, max: 126, step: 0.1 }),
    "duration": field.number({ label: "duration", default: 5.5, min: 1, max: 30, step: 0.1 }),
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
        title="3D立体城市街区路线自绘导航"
      />
    );
  },
});
