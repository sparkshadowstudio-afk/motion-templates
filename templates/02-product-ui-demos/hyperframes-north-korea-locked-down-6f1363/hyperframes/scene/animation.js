import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      timelines = timelines || {};

      const tl = gsap.timeline({
        paused: true,
        defaults: { overwrite: "auto" },
      });

      tl.fromTo(
        "#camera",
        { scale: 0.92, x: -70, y: 18, filter: "saturate(0.92) contrast(0.98)" },
        {
          scale: 2.12,
          x: -56,
          y: -22,
          filter: "saturate(1.08) contrast(1.04)",
          duration: 3.18,
          ease: "expo.inOut",
        },
        0,
      );
      tl.to("#camera", { scale: 2.2, x: -44, y: -34, duration: 0.42, ease: "back.out(1.5)" }, 3.18);
      tl.fromTo(
        ".corner",
        { opacity: 0, scale: 0.72 },
        { opacity: 0.72, scale: 1, duration: 0.28, stagger: 0.035, ease: "power3.out" },
        0.42,
      );
      tl.fromTo(
        "#annotation",
        { opacity: 0, scale: 0.92, x: 4, y: -4 },
        { opacity: 1, scale: 1, x: 0, y: 0, duration: 0.16, ease: "power2.out" },
        3.12,
      );
      tl.to("#circle-a", { strokeDashoffset: 0, duration: 0.62, ease: "power2.out" }, 3.24);
      tl.to("#circle-b", { strokeDashoffset: 0, duration: 0.44, ease: "power3.out" }, 3.46);
      tl.to("#label", { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2.1)" }, 3.78);
      tl.to("#redWash", { opacity: 1, duration: 0.24, ease: "power2.out" }, 3.82);
      tl.to("#scanline", { opacity: 0.44, duration: 0.18, ease: "none" }, 3.86);
      tl.to(
        "#annotation",
        { scale: 1.045, duration: 0.14, yoyo: true, repeat: 1, ease: "sine.inOut" },
        4.1,
      );
      tl.to("#camera", { scale: 2.06, x: -82, y: -8, duration: 2.35, ease: "sine.inOut" }, 4.2);
      tl.to("#redWash", { opacity: 0.82, duration: 2.35, ease: "sine.inOut" }, 4.2);
      tl.to(".corner", { opacity: 0.38, duration: 0.72, ease: "sine.inOut" }, 5.82);
      tl.to("#label", { y: -6, duration: 0.4, yoyo: true, repeat: 1, ease: "sine.inOut" }, 5.94);

      timelines["north-korea-locked-down"] = tl;
    
return Object.values(timelines)[0];
}
