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
  id: "b5-25-duotone-stencil-poster-scene",
  parameters: {
    "titleLine1": field.text({ label: "titleLine1", default: "独立印记" }),
    "titleLine2": field.text({ label: "titleLine2", default: "双色叠印" }),
    "eyebrow": field.text({ label: "eyebrow", default: "孔版印刷工坊 · 双色半调套印 · NO.025" }),
    "subCaption": field.text({ label: "subCaption", default: "荧光粉 #FF48B0 × 电光钴蓝 #0078BF 叠印出深紫第三色" }),
    "editionTag": field.text({ label: "editionTag", default: "限量版次 ED. 025 / 150" }),
    "footerLeft": field.text({ label: "footerLeft", default: "150 LPI 半调网屏 · 再生粗纹纸" }),
    "footerRight": field.text({ label: "footerRight", default: "焕影独立印刷美学 · 2026" }),
    "paperColor": field.color({ label: "paperColor", default: "#F4EFE3" }),
    "inkPink": field.color({ label: "inkPink", default: "#FF48B0" }),
    "inkBlue": field.color({ label: "inkBlue", default: "#0078BF" }),
    "misprintPx": field.number({ label: "misprintPx", default: 4.5, min: -4.5, max: 100, step: 0.1 }),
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
        title="双色孔版错版印刷先锋海报"
      />
    );
  },
});
