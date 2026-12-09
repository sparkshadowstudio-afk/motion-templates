import { defineComposition } from '@motionharness/sdk';
import { TemplateScene } from './Scene';

export default defineComposition({
  id: 'nx-bold-poster',
  component: TemplateScene,
  width: 1920,
  height: 1080,
  fps: 30,
  duration: 3.5,
});
