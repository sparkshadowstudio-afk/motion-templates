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

      timelines = timelines || {};

      gsap.defaults({ force3D: true });

      const tl = gsap.timeline({
        paused: true,
        defaults: { duration: 0.45, ease: "power3.out" },
      });

      const breatheRepeats = Math.ceil(7 / 2.4) - 1;

      tl.from(
        ".headline span",
        { y: 46, opacity: 0, stagger: 0.055, duration: 0.38, ease: "back.out(1.35)" },
        0.05,
      )
        .from(".headline .sub", { y: 20, opacity: 0, duration: 0.28 }, 0.2)
        .from(".ambient-word", { scale: 0.92, opacity: 0, duration: 0.5 }, 0.08)
        .from(".ambient-line", { scaleX: 0, opacity: 0, stagger: 0.08, duration: 0.42 }, 0.16)
        .to(
          ".ambient-line",
          {
            scaleX: 1.08,
            opacity: 0.55,
            duration: 2.4,
            yoyo: true,
            repeat: breatheRepeats,
            ease: "sine.inOut",
          },
          0.55,
        )
        .from(
          ".phone",
          {
            y: 760,
            scale: 0.82,
            rotation: -2.5,
            opacity: 0,
            duration: 0.47,
            ease: "back.out(1.6)",
          },
          0,
        )
        .from(".store-title", { y: 26, opacity: 0, duration: 0.28 }, 0.28)
        .from(".avatar", { scale: 0.4, opacity: 0, duration: 0.24, ease: "back.out(1.8)" }, 0.34)
        .from(".search-pill", { y: 18, opacity: 0, duration: 0.26 }, 0.4)
        .from(
          ".store-row",
          { y: 44, opacity: 0, stagger: 0.035, duration: 0.36, ease: "power3.out" },
          0.48,
        );

      tl.to(".scroll-content", { y: -456, duration: 1.2, ease: "power4.out" }, 0.62)
        .to(
          ".screen-window",
          { scale: 1.012, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" },
          0.92,
        )
        .to(
          ".screen-window",
          { scale: 1.014, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" },
          1.25,
        )
        .to(
          "#vpn-row",
          {
            scale: 1.035,
            outlineWidth: 3,
            outlineColor: "rgba(0,122,255,0.34)",
            duration: 0.2,
            ease: "back.out(1.7)",
          },
          1.72,
        )
        .to("#vpn-row", { scale: 1, duration: 0.22 }, 1.93)
        .fromTo(
          ".tap-dot",
          { scale: 0.25, opacity: 0.95 },
          { scale: 2.15, opacity: 0, duration: 0.42, ease: "power2.out" },
          2.02,
        )
        .to("#vpn-row .get-button", { scale: 0.82, duration: 0.1, ease: "power3.in" }, 2.04)
        .to("#vpn-row .get-button", { scale: 1, duration: 0.14, ease: "back.out(2)" }, 2.14);

      tl.fromTo(
        ".detail-view",
        { y: 620, scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.46, ease: "power4.out" },
        2.32,
      )
        .from(".detail-card", { y: 56, scale: 0.96, duration: 0.42, ease: "back.out(1.2)" }, 2.34)
        .from(
          ".detail-icon",
          { scale: 0.55, rotation: -8, opacity: 0, duration: 0.32, ease: "back.out(1.8)" },
          2.47,
        )
        .from(".detail-title", { y: 20, opacity: 0, duration: 0.28 }, 2.54)
        .from(".detail-sub", { y: 14, opacity: 0, duration: 0.24 }, 2.6)
        .from(
          ".install-button",
          { scale: 0.72, opacity: 0, duration: 0.24, ease: "back.out(2)" },
          2.66,
        )
        .from(".stat", { y: 28, opacity: 0, stagger: 0.05, duration: 0.3 }, 2.78)
        .from(".progress-panel", { y: 42, scale: 0.96, opacity: 0, duration: 0.38 }, 2.92);

      tl.to(".install-label", { y: -18, opacity: 0, duration: 0.16 }, 2.86)
        .set(".install-label", { textContent: "" }, 3.02)
        .to(".ring", { opacity: 1, duration: 0.16 }, 2.96)
        .fromTo(
          ".ring .progress",
          { strokeDashoffset: 69 },
          { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" },
          3.04,
        )
        .fromTo(
          "#progressArc",
          { strokeDashoffset: 440 },
          { strokeDashoffset: 0, duration: 1.42, ease: "power2.inOut" },
          3.02,
        )
        .set("#progressText", { textContent: "18%" }, 3.18)
        .to(".progress-panel", { scale: 1.025, duration: 0.12, yoyo: true, repeat: 1 }, 3.18)
        .set("#progressText", { textContent: "52%" }, 3.56)
        .to(".progress-panel", { scale: 1.03, duration: 0.12, yoyo: true, repeat: 1 }, 3.56)
        .set("#progressText", { textContent: "87%" }, 3.9)
        .to(".progress-panel", { scale: 1.035, duration: 0.12, yoyo: true, repeat: 1 }, 3.9)
        .set("#progressText", { textContent: "100%" }, 4.28)
        .to(
          ".progress-panel",
          { scale: 1.04, duration: 0.12, yoyo: true, repeat: 1, ease: "back.out(1.7)" },
          4.28,
        )
        .to(".ring", { scale: 0.35, opacity: 0, duration: 0.16 }, 4.44)
        .to(".install-button", { backgroundColor: "#34c759", width: 94, duration: 0.18 }, 4.5)
        .set(".open-label", { textContent: "OPEN" }, 4.52)
        .to(".open-label", { opacity: 1, duration: 0.16 }, 4.56)
        .fromTo(
          ".shield-status",
          { y: 22, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.34, ease: "back.out(1.8)" },
          4.62,
        )
        .to(
          ".phone",
          { scale: 1.025, duration: 0.18, yoyo: true, repeat: 1, ease: "back.out(1.5)" },
          4.7,
        );

      tl.to(".headline", { y: -18, opacity: 0.35, duration: 0.22 }, 5.18)
        .to(".ambient-word", { opacity: 0.018, duration: 0.22 }, 5.18)
        .to(".snap-shadow", { opacity: 1, scaleX: 0.8, duration: 0.16 }, 5.35)
        .fromTo(
          ".speed-lines",
          { y: -220, opacity: 0 },
          { y: 420, opacity: 1, duration: 0.26, ease: "power4.in" },
          5.42,
        )
        .to(
          ".phone",
          { y: 1050, scale: 0.78, rotation: -3.5, duration: 0.48, ease: "power4.in" },
          5.44,
        )
        .to(".snap-shadow", { opacity: 0, scaleX: 1.6, duration: 0.28 }, 5.62)
        .to(".speed-lines", { opacity: 0, duration: 0.2 }, 5.74)
        .to(".white-wipe", { opacity: 1, duration: 0.42, ease: "power2.out" }, 5.86);

      timelines["vpn-youtube-spot"] = tl;
    
return Object.values(timelines)[0];
}
