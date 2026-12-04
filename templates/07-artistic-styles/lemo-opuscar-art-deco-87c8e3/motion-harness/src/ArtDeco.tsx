import { useRef } from 'react';
import { Canvas, ControlGroup, ControlPanel, defineComponent, defineComposition, field, useAsset, type CanvasFrameContext } from '@motionharness/sdk';
import limelight from '../assets/Limelight-Regular.ttf';
import josefin from '../assets/JosefinSans.ttf';
import poiret from '../assets/PoiretOne-Regular.ttf';
import { titleShot } from './title-shot.js';

async function loadFont(name: string, url: string, weight = '400') {
  const face = new FontFace(name, `url(${JSON.stringify(url)})`, { weight });
  await face.load();
  document.fonts.add(face);
}

const component = defineComponent({
  id: 'deco-title-card',
  parameters: {
    title: field.text({ label: '主标题', default: 'MIDNIGHT' }),
    subtitle: field.text({ label: '副标题', default: 'AT THE STARLIGHT HOTEL' }),
    year: field.number({ label: '徽章年份', default: 1930, min: 1000, max: 9999, step: 1 }),
    event: field.text({ label: '活动名', default: 'NEW YEAR’S EVE' }),
    unfold: field.number({ label: '标题展开时长（秒）', default: 1.05, min: 0.65, max: 1.4, step: 0.05 }),
  },
  controls: {
    copy: {
      label: '片头文字和时长',
      placement: 'standard',
      parameters: ['title', 'subtitle', 'year', 'event', 'unfold'],
      component({ instanceId, renderField }) {
        const scope = { $instance: instanceId };
        return <ControlPanel>
          <ControlGroup label="片头文字" defaultOpen>
            {renderField(scope, 'title')}{renderField(scope, 'subtitle')}
            {renderField(scope, 'year')}{renderField(scope, 'event')}
          </ControlGroup>
          <ControlGroup label="入场节奏" defaultOpen>{renderField(scope, 'unfold')}</ControlGroup>
        </ControlPanel>;
      },
    },
  },
  component({ year, ...copy }) {
    const titleFont = useAsset(limelight);
    const yearFont = useAsset(poiret);
    const smallTextFont = useAsset(josefin);
    const fonts = useRef<Promise<void[]> | null>(null);
    async function draw(frame: CanvasFrameContext<CanvasRenderingContext2D>) {
      await (fonts.current ??= Promise.all([
        loadFont('Limelight', titleFont), loadFont('Poiret', yearFont), loadFont('Josefin', smallTextFont, '100 700'),
      ]));
      frame.signal.throwIfAborted();
      frame.context.setTransform(frame.pixelRatio, 0, 0, frame.pixelRatio, 0, 0);
      titleShot(frame.context, frame.time, { ...copy, year: String(Math.round(year)) });
    }
    return <Canvas width={1920} height={1080} draw={draw} />;
  },
});

export default defineComposition({ id: 'art-deco-title', component, width: 1920, height: 1080, duration: 5, fps: 24 });
