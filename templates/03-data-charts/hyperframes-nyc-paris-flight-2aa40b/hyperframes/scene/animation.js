import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;
root.querySelector('[data-mh-copy="copy6"]').textContent=p.copy6;
root.querySelector('[data-mh-copy="copy7"]').textContent=p.copy7;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      timelines = timelines || {};

      const tl = gsap.timeline({
        paused: true,
        defaults: { overwrite: "auto" },
      });

      tl.from(
        "#map-plane",
        { scale: 1.1, x: -38, y: 20, opacity: 0.94, duration: 1.05, ease: "power2.out" },
        0.16,
      );
      tl.from(
        ".title-stack",
        { y: 28, scale: 0.97, opacity: 0, duration: 0.52, ease: "expo.out" },
        0.24,
      );
      tl.from(".eyebrow", { x: -22, opacity: 0, duration: 0.36, ease: "power3.out" }, 0.32);
      tl.from(".headline", { y: 34, opacity: 0, duration: 0.5, ease: "back.out(1.45)" }, 0.4);
      tl.from(".route-meta", { x: -26, opacity: 0, duration: 0.38, ease: "circ.out" }, 0.58);

      tl.from("#nyc-pin", { scale: 0.12, opacity: 0, duration: 0.34, ease: "back.out(2.8)" }, 0.7);
      tl.from(
        "#paris-pin",
        { scale: 0.12, opacity: 0, duration: 0.34, ease: "elastic.out(1, 0.5)" },
        0.86,
      );

      tl.from("#plane", { scale: 0.48, opacity: 0, duration: 0.3, ease: "back.out(2.2)" }, 1.08);
      tl.to("#route-glow", { strokeDashoffset: 0, duration: 3.1, ease: "power1.inOut" }, 1.16);
      tl.to("#route-path", { strokeDashoffset: 0, duration: 3.05, ease: "power2.inOut" }, 1.2);
      tl.to("#route-thread", { strokeDashoffset: 0, duration: 2.92, ease: "sine.inOut" }, 1.26);
      tl.to("#plane", { offsetDistance: "100%", duration: 3.25, ease: "sine.inOut" }, 1.17);
      tl.to(
        "#plane-core",
        { scale: 1.06, duration: 0.2, repeat: 12, yoyo: true, ease: "sine.inOut" },
        1.22,
      );
      tl.to("#map-plane", { scale: 1.025, duration: 3.2, ease: "sine.inOut" }, 1.28);

      gsap.utils.toArray(".route-tick").forEach((tick, index) => {
        tl.fromTo(
          tick,
          { scale: 0.2, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.16, ease: "back.out(3)" },
          1.34 + index * 0.44,
        );
        tl.to(
          tick,
          { scale: 0.6, opacity: 0.18, duration: 0.34, ease: "power2.out" },
          1.48 + index * 0.44,
        );
      });

      tl.from(
        "#paris-pulse",
        { scale: 0.52, opacity: 0, duration: 0.26, ease: "back.out(2.4)" },
        4.06,
      );
      tl.to("#doodle-a", { strokeDashoffset: 0, duration: 0.54, ease: "power2.out" }, 4.18);
      tl.to("#doodle-b", { strokeDashoffset: 0, duration: 0.36, ease: "power3.out" }, 4.36);
      tl.to("#paris-pulse", { scale: 1.5, opacity: 0, duration: 0.58, ease: "power3.out" }, 4.64);

      tl.to("#plane-core", { scale: 1.23, duration: 0.16, ease: "back.out(3)" }, 4.96);
      tl.to("#plane-core", { scale: 0.9, duration: 0.12, ease: "power2.in" }, 5.12);
      tl.to("#plane-core", { scale: 1, duration: 0.22, ease: "elastic.out(1, 0.45)" }, 5.24);
      tl.to(
        "#landing-badge",
        { scale: 1, opacity: 1, duration: 0.28, ease: "back.out(2.4)" },
        5.02,
      );
      tl.to(
        "#landing-badge",
        { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: "sine.inOut" },
        5.3,
      );

      tl.set("#white-screen", { opacity: 1 }, 5.5);

      timelines["nyc-paris-flight"] = tl;
    
return Object.values(timelines)[0];
}
