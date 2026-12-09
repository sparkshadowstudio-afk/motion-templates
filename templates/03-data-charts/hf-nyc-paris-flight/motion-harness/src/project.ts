import { defineComposition } from '@motionharness/sdk';
import { TemplateScene } from './Scene';

export default defineComposition({
  id: 'hf-nyc-paris-flight',
  component: TemplateScene,
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 4.6,
});
