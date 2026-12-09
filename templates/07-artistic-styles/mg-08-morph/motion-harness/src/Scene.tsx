import React, { useEffect, useRef } from 'react';
import { useCurrentTime } from '@motionharness/sdk';

export const TemplateScene: React.FC = () => {
  const time = useCurrentTime();
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const win = frameRef.current?.contentWindow as any;
    if (!win) return;
    if (typeof win.renderAt === 'function') win.renderAt(time);
    else if (typeof win.__hfSeek === 'function') win.__hfSeek(time);
  }, [time]);

  return (
    <iframe
      ref={frameRef}
      src="../../hyperframes/scene/index.html"
      style={{ width: 1920, height: 1080, border: 0, display: 'block' }}
      title="暖宣纸颗粒极简一形万象形变动画"
    />
  );
};
