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
  id: "b5-27-crt-phosphor-radar-terminal-scene",
  parameters: {
    "titleLine1": field.text({ label: "titleLine1", default: "核心系统" }),
    "titleLine2": field.text({ label: "titleLine2", default: "信号同步" }),
    "subLabel": field.text({ label: "subLabel", default: "相位锁定　／　全域同步" }),
    "headerLeft": field.text({ label: "headerLeft", default: "地形回波" }),
    "headerRight": field.text({ label: "headerRight", default: "轨道捕获" }),
    "chassisBadge": field.text({ label: "chassisBadge", default: "八三型　·　绿磷显像管" }),
    "phosphorMain": field.color({ label: "phosphorMain", default: "#39ff86" }),
    "phosphorBright": field.color({ label: "phosphorBright", default: "#e1ffed" }),
    "phosphorDim": field.color({ label: "phosphorDim", default: "#0c502c" }),
    "curvature": field.number({ label: "curvature", default: 1, min: -1, max: 100, step: 0.1 }),
    "scanlines": field.number({ label: "scanlines", default: 1, min: -1, max: 100, step: 0.1 }),
    "bloom": field.number({ label: "bloom", default: 1, min: -1, max: 100, step: 0.1 }),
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
        title="复古绿磷曲面CRT极客终端剧场"
      />
    );
  },
});
