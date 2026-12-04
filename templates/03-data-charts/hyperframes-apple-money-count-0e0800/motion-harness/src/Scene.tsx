import { useRef, useLayoutEffect, memo } from 'react';
import { useFrame } from '@motionharness/sdk';
import { gsap } from 'gsap';
import { createTimeline } from './animation.js';
import { markup, css } from './markup';
const Markup = memo(() => <div dangerouslySetInnerHTML={{__html: markup}} />);
export function Scene({ values }: { values: Record<string, unknown> }) {
  const root = useRef<HTMLDivElement>(null);
  const animation = useRef<{ context: gsap.Context; timeline: gsap.core.Timeline } | null>(null);
  const key = JSON.stringify(values);
  useLayoutEffect(() => () => { animation.current?.context.revert(); animation.current = null; }, [key]);
  useFrame(async ({ time, signal }) => {
    if (!root.current) return;
    if (values.font) await document.fonts.load(`400 220px ${values.font}`);
    signal.throwIfAborted();
    if (!animation.current) {
      let timeline!: gsap.core.Timeline;
      const context = gsap.context(() => { timeline = createTimeline(root.current, values); }, root.current);
      animation.current = { context, timeline };
    }
    animation.current.timeline.time(time, false);
  }, [key], root);
  return <div ref={root} className="template-scene" style={{position:'absolute', inset:0, overflow:'hidden'}}>
    <style>{css}</style><Markup />
  </div>;
}
