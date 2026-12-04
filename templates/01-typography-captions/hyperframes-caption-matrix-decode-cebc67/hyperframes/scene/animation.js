import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        timelines = timelines || {};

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

        var ALPHANUM = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

        function scrambleChars(seed, length) {
          var rng = mulberry32(seed);
          var result = "";
          for (var i = 0; i < length; i++) {
            result += ALPHANUM[Math.floor(rng() * ALPHANUM.length)];
          }
          return result;
        }

        var WORDS = [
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

        var GROUPS = [
          { wordStart: 0, wordEnd: 3, start: 0.0, end: 1.35 },
          { wordStart: 4, wordEnd: 7, start: 1.1, end: 2.35 },
          { wordStart: 8, wordEnd: 8, start: 2.1, end: 2.9 },
          { wordStart: 9, wordEnd: 12, start: 2.65, end: 3.8 },
          { wordStart: 13, wordEnd: 15, start: 3.55, end: 4.7 },
          { wordStart: 16, wordEnd: 16, start: 3.95, end: 5.0 },
          { wordStart: 17, wordEnd: 19, start: 4.9, end: 5.7 },
          { wordStart: 20, wordEnd: 22, start: 5.65, end: 6.5 },
          { wordStart: 23, wordEnd: 24, start: 6.35, end: 7.05 },
          { wordStart: 25, wordEnd: 27, start: 6.8, end: 7.9 },
        ];

        var container = byId("sc-container");
        var tl = gsap.timeline({ paused: true });

        GROUPS.forEach(function (g, gi) {
          var groupWords = WORDS.slice(g.wordStart, g.wordEnd + 1);
          var groupText = groupWords
            .map(function (w) {
              return w.text;
            })
            .join(" ");
          var fontSize = fitFontSize(groupText, 96, "700", "'Space Grotesk', sans-serif", 1760);
          var grp = document.createElement("div");
          grp.className = "sc-group";
          grp.id = "sc-grp-" + gi;

          groupWords.forEach(function (w, i) {
            var wi = g.wordStart + i;
            var wordWrap = document.createElement("span");
            wordWrap.className = "sc-word-wrap";
            wordWrap.id = "sc-ww-" + wi;
            wordWrap.style.fontSize = fontSize + "px";

            var real = document.createElement("span");
            real.className = "sc-real";
            real.id = "sc-real-" + wi;
            real.textContent = w.text;
            wordWrap.appendChild(real);

            var scr0 = document.createElement("span");
            scr0.className = "sc-scr0";
            scr0.id = "sc-scr0-" + wi;
            scr0.textContent = scrambleChars(wi * 1000 + 0, w.text.length);
            wordWrap.appendChild(scr0);

            var scr1 = document.createElement("span");
            scr1.className = "sc-scr1";
            scr1.id = "sc-scr1-" + wi;
            scr1.textContent = scrambleChars(wi * 1000 + 1, w.text.length);
            wordWrap.appendChild(scr1);

            grp.appendChild(wordWrap);
          });

          container.appendChild(grp);

          tl.set(grp, { visibility: "visible", opacity: 0 }, g.start);
          tl.fromTo(grp, { opacity: 0 }, { opacity: 1, duration: 0.1 }, g.start);

          groupWords.forEach(function (w, i) {
            var wi = g.wordStart + i;
            var realEl = byId("sc-real-" + wi);
            var scr0El = byId("sc-scr0-" + wi);
            var scr1El = byId("sc-scr1-" + wi);

            tl.set(scr0El, { autoAlpha: 1 }, w.start);
            tl.set(scr1El, { autoAlpha: 1 }, w.start + 0.1);
            tl.set(scr0El, { autoAlpha: 0 }, w.start + 0.1);
            tl.set(realEl, { autoAlpha: 1 }, w.start + 0.2);
            tl.set(scr1El, { autoAlpha: 0 }, w.start + 0.2);
          });

          tl.to(grp, { opacity: 0, duration: 0.12 }, g.end - 0.12);
          tl.set(grp, { opacity: 0, visibility: "hidden" }, g.end);
        });

        timelines["caption-matrix-decode"] = tl;
      })();
    
return Object.values(timelines)[0];
}
