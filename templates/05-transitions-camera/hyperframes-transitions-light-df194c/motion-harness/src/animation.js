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

      (function () {
        var tl = gsap.timeline({ paused: false });
        timelines = timelines || {};
        timelines["main"] = tl;

        // Transition demos config
        var demos = [
          { label: "LIGHT LEAK", desc: "Use a light leak transition with warm overlays" },
          { label: "OVEREXPOSURE BURN", desc: "Use an overexposure burn transition" },
          { label: "FILM BURN", desc: "Use a film burn transition with warm edge bleeds" },
        ];

        // Reset scenes helper
        function resetScenes(t, demoIndex) {
          tl.set("#scene1", { opacity: 1, filter: "none", scale: 1 }, t);
          tl.set("#scene2", { opacity: 0 }, t);
          tl.set("#info-label-a", { textContent: demos[demoIndex].label }, t);
          tl.set("#info-desc-a", { textContent: demos[demoIndex].desc }, t);
          tl.set("#info-label-b", { textContent: demos[demoIndex].label }, t);
          tl.set("#info-desc-b", { textContent: demos[demoIndex].desc }, t);
          // Reset light leak overlays
          tl.set("#leak-warm", { opacity: 0 }, t);
          tl.set("#leak-1", { opacity: 0, x: 0 }, t);
          tl.set("#leak-2", { opacity: 0, x: 0 }, t);
          // Reset flash
          tl.set("#flash-overlay", { opacity: 0 }, t);
          // Reset burn overlays
          tl.set("#burn-a", { opacity: 0, x: 0 }, t);
          tl.set("#burn-b", { opacity: 0, x: 0 }, t);
          tl.set("#burn-c", { opacity: 0, x: 0 }, t);
        }

        // ===== TITLE CARD (0s - 3s) =====
        tl.to("#title-h1", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.3);
        tl.to("#title-sub", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.6);
        tl.to("#title-card", { opacity: 0, duration: 0.4, ease: "power1.inOut" }, 2.5);

        // ===== DEMO 1: LIGHT LEAK (3s - 8s) =====
        var T1 = 3;
        resetScenes(T1, 0);
        var T = T1 + 2;
        tl.to("#leak-warm", { opacity: 0.4, duration: 0.3, ease: "power1.in" }, T);
        tl.to("#leak-1", { opacity: 0.9, x: 300, duration: 0.5, ease: "sine.inOut" }, T + 0.05);
        tl.to("#leak-2", { opacity: 0.8, x: 200, duration: 0.6, ease: "sine.inOut" }, T + 0.1);
        tl.to("#leak-warm", { opacity: 0.6, duration: 0.15, ease: "power2.in" }, T + 0.35);
        tl.set("#scene1", { opacity: 0 }, T + 0.45);
        tl.set("#scene2", { opacity: 1 }, T + 0.45);
        tl.to("#leak-warm", { opacity: 0, duration: 0.4, ease: "power2.out" }, T + 0.5);
        tl.to("#leak-1", { opacity: 0, x: 600, duration: 0.35, ease: "power1.out" }, T + 0.5);
        tl.to("#leak-2", { opacity: 0, x: 400, duration: 0.35, ease: "power1.out" }, T + 0.55);

        // ===== DEMO 2: OVEREXPOSURE BURN (8s - 13s) =====
        var T2 = 8;
        resetScenes(T2, 1);
        T = T2 + 2;
        tl.to(
          "#scene1",
          { filter: "brightness(1.5)", scale: 1.03, duration: 0.2, ease: "power1.in" },
          T,
        );
        tl.to(
          "#scene1",
          { filter: "brightness(3)", scale: 1.06, duration: 0.2, ease: "power2.in" },
          T + 0.2,
        );
        tl.to("#flash-overlay", { opacity: 0.5, duration: 0.25, ease: "power1.in" }, T + 0.15);
        tl.to("#flash-overlay", { opacity: 1, duration: 0.15, ease: "power2.in" }, T + 0.4);
        tl.set("#scene1", { opacity: 0 }, T + 0.55);
        tl.set("#scene2", { opacity: 1 }, T + 0.55);
        tl.set("#scene1", { filter: "none", scale: 1 }, T + 0.55);
        tl.to("#flash-overlay", { opacity: 0, duration: 0.35, ease: "power2.out" }, T + 0.55);

        // ===== DEMO 3: FILM BURN (13s - 18s) =====
        var T3 = 13;
        resetScenes(T3, 2);
        T = T3 + 2;
        tl.to("#burn-a", { opacity: 1, x: -300, duration: 0.4, ease: "power1.in" }, T);
        tl.to("#burn-b", { opacity: 1, x: -500, duration: 0.5, ease: "power1.in" }, T + 0.05);
        tl.to("#burn-c", { opacity: 1, x: -200, duration: 0.45, ease: "power1.in" }, T + 0.1);
        tl.set("#scene1", { opacity: 0 }, T + 0.35);
        tl.set("#scene2", { opacity: 1 }, T + 0.35);
        tl.to("#burn-a", { opacity: 0, duration: 0.3, ease: "power2.out" }, T + 0.45);
        tl.to("#burn-b", { opacity: 0, duration: 0.3, ease: "power2.out" }, T + 0.5);
        tl.to("#burn-c", { opacity: 0, duration: 0.3, ease: "power2.out" }, T + 0.55);

        // ===== OUTRO (18s - 21s) =====
        tl.to("#scene1", { opacity: 0, duration: 0.3 }, 18);
        tl.to("#scene2", { opacity: 0, duration: 0.3 }, 18);
        tl.to("#outro", { opacity: 1, duration: 0.4, ease: "power1.inOut" }, 18.2);
        tl.to("#outro-h2", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 18.5);
        tl.to("#outro-tag", { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 18.8);
      })();
    
return Object.values(timelines)[0];
}
