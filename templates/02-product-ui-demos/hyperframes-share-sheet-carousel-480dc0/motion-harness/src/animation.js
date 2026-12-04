import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        "use strict";

        /* -------- variables -------- */
        var vars = {shareTitle:p.copy1,senderName:p.copy2,stripText:p.copy3,declineLabel:p.copy4,acceptLabel:p.copy5};

        function text(value, fallback) {
          if (typeof value !== "string") return fallback;
          var t = value.trim();
          if (!t) return fallback;
          return t.length > 60 ? t.slice(0, 60) : t;
        }

        byId("ssc-title").textContent = text(vars.shareTitle, "Share");
        var subtitle = byId("ssc-subtitle");
        subtitle.innerHTML = "";
        var sender = document.createElement("b");
        sender.textContent = text(vars.senderName, "HyperFrames");
        subtitle.appendChild(sender);
        subtitle.appendChild(
          document.createTextNode(" would like to share " + text(vars.itemLabel, "a video")),
        );
        byId("ssc-strip-text").textContent = text(
          vars.stripText,
          "OPEN-SOURCE VIDEO ENGINE · SHIP FROM HTML",
        );
        byId("ssc-decline").textContent = text(vars.declineLabel, "Decline");
        byId("ssc-accept").textContent = text(vars.acceptLabel, "Accept");

        /* -------- timeline: spring entry and cut rhythm measured from the reference -------- */
        timelines = timelines || {};
        var tl = gsap.timeline({ paused: true });

        tl.set("#ssc-card", { y: 1450, autoAlpha: 0 }, 0.001);
        tl.set("#ssc-presscell", { autoAlpha: 0 }, 0.001);

        /* sheet spring-up: frame-sampled from the reference, kept verbatim */
        var SPRING = [
          [0.056667, 1198, 0.13],
          [0.09, 903, 0.21],
          [0.123333, 648, 0.36],
          [0.156667, 437, 0.43],
          [0.19, 262, 0.5],
          [0.223333, 120, 0.62],
          [0.256667, 8, 0.78],
          [0.29, -76, 0.89],
          [0.323333, -138, 1.0],
          [0.356667, -175, null],
          [0.39, -191, null],
          [0.423333, -192, null],
          [0.456667, -181, null],
          [0.49, -159, null],
          [0.523333, -131, null],
          [0.556667, -100, null],
          [0.59, -68, null],
          [0.623333, -41, null],
          [0.656667, -18, null],
          [0.69, -5, null],
          [0.723333, 0, null],
        ];
        SPRING.forEach(function (step) {
          var props = { y: step[1] };
          if (step[2] !== null) props.autoAlpha = step[2];
          tl.set("#ssc-card", props, step[0]);
        });

        /* cut rhythm: fourteen swaps, cycling the four stills */
        var SLIDE_COUNT = 4;
        var CUTS = [
          0.99, 1.356667, 1.69, 2.023333, 2.356667, 2.69, 3.09, 3.456667, 3.79, 4.123333, 4.456667,
          4.79, 5.156667,
        ];
        var current = 0;
        CUTS.forEach(function (t, i) {
          var next = (i + 1) % SLIDE_COUNT;
          tl.set(["#ssc-bg-" + (current + 1), "#ssc-slide-" + (current + 1)], { autoAlpha: 0 }, t);
          tl.set(["#ssc-bg-" + (next + 1), "#ssc-slide-" + (next + 1)], { autoAlpha: 1 }, t);
          current = next;
        });

        /* accept press: cell highlights and the card dips, then releases */
        tl.set("#ssc-card", { y: 3 }, 6.323333);
        tl.set("#ssc-presscell", { autoAlpha: 1 }, 6.323333);
        tl.set("#ssc-card", { y: 0 }, 6.656667);
        tl.set("#ssc-presscell", { autoAlpha: 0 }, 6.656667);
        tl.set({}, {}, 7.2333);

        timelines["share-sheet-carousel"] = tl;
      })();
    
return Object.values(timelines)[0];
}
