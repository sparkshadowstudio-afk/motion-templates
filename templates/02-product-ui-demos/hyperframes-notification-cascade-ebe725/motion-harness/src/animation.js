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
        "use strict";

        /* -------- variables: every override falls back to its declared default -------- */
        var vars =
          window.__hyperframes && typeof window.__hyperframes.getVariables === "function"
            ? window.__hyperframes.getVariables()
            : {};

        function text(value, fallback) {
          if (typeof value !== "string") return fallback;
          var t = value.trim();
          if (!t) return fallback;
          return t.length > 80 ? t.slice(0, 80) : t;
        }

        function setAll(selector, value) {
          root.querySelectorAll(selector).forEach(function (el) {
            el.textContent = value;
          });
        }

        setAll(".nc-title", text(vars.notifTitle, "New render"));
        setAll(".nc-credit", text(vars.appName, "HyperFrames"));
        var messages = [
          text(vars.message1, "Launch video is ready."),
          text(vars.message2, "All checks passed."),
          text(vars.message3, "4K render done in 92s."),
          text(vars.message4, "Published to the catalog."),
        ];
        root.querySelectorAll(".nc-subtitle").forEach(function (el, i) {
          el.textContent = messages[i] || messages[messages.length - 1];
        });
        byId("nc-ec-top").textContent = text(vars.headlineTop, "SHIP VIDEO");
        byId("nc-ec-accent").textContent = text(
          vars.headlineAccent,
          "FROM HTML",
        );
        byId("nc-ec-footer").textContent = text(
          vars.footerText,
          "hyperframes.heygen.com",
        );

        /* -------- timeline: every decisive number is measured from the reference -------- */
        timelines = timelines || {};
        var tl = gsap.timeline({ paused: true });

        var PITCH = 214; /* banner-to-banner spacing, px */
        var ENTRY = [1.6033, 3.6033, 5.6033, 7.6033]; /* one arrival every 2.000s */
        var FADE_D = 0.3333; /* linear alpha ramp */
        var RISE = 22; /* entry micro-rise, px */
        var RESTACK_D = 1.0; /* expo.out slide when the stack makes room */
        var EXIT_T = 9.2033; /* group exit */
        var ENDCARD_T = 9.9033;
        var ENDCARD_D = 0.5667;

        /* baselines at t=0.001 so every span is covered at any seek */
        tl.set(
          ["#nc-banner-1", "#nc-banner-2", "#nc-banner-3", "#nc-banner-4", "#nc-pill-row"],
          { autoAlpha: 0 },
          0.001,
        );
        tl.set(["#nc-endcard-inner", "#nc-endcard-scrim"], { autoAlpha: 0 }, 0.001);

        /* opening fade from black */
        tl.fromTo(
          "#nc-black-fade",
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 0.5, ease: "none" },
          0,
        );

        /* backdrop push-in: linear, scale 1 -> 1.105 across the piece */
        tl.fromTo(
          "#nc-backdrop",
          { scale: 1.0, transformOrigin: "525px 950px" },
          { scale: 1.105, duration: 13.4667, ease: "none" },
          0.5333,
        );

        /* banner entries: linear fade + expo micro-rise */
        var banners = ["#nc-banner-1", "#nc-banner-2", "#nc-banner-3", "#nc-banner-4"];
        banners.forEach(function (sel, i) {
          tl.fromTo(
            sel,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: FADE_D, ease: "none" },
            ENTRY[i],
          );
          tl.fromTo(sel, { y: RISE }, { y: 0, duration: 0.9, ease: "expo.out" }, ENTRY[i]);
        });
        /* pill + X appear with banner 1 */
        tl.fromTo(
          "#nc-pill-row",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: FADE_D, ease: "none" },
          ENTRY[0],
        );

        /* restacks: existing banners + pill slide up one pitch in lockstep */
        tl.to(
          ["#nc-banner-1", "#nc-pill-row"],
          { y: -PITCH, duration: RESTACK_D, ease: "expo.out" },
          ENTRY[1],
        );
        tl.to(
          ["#nc-banner-1", "#nc-pill-row"],
          { y: -2 * PITCH, duration: RESTACK_D, ease: "expo.out" },
          ENTRY[2],
        );
        tl.to("#nc-banner-2", { y: -PITCH, duration: RESTACK_D, ease: "expo.out" }, ENTRY[2]);
        tl.to(
          ["#nc-banner-1", "#nc-pill-row"],
          { y: -3 * PITCH, duration: RESTACK_D, ease: "expo.out" },
          ENTRY[3],
        );
        tl.to("#nc-banner-2", { y: -2 * PITCH, duration: RESTACK_D, ease: "expo.out" }, ENTRY[3]);
        tl.to("#nc-banner-3", { y: -PITCH, duration: RESTACK_D, ease: "expo.out" }, ENTRY[3]);

        /* group exit: rise + fade */
        tl.to("#nc-stack-inner", { y: -560, duration: 0.5, ease: "expo.out" }, EXIT_T);
        tl.to("#nc-stack-inner", { autoAlpha: 0, duration: 0.37, ease: "none" }, EXIT_T);

        /* end card: dark scrim and card fade in together, then hold */
        tl.fromTo(
          "#nc-endcard-scrim",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.2, ease: "none" },
          ENDCARD_T,
        );
        tl.fromTo(
          "#nc-endcard-inner",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: ENDCARD_D, ease: "none" },
          ENDCARD_T,
        );

        timelines["notification-cascade"] = tl;
      })();
    
return Object.values(timelines)[0];
}
