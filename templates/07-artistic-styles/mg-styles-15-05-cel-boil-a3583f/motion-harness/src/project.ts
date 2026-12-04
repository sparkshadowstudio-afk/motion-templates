import { defineComposition } from '@motionharness/sdk';
import { CelBoil } from './CelBoil';

export default defineComposition({
  id: 'mg-cel-boil',
  component: CelBoil,
  width: 1920,
  height: 1080,
  fps: 24,
  duration: 10,
});
