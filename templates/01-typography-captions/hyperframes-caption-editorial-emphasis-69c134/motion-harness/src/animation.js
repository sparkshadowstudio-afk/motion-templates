import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      var DURATION = 8;
      var SAFE_WIDTH = 1800;
      var ENTRY_DUR = 0.1;
      var SLIDE_DUR = 0.2;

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

      // Generic transcript words
      var W = [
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

      // Block layout: [wordIndex, type] — n=normal, i=italic, e=emphasis(large)
      // Emphasis words: HyperFrames(8), HTML(12), professional(15), code(24), cinema.(27)
      var BLOCKS = [
        {
          line1: [
            [0, "n"],
            [1, "n"],
            [2, "n"],
          ],
          line2: [
            [3, "n"],
            [4, "n"],
          ],
        },
        {
          line1: [
            [5, "n"],
            [6, "n"],
          ],
          line2: [[7, "e"]],
        },
        { line1: [[8, "e"]], line2: null },
        {
          line1: [
            [9, "n"],
            [10, "n"],
            [11, "n"],
          ],
          line2: [[12, "e"]],
        },
        {
          line1: [
            [13, "n"],
            [14, "n"],
          ],
          line2: [[15, "e"]],
        },
        {
          line1: [
            [16, "n"],
            [17, "n"],
          ],
          line2: null,
        },
        {
          line1: [[18, "n"]],
          line2: [
            [19, "n"],
            [20, "n"],
          ],
        },
        {
          line1: [
            [21, "n"],
            [22, "n"],
          ],
          line2: null,
        },
        {
          line1: [
            [23, "i"],
            [24, "e"],
          ],
          line2: null,
        },
        {
          line1: [
            [25, "n"],
            [26, "n"],
          ],
          line2: [[27, "e"]],
        },
      ];

      var CLASS_MAP = { n: "word word--normal", i: "word word--italic", e: "word word--emphasis" };

      function computeLineSize(linePairs) {
        var hasEmphasis = linePairs.some(function (p) {
          return p[1] === "e";
        });
        if (hasEmphasis) {
          var lineText = linePairs
            .map(function (p) {
              return W[p[0]].text;
            })
            .join(" ");
          return fitFontSize(lineText, 180, "800", "Playfair Display", SAFE_WIDTH);
        }
        var lineText = linePairs
          .map(function (p) {
            return W[p[0]].text;
          })
          .join(" ");
        return fitFontSize(lineText, 86, "400", "Inter", SAFE_WIDTH);
      }

      function buildBlocks() {
        var stage = byId("caption-stage");
        BLOCKS.forEach(function (block, bi) {
          var el = document.createElement("div");
          el.className = "caption-block";
          el.id = "b" + bi;

          var l1Size = computeLineSize(block.line1);
          var l1 = document.createElement("div");
          l1.className = "caption-line";
          l1.id = "b" + bi + "L1";
          block.line1.forEach(function (pair, wi) {
            var span = document.createElement("span");
            span.className = CLASS_MAP[pair[1]];
            span.id = "b" + bi + "L1w" + wi;
            span.textContent = W[pair[0]].text;
            if (pair[1] === "e") {
              span.style.fontSize = l1Size + "px";
            } else {
              span.style.fontSize = l1Size + "px";
            }
            l1.appendChild(span);
          });
          el.appendChild(l1);

          if (block.line2) {
            var l2Size = computeLineSize(block.line2);
            var l2 = document.createElement("div");
            l2.className = "caption-line";
            l2.id = "b" + bi + "L2";
            block.line2.forEach(function (pair, wi) {
              var span = document.createElement("span");
              span.className = CLASS_MAP[pair[1]];
              span.id = "b" + bi + "L2w" + wi;
              span.textContent = W[pair[0]].text;
              if (pair[1] === "e") {
                span.style.fontSize = l2Size + "px";
              } else {
                span.style.fontSize = l2Size + "px";
              }
              l2.appendChild(span);
            });
            el.appendChild(l2);
          }

          stage.appendChild(el);
        });
      }

      buildBlocks();

      // Scale blocks that exceed safe width
      (function fitBlocks() {
        BLOCKS.forEach(function (block, bi) {
          var el = byId("b" + bi);
          el.style.opacity = "1";
          el.style.position = "relative";
          var lines = el.querySelectorAll(".caption-line");
          var maxW = 0;
          lines.forEach(function (line) {
            if (line.scrollWidth > maxW) maxW = line.scrollWidth;
          });
          if (maxW > SAFE_WIDTH) {
            var s = SAFE_WIDTH / maxW;
            el.style.transform = "scale(" + s + ")";
          }
          el.style.opacity = "0";
          el.style.position = "";
        });
      })();

      timelines = timelines || {};
      var tl = gsap.timeline({ paused: true });

      var allEls = BLOCKS.map(function (_, i) {
        return byId("b" + i);
      });

      function blockStart(bi) {
        return W[BLOCKS[bi].line1[0][0]].start;
      }

      BLOCKS.forEach(function (block, bi) {
        var el = allEls[bi];
        var start = blockStart(bi);
        var nextStart = bi < BLOCKS.length - 1 ? blockStart(bi + 1) : DURATION;

        allEls.forEach(function (other, oi) {
          if (oi !== bi) tl.set(other, { opacity: 0 }, start);
        });
        tl.set(el, { opacity: 1 }, start);

        block.line1.forEach(function (pair, wi) {
          var wordEl = byId("b" + bi + "L1w" + wi);
          var wordStart = W[pair[0]].start;
          tl.set(wordEl, { opacity: 0, scale: 1.12, transformOrigin: "0% 100%" }, start);
          tl.to(
            wordEl,
            { opacity: 1, scale: 1, duration: ENTRY_DUR, ease: "power2.out" },
            wordStart,
          );
        });

        if (block.line2) {
          var hasEmphasis = block.line2.some(function (p) {
            return p[1] === "e";
          });
          var l2El = byId("b" + bi + "L2");
          if (hasEmphasis) {
            var l2Start = W[block.line2[0][0]].start;
            tl.set(l2El, { opacity: 0, x: -1920 }, start);
            tl.to(l2El, { opacity: 1, x: 0, duration: SLIDE_DUR, ease: "power2.out" }, l2Start);
          } else {
            tl.set(l2El, { opacity: 1 }, start);
            block.line2.forEach(function (pair, wi) {
              var wordEl = byId("b" + bi + "L2w" + wi);
              var wordStart = W[pair[0]].start;
              tl.set(wordEl, { opacity: 0, scale: 1.12, transformOrigin: "0% 100%" }, start);
              tl.to(
                wordEl,
                { opacity: 1, scale: 1, duration: ENTRY_DUR, ease: "power2.out" },
                wordStart,
              );
            });
          }
        }

        tl.set(el, { opacity: 0 }, nextStart);
      });

      tl.to({}, { duration: DURATION }, 0);
      timelines["caption-editorial-emphasis"] = tl;
    
return Object.values(timelines)[0];
}
