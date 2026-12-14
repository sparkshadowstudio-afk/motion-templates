import { useEffect, useMemo, useRef } from 'react';
import { defineComponent, field, useTime } from '@motionharness/sdk';

const JSON_PARAM_KEYS = new Set<string>(["columns"]);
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
  id: "b5-22-ancient-woodblock-book-scene",
  parameters: {
    "title": field.text({ label: "title", default: "典籍印记" }),
    "subtitle": field.text({ label: "subtitle", default: "明清线装雕版活字开篇" }),
    "spineTitle": field.text({ label: "spineTitle", default: "焕影刻本" }),
    "volume": field.text({ label: "volume", default: "卷之一" }),
    "colophon": field.text({ label: "colophon", default: "古籍线装 · 雕版活字刊行" }),
    "sealTop": field.text({ label: "sealTop", default: "焕影藏书" }),
    "sealBottom": field.text({ label: "sealBottom", default: "雕版珍本" }),
    "columns": field.text({ label: "columns (JSON)", default: "[\"纸墨传千年，刀笔刻风华。\",\"一字一印痕，万卷启新章。\",\"乌丝栏界正，鱼尾版心明。\",\"朱笔点句读，文脉自长青。\",\"观古今之变，承匠心之道。\",\"开卷见山河，细品书香远。\"]" }),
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
        title="古籍线装书雕版活字印刷开篇"
      />
    );
  },
});
