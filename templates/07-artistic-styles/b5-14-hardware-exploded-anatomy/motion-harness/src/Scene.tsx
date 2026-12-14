import { useEffect, useMemo, useRef } from 'react';
import { defineComponent, field, useTime } from '@motionharness/sdk';

const JSON_PARAM_KEYS = new Set<string>(["layers"]);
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
  id: "b5-14-hardware-exploded-anatomy-scene",
  parameters: {
    "title": field.text({ label: "title", default: "星瞳 X1 影像主机" }),
    "subtitle": field.text({ label: "subtitle", default: "PRECISION EXPLODED ANATOMY · 六层精密堆叠架构" }),
    "codeTag": field.text({ label: "codeTag", default: "ARCH-REV 4.2 · 100% 原创工业设计" }),
    "accent": field.color({ label: "accent", default: "#F08A5D" }),
    "accentCool": field.color({ label: "accentCool", default: "#5BC0EB" }),
    "screenBadge": field.text({ label: "screenBadge", default: "4K 120FPS · RAW 12-BIT" }),
    "screenTime": field.text({ label: "screenTime", default: "00:14:28:06" }),
    "layers": field.text({ label: "layers (JSON)", default: "[{\"code\":\"01\",\"name\":\"光学蓝宝石镀膜镜组\",\"spec\":\"三摄定焦 · f/1.4 大光圈 · 纳米抗反射镀膜\"},{\"code\":\"02\",\"name\":\"微晶防眩光取景屏\",\"spec\":\"LTPO 微晶 OLED · 3200 nit 峰值亮度\"},{\"code\":\"03\",\"name\":\"航空钛合金一体中框\",\"spec\":\"五级钛 CNC 精铣 · 7.4 mm 超薄机身\"},{\"code\":\"04\",\"name\":\"3nm 影像主控主板\",\"spec\":\"X1-ISP 自研核芯 · 16GB LPDDR5X\"},{\"code\":\"05\",\"name\":\"立体铜箔均热散热层\",\"spec\":\"4600 mm² 微流道 VC · 高导热石墨片\"},{\"code\":\"06\",\"name\":\"硅碳高密电池与陶瓷背板\",\"spec\":\"5200 mAh 双电芯 · 磁吸生态扩展环\"}]" }),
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
        title="精密硬件逐层悬空解剖标注"
      />
    );
  },
});
