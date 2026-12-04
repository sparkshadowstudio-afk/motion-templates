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
root.querySelector('[data-mh-copy="copy13"]').textContent=p.copy13;
root.querySelector('[data-mh-copy="copy14"]').textContent=p.copy14;
root.querySelector('[data-mh-copy="copy15"]').textContent=p.copy15;
root.querySelector('[data-mh-copy="copy16"]').textContent=p.copy16;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        var tl = gsap.timeline({ defaults: { ease: "none" } });
        timelines = timelines || {};
        timelines["main"] = tl;

        function resetScenes() {
          tl.set("#scene1", { opacity: 1 });
          tl.set("#scene2", { opacity: 0 });
          tl.set("#s1", { x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
          tl.set("#s2", { x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
          tl.set("#glitch-r", { opacity: 0, x: 0, y: 0 });
          tl.set("#glitch-b", { opacity: 0, x: 0, y: 0 });
        }

        // ===== TITLE CARD (0–3s) =====
        tl.set("#title-card", { opacity: 1 }, 0);
        tl.fromTo(
          ".card-title",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          0.4,
        );
        tl.fromTo(
          ".card-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          0.8,
        );
        tl.to("#title-card", { opacity: 0, duration: 0.4, ease: "power2.in" }, 2.6);

        // ===== DEMO 1: Glitch (3–8s) =====
        var T;

        // Reset & show scene A
        tl.call(function () {}, [], 3);
        resetScenes();

        // Show info bar
        tl.to("#info1", { opacity: 1, duration: 0.3, ease: "power2.out" }, 3);

        // Hold 1.5s, transition at T=4.5
        T = 4.5;

        // Glitch transition
        tl.set("#glitch-r", { opacity: 1, x: 40, y: -8 }, T);
        tl.set("#glitch-b", { opacity: 1, x: -30, y: 12 }, T);
        tl.set("#s1", { x: -15 }, T);

        tl.set("#glitch-r", { x: -30, y: 15 }, T + 0.03);
        tl.set("#glitch-b", { x: 50, y: -10 }, T + 0.03);
        tl.set("#s1", { x: 20 }, T + 0.03);

        tl.set("#glitch-r", { x: 60, y: -20 }, T + 0.06);
        tl.set("#glitch-b", { x: -40, y: 8 }, T + 0.06);
        tl.set("#s1", { x: -25 }, T + 0.06);

        tl.set("#glitch-r", { x: -20, y: 5 }, T + 0.09);
        tl.set("#glitch-b", { x: 35, y: -15 }, T + 0.09);

        // Swap at T + 0.12
        tl.set("#scene1", { opacity: 0 }, T + 0.12);
        tl.set("#scene2", { opacity: 1 }, T + 0.12);

        // Clear
        tl.set("#glitch-r", { opacity: 0, x: 0, y: 0 }, T + 0.15);
        tl.set("#glitch-b", { opacity: 0, x: 0, y: 0 }, T + 0.15);
        tl.set("#s1", { x: 0 }, T + 0.15);

        // Hold 1.0s, hide info, gap 0.5s
        tl.to("#info1", { opacity: 0, duration: 0.3, ease: "power2.in" }, 7.0);

        // ===== DEMO 2: Chromatic Aberration (8–13s) =====
        tl.call(function () {}, [], 8);
        resetScenes();

        tl.to("#info2", { opacity: 1, duration: 0.3, ease: "power2.out" }, 8);

        T = 9.5;

        // Chromatic aberration transition
        tl.set("#glitch-r", { opacity: 0.6, x: 0 }, T);
        tl.set("#glitch-b", { opacity: 0.6, x: 0 }, T);
        tl.to("#glitch-r", { x: -80, opacity: 0.8, duration: 0.3, ease: "power2.in" }, T);
        tl.to("#glitch-b", { x: 80, opacity: 0.8, duration: 0.3, ease: "power2.in" }, T);

        // Swap
        tl.set("#scene1", { opacity: 0 }, T + 0.3);
        tl.set("#scene2", { opacity: 1 }, T + 0.3);

        // Converge back
        tl.to("#glitch-r", { x: 0, opacity: 0, duration: 0.3, ease: "power2.out" }, T + 0.3);
        tl.to("#glitch-b", { x: 0, opacity: 0, duration: 0.3, ease: "power2.out" }, T + 0.3);

        tl.to("#info2", { opacity: 0, duration: 0.3, ease: "power2.in" }, 12.0);

        // ===== DEMO 3: Ripple (13–18s) =====
        tl.call(function () {}, [], 13);
        resetScenes();

        tl.to("#info3", { opacity: 1, duration: 0.3, ease: "power2.out" }, 13);

        T = 14.5;

        // Ripple distortion transition
        tl.to("#s1", { x: 30, scale: 1.02, duration: 0.04, ease: "none" }, T);
        tl.to(
          "#s1",
          { x: -25, scale: 0.98, filter: "blur(4px)", duration: 0.04, ease: "none" },
          T + 0.04,
        );
        tl.to(
          "#s1",
          { x: 20, scale: 1.01, filter: "blur(6px)", duration: 0.04, ease: "none" },
          T + 0.08,
        );
        tl.to(
          "#s1",
          { x: -15, scale: 0.99, filter: "blur(8px)", duration: 0.04, ease: "none" },
          T + 0.12,
        );
        tl.to(
          "#s1",
          { x: 10, opacity: 0, filter: "blur(10px)", duration: 0.04, ease: "none" },
          T + 0.16,
        );
        tl.set("#scene2", { opacity: 1 }, T + 0.16);
        tl.fromTo(
          "#s2",
          { x: -15, scale: 1.02, filter: "blur(8px)" },
          { x: 0, scale: 1, filter: "blur(0px)", duration: 0.2, ease: "power2.out" },
          T + 0.2,
        );

        tl.to("#info3", { opacity: 0, duration: 0.3, ease: "power2.in" }, 17.0);

        // ===== OUTRO (18–21s) =====
        tl.set("#scene1", { opacity: 0 }, 18);
        tl.set("#scene2", { opacity: 0 }, 18);
        tl.set("#outro-card", { opacity: 1 }, 18);
        tl.fromTo(
          "#outro-card .card-title",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          18.3,
        );
        tl.fromTo(
          "#outro-card .card-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          18.7,
        );
        tl.to("#outro-card", { opacity: 0, duration: 0.4, ease: "power2.in" }, 20.5);
      })();
    
return Object.values(timelines)[0];
}
