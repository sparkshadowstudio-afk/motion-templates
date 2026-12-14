import { useEffect, useMemo, useRef } from 'react';
import { defineComponent, field, useTime } from '@motionharness/sdk';

const JSON_PARAM_KEYS = new Set<string>(["signs"]);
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
  id: "b5-21-hk-neon-rain-alley-scene",
  parameters: {
    "title": field.text({ label: "title", default: "霓虹雨夜" }),
    "subtitle": field.text({ label: "subtitle", default: "九龙半岛" }),
    "quote": field.text({ label: "quote", default: "雨还没停，末班车已经走了。" }),
    "dateStamp": field.text({ label: "dateStamp", default: "一九九四年　夜十一时四十八分" }),
    "signs": field.text({ label: "signs (JSON)", default: "[\"光影冰室\",\"午夜影院\",\"焕影茶楼\",\"星夜录像\",\"金龙大押\",\"海韵舞厅\",\"南洋酒家\",\"霓虹不夜\"]" }),
    "rain": field.number({ label: "rain", default: 1, min: -1, max: 100, step: 0.1 }),
    "bloom": field.number({ label: "bloom", default: 1, min: -1, max: 100, step: 0.1 }),
    "grain": field.number({ label: "grain", default: 1, min: -1, max: 100, step: 0.1 }),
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
        title="复古港风霓虹雨夜胶片招牌街"
      />
    );
  },
});
