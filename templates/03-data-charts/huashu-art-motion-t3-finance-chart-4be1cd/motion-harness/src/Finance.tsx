import { useMemo, useRef } from 'react';
import { Canvas, ControlGroup, ControlPanel, defineComponent, defineComposition, field, useAsset, type CanvasFrameContext } from '@motionharness/sdk';
import noto from '../assets/NotoSansSC.ttf';
import condensed from '../assets/RobotoCondensed-var.woff';
import { createFinanceScene } from './chart-scenes.js';

async function loadFont(name: string, url: string) {
  const face = new FontFace(name, `url(${JSON.stringify(url)})`, { weight: '100 900' });
  await face.load();
  document.fonts.add(face);
}

const revenue = (year: number, value: number) => field.number({ label: `${year} 年`, default: value, min: 0, max: 99999, step: 0.1 });

const component = defineComponent({
  id: 'finance-chart',
  parameters: {
    company: field.text({ label: '公司名', default: '深算科技' }),
    unit: field.text({ label: '年营收单位', default: '亿元' }),
    r2021: revenue(2021, 12.4),
    r2022: revenue(2022, 19.8),
    r2023: revenue(2023, 34.6),
    r2024: revenue(2024, 61.2),
    r2025: revenue(2025, 107.9),
  },
  controls: {
    data: {
      label: '公司与营收',
      placement: 'standard',
      parameters: ['company', 'unit', 'r2021', 'r2022', 'r2023', 'r2024', 'r2025'],
      component({ instanceId, renderField }) {
        const scope = { $instance: instanceId };
        return <ControlPanel>
          <ControlGroup label="公司与单位" defaultOpen>
            {renderField(scope, 'company')}{renderField(scope, 'unit')}
          </ControlGroup>
          <ControlGroup label="五年营收" defaultOpen>
            {renderField(scope, 'r2021')}{renderField(scope, 'r2022')}{renderField(scope, 'r2023')}
            {renderField(scope, 'r2024')}{renderField(scope, 'r2025')}
          </ControlGroup>
        </ControlPanel>;
      },
    },
  },
  component({ company, unit, r2021, r2022, r2023, r2024, r2025 }) {
    const notoURL = useAsset(noto);
    const condensedURL = useAsset(condensed);
    const fonts = useRef<Promise<void[]> | null>(null);
    const drawChart = useMemo(() => createFinanceScene({ company, unit, revenues: [r2021, r2022, r2023, r2024, r2025] }),
      [company, unit, r2021, r2022, r2023, r2024, r2025]);
    async function draw(frame: CanvasFrameContext<CanvasRenderingContext2D>) {
      await (fonts.current ??= Promise.all([loadFont('NotoSansSC', notoURL), loadFont('RobotoCondensed', condensedURL)]));
      frame.signal.throwIfAborted();
      drawChart(frame.context, frame.time, frame.pixelRatio);
    }
    return <Canvas width={1920} height={1080} draw={draw} />;
  },
});

export default defineComposition({ id: 'finance-editorial', component, width: 1920, height: 1080, duration: 8, fps: 24 });
