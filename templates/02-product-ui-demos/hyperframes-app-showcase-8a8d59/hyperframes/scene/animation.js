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
          var S = '[data-composition-id="app-showcase"] ';
          timelines = timelines || {};
          var tl = gsap.timeline({ paused: true });

          // ── SVG setup ──
          var graphLine = root.querySelector(S + "#s3GraphLine");
          var graphLen = graphLine.getTotalLength();
          gsap.set(graphLine, { strokeDasharray: graphLen, strokeDashoffset: graphLen });

          var graphArea = root.querySelector(S + "#s3GraphArea");
          gsap.set(graphArea, { opacity: 0 });

          var graphDots = root.querySelectorAll(S + ".graph-dot");
          gsap.set(graphDots, { opacity: 0, scale: 0 });

          var CIRC = 2 * 3.14159265 * 52;
          gsap.set(S + "#s3Ring", { strokeDasharray: CIRC, strokeDashoffset: CIRC });

          // ── Initial states ──
          gsap.set(S + ".s3-bg", { opacity: 0 });
          gsap.set(S + ".s3-bg-glow", { opacity: 0 });
          // Center phone: starts scaled down + hidden
          gsap.set(S + "#s3PhoneCenter", { opacity: 0, scale: 0.85 });
          // Side phones: start stacked behind center (same position), hidden
          gsap.set(S + "#s3PhoneLeft", { opacity: 0, x: 0, rotation: 0 });
          gsap.set(S + "#s3PhoneRight", { opacity: 0, x: 0, rotation: 0 });
          gsap.set(S + ".bar-value", { width: "0%" });
          gsap.set(S + "#s3Tagline", { opacity: 0, y: 20 });
          gsap.set(S + ".left-cta", { opacity: 0, y: 12 });

          // ════════════════════════════════════
          // BUILD PHASE (0–2s)
          // ════════════════════════════════════

          // Background
          tl.to(S + ".s3-bg", { opacity: 1, duration: 0.8, ease: "power1.out" }, 0);
          tl.to(S + ".s3-bg-glow", { opacity: 1, duration: 1.2, ease: "power1.out" }, 0.2);

          // Center phone — scales up first
          tl.to(
            S + "#s3PhoneCenter",
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: "back.out(1.4)",
            },
            0.2,
          );

          // Side phones: opacity matches center (0.7s, back.out), fan starts at 0.1
          tl.to(S + "#s3PhoneLeft", { opacity: 1, duration: 0.7, ease: "back.out(1.4)" }, 0.3);
          tl.to(
            S + "#s3PhoneLeft",
            {
              x: -340,
              rotation: -12,
              duration: 1.2,
              ease: "expo.out",
            },
            0.3,
          );

          tl.to(S + "#s3PhoneRight", { opacity: 1, duration: 0.7, ease: "back.out(1.4)" }, 0.4);
          tl.to(
            S + "#s3PhoneRight",
            {
              x: 340,
              rotation: 12,
              duration: 1.2,
              ease: "expo.out",
            },
            0.4,
          );

          // ════════════════════════════════════
          // BREATHE PHASE (2–4s)
          // ════════════════════════════════════

          // Progress ring fills to 2/3
          tl.to(
            S + "#s3Ring",
            {
              strokeDashoffset: CIRC * (1 - 2 / 3),
              duration: 1.2,
              ease: "circ.out",
            },
            1.8,
          );

          // Activity bars stagger in
          tl.to(S + "#s3Bar1", { width: "75%", duration: 0.8, ease: "power3.out" }, 2.1);
          tl.to(S + "#s3Bar2", { width: "50%", duration: 0.8, ease: "power3.out" }, 2.3);
          tl.to(S + "#s3Bar3", { width: "90%", duration: 0.8, ease: "power3.out" }, 2.5);

          // Graph line draws on
          tl.to(
            graphLine,
            {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: "sine.inOut",
            },
            2.0,
          );

          // Graph area fades in
          tl.to(graphArea, { opacity: 0.15, duration: 0.8, ease: "power1.out" }, 2.6);

          // Graph dots pop in
          tl.to(
            graphDots,
            {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: "back.out(2)",
              stagger: { each: 0.06, ease: "power2.in" },
            },
            3.0,
          );

          // Tagline and CTA on left phone
          tl.to(
            S + "#s3Tagline",
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            2.2,
          );
          tl.to(
            S + ".left-cta",
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            2.5,
          );

          // Ambient slow scale push
          tl.to(
            S + "#s3Stage",
            {
              scale: 1.02,
              duration: 3.5,
              ease: "sine.inOut",
            },
            2.0,
          );

          // ════════════════════════════════════
          // RESOLVE PHASE (4–5.5s)
          // ════════════════════════════════════

          // Subtle glow pulse on lime accent elements
          tl.to(S + ".ring-fill", { opacity: 0.65, duration: 0.6, ease: "sine.inOut" }, 4.0);
          tl.to(S + ".ring-fill", { opacity: 1, duration: 0.6, ease: "sine.inOut" }, 4.6);

          tl.to(S + ".bar-value", { opacity: 0.7, duration: 0.6, ease: "sine.inOut" }, 4.1);
          tl.to(S + ".bar-value", { opacity: 1, duration: 0.6, ease: "sine.inOut" }, 4.7);

          tl.to(graphLine, { opacity: 0.65, duration: 0.6, ease: "sine.inOut" }, 4.05);
          tl.to(graphLine, { opacity: 1, duration: 0.6, ease: "sine.inOut" }, 4.65);

          timelines["app-showcase"] = tl;
        })();
      
return Object.values(timelines)[0];
}
