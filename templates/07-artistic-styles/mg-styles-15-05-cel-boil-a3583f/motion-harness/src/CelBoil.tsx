import { useRef } from 'react';
import {
  Canvas, ControlGroup, ControlPanel, defineAudioComponent, defineComponent,
  field, Instance, useAsset, type CanvasFrameContext,
} from '@motionharness/sdk';
import paper from '../assets/paper_base.jpg';
import tooth from '../assets/paper_tooth.png';
import dust1 from '../assets/dust_ink_01.png';
import dust2 from '../assets/dust_ink_02.png';
import dust3 from '../assets/dust_ink_03.png';
import dust4 from '../assets/dust_ink_04.png';
import marker from '../assets/lxgw-marker-gothic.ttf';
import longCang from '../assets/long-cang.ttf';
import caveat from '../assets/caveat.ttf';
import mix from '../assets/original-mix.wav';
import { loadCelScene } from './cel-scene.js';

const OriginalMix = defineAudioComponent({ id: 'hand-made-original-mix', asset: mix });

export const CelBoil = defineComponent({
  id: 'hand-made-cel-scene',
  parameters: {
    boxBrand: field.text({ label: '火柴盒品牌', default: '星火牌' }),
    boxDetail: field.text({ label: '火柴盒小字', default: '安全火柴' }),
    taglineLeft: field.text({ label: '片尾标语左句', default: '一帧一帧' }),
    taglineRight: field.text({ label: '片尾标语右句', default: '亲手点亮' }),
    taglineDuration: field.select({
      label: '标语刷显时长',
      default: '8',
      options: [
        { value: '6', label: '6 帧（0.25 秒）' },
        { value: '8', label: '8 帧（原稿）' },
        { value: '10', label: '10 帧（约 0.42 秒）' },
      ],
    }),
    soundtrack: field.component({
      label: '原片配乐与音效',
      component: OriginalMix,
      timing: { start: 0, duration: 10 },
      editableTiming: false,
    }),
  },
  controls: {
    copy: {
      label: '模板文案',
      placement: 'standard',
      parameters: ['boxBrand', 'boxDetail', 'taglineLeft', 'taglineRight', 'taglineDuration'],
      component({ instanceId, renderField }) {
        const reference = { $instance: instanceId };
        return (
          <ControlPanel>
            <ControlGroup label="火柴盒" defaultOpen>
              {renderField(reference, 'boxBrand')}
              {renderField(reference, 'boxDetail')}
            </ControlGroup>
            <ControlGroup label="片尾标语" defaultOpen>
              {renderField(reference, 'taglineLeft')}
              {renderField(reference, 'taglineRight')}
              {renderField(reference, 'taglineDuration')}
            </ControlGroup>
          </ControlPanel>
        );
      },
    },
  },
  component({ soundtrack, taglineDuration, ...copy }) {
    const assets = {
      paper: useAsset(paper),
      tooth: useAsset(tooth),
      dust: [useAsset(dust1), useAsset(dust2), useAsset(dust3), useAsset(dust4)],
      marker: useAsset(marker),
      longCang: useAsset(longCang),
      caveat: useAsset(caveat),
    };
    const loaded = useRef<ReturnType<typeof loadCelScene> | null>(null);
    async function draw(frame: CanvasFrameContext<CanvasRenderingContext2D>) {
      const scene = await (loaded.current ??= loadCelScene(assets));
      frame.signal.throwIfAborted();
      scene.draw(frame.context, frame.pixelRatio, frame.time, copy, Number(taglineDuration));
    }
    return <>
      <Canvas width={1920} height={1080} draw={draw} />
      <Instance value={soundtrack} />
    </>;
  },
});
