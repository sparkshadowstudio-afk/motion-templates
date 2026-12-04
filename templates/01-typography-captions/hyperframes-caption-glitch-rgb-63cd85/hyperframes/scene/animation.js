import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        timelines = timelines || {};

        var TRANSCRIPT = [
          { text: p.word1, start: 0.0, end: 0.3 },
          { text: p.word2, start: 0.3, end: 0.55 },
          { text: p.word3, start: 0.55, end: 0.85 },
          { text: p.word4, start: 0.85, end: 1.1 },
          { text: p.word5, start: 1.1, end: 1.25 },
          { text: p.word6, start: 1.25, end: 1.35 },
          { text: p.word7, start: 1.35, end: 1.65 },
          { text: p.word8, start: 1.65, end: 2.0 },
          { text: p.word9, start: 2.1, end: 2.65 },
          { text: p.word10, start: 2.65, end: 2.85 },
          { text: p.word11, start: 2.85, end: 2.95 },
          { text: p.word12, start: 2.95, end: 3.15 },
          { text: p.word13, start: 3.15, end: 3.55 },
          { text: p.word14, start: 3.55, end: 3.65 },
          { text: p.word15, start: 3.65, end: 3.95 },
          { text: p.word16, start: 3.95, end: 4.45 },
          { text: p.word17, start: 4.45, end: 4.8 },
          { text: p.word18, start: 4.9, end: 5.05 },
          { text: p.word19, start: 5.05, end: 5.45 },
          { text: p.word20, start: 5.5, end: 5.65 },
          { text: p.word21, start: 5.65, end: 5.85 },
          { text: p.word22, start: 5.85, end: 5.95 },
          { text: p.word23, start: 5.95, end: 6.25 },
          { text: p.word24, start: 6.35, end: 6.55 },
          { text: p.word25, start: 6.55, end: 6.8 },
          { text: p.word26, start: 6.8, end: 6.95 },
          { text: p.word27, start: 6.95, end: 7.3 },
          { text: p.word28, start: 7.3, end: 7.7 },
        ];

        var _fitCanvas = document.createElement("canvas");
        var _fitCtx = _fitCanvas.getContext("2d");
        function fitFontSize(text, baseFontSize, fontWeight, fontFamily, maxWidth) {
          var size = baseFontSize;
          var minSize = Math.floor(baseFontSize * 0.45);
          while (size > minSize) {
            _fitCtx.font = fontWeight + " " + size + "px " + fontFamily;
            if (_fitCtx.measureText(text).width <= maxWidth) return size;
            size -= 2;
          }
          return minSize;
        }

        function mulberry32(seed) {
          return function () {
            seed |= 0;
            seed = (seed + 0x6d2b79f5) | 0;
            var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
          };
        }

        function buildGroups(words) {
          var groups = [];
          var start = 0;
          var chars = 0;
          for (var i = 0; i < words.length; i++) {
            chars += words[i].text.length + 1;
            var endsSentence = /[.!?]$/.test(words[i].text);
            var nextGap = i + 1 < words.length ? words[i + 1].start - words[i].end : 0;
            var full = i - start >= 3 || chars >= 21;
            if (endsSentence || nextGap > 0.28 || full || i === words.length - 1) {
              groups.push([start, i]);
              start = i + 1;
              chars = 0;
            }
          }
          return groups;
        }

        function glitchPlan(word, nextWord) {
          var nextStart = nextWord ? nextWord.start : word.end + 0.3;
          var available = Math.min(word.end, nextStart) - word.start - 0.02;
          var total = Math.min(0.24, Math.max(0.08, available));
          return {
            d1: total * 0.35,
            d2: total * 0.65,
          };
        }

        function shouldAftershock(word) {
          return /\d|\$|%/.test(word.text) || word.text.replace(/[^\w]/g, "").length >= 7;
        }

        var RAW_GROUPS = buildGroups(TRANSCRIPT);
        var GROUPS = RAW_GROUPS.map(function (pair, gi) {
          var ws = pair[0];
          var we = pair[1];
          var nextStart =
            gi + 1 < RAW_GROUPS.length ? TRANSCRIPT[RAW_GROUPS[gi + 1][0]].start : Infinity;
          var end = Math.min(TRANSCRIPT[we].end + 0.24, nextStart - 0.04);
          return { wordStart: ws, wordEnd: we, start: TRANSCRIPT[ws].start, end: end };
        });

        var BASE_FONT = 88;
        var container = byId("gl-container");
        var tl = gsap.timeline({ paused: true });

        GROUPS.forEach(function (g, gi) {
          var groupWords = TRANSCRIPT.slice(g.wordStart, g.wordEnd + 1);
          var grp = document.createElement("div");
          grp.className = "gl-group";
          grp.id = "gl-grp-" + gi;

          var groupText = groupWords
            .map(function (w) {
              return w.text.toUpperCase();
            })
            .join(" ");
          var computedSize = fitFontSize(groupText, BASE_FONT, "700", "Space Grotesk", 1720);

          groupWords.forEach(function (w, i) {
            var wi = g.wordStart + i;
            var span = document.createElement("span");
            span.className = "gl-word";
            span.id = "gl-w-" + wi;
            span.textContent = w.text.toUpperCase();
            span.style.fontSize = computedSize + "px";
            grp.appendChild(span);
          });

          container.appendChild(grp);

          tl.set(grp, { visibility: "visible" }, g.start);
          tl.fromTo(
            grp,
            { opacity: 0 },
            { opacity: 1, duration: 0.12, ease: "power2.out" },
            g.start,
          );

          groupWords.forEach(function (w, i) {
            var wi = g.wordStart + i;
            var wordEl = byId("gl-w-" + wi);
            var plan = glitchPlan(w, TRANSCRIPT[wi + 1]);

            var rng = mulberry32(wi * 777 + 13);
            var travel = -(8 + rng() * 8);
            var shadowMag = 5 + rng() * 7;
            var sm = shadowMag.toFixed(1);
            var nextWord = TRANSCRIPT[wi + 1];
            var nextStart = nextWord ? nextWord.start : g.end;
            var aftershockEnd = Math.min(g.end - 0.08, nextStart - 0.04);

            tl.to(
              wordEl,
              {
                x: travel,
                textShadow:
                  sm + "px 0 #ff003c, -" + sm + "px 0 #00e5ff, 0 5px 18px rgba(0,0,0,0.52)",
                duration: plan.d1,
                ease: "none",
              },
              w.start,
            );
            tl.to(
              wordEl,
              {
                x: 0,
                textShadow: "0 5px 18px rgba(0,0,0,0.52)",
                duration: plan.d2,
                ease: "power3.out",
              },
              w.start + plan.d1,
            );

            if (shouldAftershock(w) && aftershockEnd - w.end > 0.22) {
              var pulseStart = w.end + 0.08;
              var pulseIndex = 0;
              while (pulseStart + 0.1 < aftershockEnd) {
                var pulseTravel = -(3 + rng() * 5);
                var pulseShadow = (3 + rng() * 5).toFixed(1);
                tl.to(
                  wordEl,
                  {
                    x: pulseTravel,
                    textShadow:
                      pulseShadow +
                      "px 0 #ff003c, -" +
                      pulseShadow +
                      "px 0 #00e5ff, 0 5px 18px rgba(0,0,0,0.52)",
                    duration: 0.045,
                    ease: "none",
                  },
                  pulseStart,
                );
                tl.to(
                  wordEl,
                  {
                    x: 0,
                    textShadow: "0 5px 18px rgba(0,0,0,0.52)",
                    duration: 0.075,
                    ease: "power3.out",
                  },
                  pulseStart + 0.045,
                );
                pulseIndex++;
                pulseStart += pulseIndex % 2 === 0 ? 0.18 : 0.24;
              }
            }
          });

          tl.to(grp, { opacity: 0, duration: 0.1, ease: "power2.in" }, g.end - 0.1);
          tl.set(grp, { opacity: 0, visibility: "hidden" }, g.end);
        });

        tl.seek(0);
        timelines["caption-glitch-rgb"] = tl;
      })();
    
return Object.values(timelines)[0];
}
