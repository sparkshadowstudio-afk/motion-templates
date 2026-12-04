import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;
root.querySelector('[data-mh-copy="copy6"]').textContent=p.copy6;
root.querySelector('[data-mh-copy="copy7"]').textContent=p.copy7;
root.querySelector('[data-mh-copy="copy8"]').textContent=p.copy8;
root.querySelector('[data-mh-copy="copy9"]').textContent=p.copy9;
root.querySelector('[data-mh-copy="copy10"]').textContent=p.copy10;
root.querySelector('[data-mh-copy="copy11"]').textContent=p.copy11;
root.querySelector('[data-mh-copy="copy12"]').textContent=p.copy12;
root.querySelector('[data-mh-copy="copy13"]').textContent=p.copy13;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        var tl = gsap.timeline({ paused: true });
        var t = 0;

        // === TITLE CARD (3s) ===
        tl.to("#title-label", { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, t + 0.3);
        tl.fromTo(
          "#title-main",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          t + 0.6,
        );
        tl.fromTo(
          "#title-count",
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: "power2.out" },
          t + 1.0,
        );
        tl.to("#title-card", { opacity: 0, duration: 0.4, ease: "power2.inOut" }, t + 2.4);
        t += 3;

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
              filter: "none",
              skewX: 0,
              scaleX: 1,
              transformOrigin: "50% 50%",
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
              filter: "none",
              skewX: 0,
              scaleX: 1,
              transformOrigin: "50% 50%",
            },
            t,
          );
          tl.set("#shutter-top", { y: 0 }, t);
          tl.set("#shutter-bot", { y: 0 }, t);
        }

        // === TRANSITION 1: Shutter ===
        resetScenes();
        tl.to("#info-1", { opacity: 1, duration: 0.3 }, t + 0.2);
        var T = t + 1.5;
        tl.to("#shutter-top", { y: 540, duration: 0.25, ease: "power3.in" }, T);
        tl.to("#shutter-bot", { y: -540, duration: 0.25, ease: "power3.in" }, T);
        tl.set("#scene1", { opacity: 0 }, T + 0.25);
        tl.set("#scene2", { opacity: 1 }, T + 0.25);
        tl.to("#shutter-top", { y: 0, duration: 0.25, ease: "power3.out" }, T + 0.3);
        tl.to("#shutter-bot", { y: 0, duration: 0.25, ease: "power3.out" }, T + 0.3);
        t = T + 1.5 + 1.0;
        tl.to("#info-1", { opacity: 0, duration: 0.2 }, t);
        // Reset shutters after demo
        tl.set("#shutter-top", { y: 0 }, t + 0.2);
        tl.set("#shutter-bot", { y: 0 }, t + 0.2);
        t += 0.5;

        // === TRANSITION 2: Clock Wipe ===
        resetScenes();
        tl.to("#info-2", { opacity: 1, duration: 0.3 }, t + 0.2);
        T = t + 1.5;
        var d = 0.1;
        tl.set(
          "#scene2",
          {
            opacity: 1,
            zIndex: 10,
            clipPath:
              "polygon(50% 50%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%, 50% 0%)",
          },
          T,
        );
        tl.to(
          "#scene2",
          {
            clipPath:
              "polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%, 100% 50%, 100% 50%, 100% 50%, 100% 50%, 100% 50%)",
            duration: d,
            ease: "none",
          },
          T,
        );
        tl.to(
          "#scene2",
          {
            clipPath:
              "polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 50% 100%, 50% 100%, 50% 100%)",
            duration: d,
            ease: "none",
          },
          T + d,
        );
        tl.to(
          "#scene2",
          {
            clipPath:
              "polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%, 0% 50%, 0% 50%)",
            duration: d,
            ease: "none",
          },
          T + d * 2,
        );
        tl.to(
          "#scene2",
          {
            clipPath:
              "polygon(50% 50%, 50% 0%, 100% 0%, 100% 50%, 100% 100%, 50% 100%, 0% 100%, 0% 50%, 0% 0%)",
            duration: d,
            ease: "none",
          },
          T + d * 3,
        );
        tl.set("#scene2", { clipPath: "none", zIndex: 2 }, T + d * 4 + 0.02);
        tl.set("#scene1", { opacity: 0 }, T + d * 4 + 0.02);
        t = T + 1.5 + 1.0;
        tl.to("#info-2", { opacity: 0, duration: 0.2 }, t);
        t += 0.5;

        // === OUTRO (3s) ===
        tl.set("#scene1", { opacity: 0 }, t);
        tl.set("#scene2", { opacity: 0 }, t);
        tl.to("#outro-card", { opacity: 1, duration: 0.4, ease: "power2.inOut" }, t);
        tl.to("#outro-label", { opacity: 1, duration: 0.4, ease: "power2.out" }, t + 0.3);
        tl.fromTo(
          "#outro-main",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          t + 0.6,
        );
        tl.to("#outro-card", { opacity: 0, duration: 0.4, ease: "power2.inOut" }, t + 2.4);

        timelines = timelines || {};
        timelines["main"] = tl;
      })();
    
return Object.values(timelines)[0];
}
