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
  id: "b5-10-popup-map-redyarn-scene",
  parameters: {
    "kicker": field.text({ label: "kicker", default: "地理调查档案 · NO.10" }),
    "titleLine1": field.text({ label: "titleLine1", default: "为何国际航班" }),
    "titleLine2": field.text({ label: "titleLine2", default: "核心航线绕飞高原" }),
    "highlightWord": field.text({ label: "highlightWord", default: "核心航线绕飞高原" }),
    "evidenceLabel": field.text({ label: "evidenceLabel", default: "平均海拔 4,500 米 · 航线绕行" }),
    "mapOrigin": field.text({ label: "mapOrigin", default: "欧洲航段" }),
    "mapRegion": field.text({ label: "mapRegion", default: "青藏高原" }),
    "mapDest": field.text({ label: "mapDest", default: "东亚枢纽" }),
    "clippingLeft": field.text({ label: "clippingLeft", default: "气压安全高度：3,000m" }),
    "clippingRight": field.text({ label: "clippingRight", default: "绕飞增程：+620 km" }),
    "accentYellow": field.color({ label: "accentYellow", default: "#FFE100" }),
    "yarnRed": field.color({ label: "yarnRed", default: "#DF261C" }),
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
        title="立体弹出地图红线剪报探案"
      />
    );
  },
});
