import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;
root.querySelector('[data-mh-copy="copy6"]').textContent=p.copy6;
root.querySelector('[data-mh-copy="copy7"]').textContent=p.copy7;
root.querySelector('[data-mh-copy="copy8"]').textContent=p.copy8;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      timelines = timelines || {};

      (function () {
        var tl = gsap.timeline({ paused: true });
        var t = 0;

        var demos = [
          { name: "Circle Iris", time: 0 },
          { name: "Diamond Iris", time: 0 },
          { name: "Diagonal Split", time: 0 },
        ];

        function resetScenes() {
          tl.set(
            "#scene1",
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1,
              rotation: 0,
              rotationY: 0,
              filter: "none",
              clipPath: "none",
              zIndex: 1,
              skewX: 0,
            },
            t,
          );
          tl.set(
            "#scene2",
            {
              opacity: 0,
              x: 0,
              y: 0,
              scale: 1,
              scaleX: 1,
              rotation: 0,
              rotationY: 0,
              filter: "none",
              clipPath: "none",
              zIndex: 2,
              skewX: 0,
            },
            t,
          );
          tl.set(
            "#s1",
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              rotationY: 0,
              filter: "none",
              skewX: 0,
              clipPath: "none",
            },
            t,
          );
          tl.set(
            "#s2",
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              rotationY: 0,
              filter: "none",
              skewX: 0,
              clipPath: "none",
            },
            t,
          );
        }

        /* ── Title card (3s) ── */
        tl.set("#title-card", { opacity: 1 }, 0);
        tl.to("#title-card", { opacity: 0, duration: 0.5 }, 2.5);
        t = 3;

        /* ── Demo 1: Circle Iris ── */
        resetScenes();
        tl.set("#info-text", { textContent: "Circle Iris" }, t);
        tl.to("#info-bar", { opacity: 1, duration: 0.3 }, t);
        t += 1.5;
        var T = t;
        demos[0].time = T;
        tl.set("#scene2", { opacity: 1, clipPath: "circle(0% at 50% 50%)" }, T);
        tl.to(
          "#scene2",
          { clipPath: "circle(75% at 50% 50%)", duration: 0.5, ease: "power2.out" },
          T,
        );
        tl.set("#scene1", { opacity: 0 }, T + 0.5);
        tl.set("#scene2", { clipPath: "none" }, T + 0.55);
        t = T + 1.5;
        tl.to("#info-bar", { opacity: 0, duration: 0.3 }, t);
        t += 0.5;

        /* ── Demo 2: Diamond Iris ── */
        resetScenes();
        tl.set("#info-text", { textContent: "Diamond Iris" }, t);
        tl.to("#info-bar", { opacity: 1, duration: 0.3 }, t);
        t += 1.5;
        T = t;
        demos[1].time = T;
        tl.set(
          "#scene2",
          { opacity: 1, clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
          T,
        );
        tl.to(
          "#scene2",
          {
            clipPath: "polygon(50% -20%, 120% 50%, 50% 120%, -20% 50%)",
            duration: 0.5,
            ease: "power2.out",
          },
          T,
        );
        tl.set("#scene1", { opacity: 0 }, T + 0.5);
        tl.set("#scene2", { clipPath: "none" }, T + 0.55);
        t = T + 1.5;
        tl.to("#info-bar", { opacity: 0, duration: 0.3 }, t);
        t += 0.5;

        /* ── Demo 3: Diagonal Split ── */
        resetScenes();
        tl.set("#info-text", { textContent: "Diagonal Split" }, t);
        tl.to("#info-bar", { opacity: 1, duration: 0.3 }, t);
        t += 1.5;
        T = t;
        demos[2].time = T;
        tl.set("#scene2", { opacity: 1, zIndex: 1 }, T);
        tl.set(
          "#scene1",
          { zIndex: 10, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
          T,
        );
        tl.to(
          "#scene1",
          {
            clipPath: "polygon(60% 0%, 100% 0%, 100% 40%, 60% 0%)",
            duration: 0.5,
            ease: "power3.inOut",
          },
          T,
        );
        tl.set("#scene1", { opacity: 0, zIndex: 1, clipPath: "none" }, T + 0.55);
        tl.set("#scene2", { zIndex: 2 }, T + 0.55);
        t = T + 1.5;
        tl.to("#info-bar", { opacity: 0, duration: 0.3 }, t);
        t += 0.5;

        /* ── Outro (3s) ── */
        tl.set("#outro-card", { opacity: 1 }, t);
        tl.to("#outro-card", { opacity: 0, duration: 0.5 }, t + 2.5);

        timelines["main"] = tl;
      })();
    
return Object.values(timelines)[0];
}
