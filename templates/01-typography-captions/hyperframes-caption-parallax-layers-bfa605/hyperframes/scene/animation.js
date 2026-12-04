import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      var DURATION = 8;
      var BEHIND_WIDTH = 1800;
      var FRONT_WIDTH = 1750;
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

      // behind=red 3D emphasis words, front=normal white words
      var BLOCKS = [
        { behind: null, front: [[0], [1], [2]] },
        { behind: [[3]], front: [[4], [5]] },
        { behind: [[6]], front: [[7]] },
        { behind: [[8]], front: [[9], [10], [11]] },
        { behind: [[12]], front: [[13], [14]] },
        { behind: [[15]], front: [[16]] },
        { behind: null, front: [[17], [18]] },
        { behind: null, front: [[19], [20], [21], [22]] },
        { behind: [[24]], front: [[23], [25], [26]] },
        { behind: [[27]], front: null },
      ];

      var behindStage = byId("behind-stage");
      var frontStage = byId("front-stage");

      BLOCKS.forEach(function (block, bi) {
        var bEl = document.createElement("div");
        bEl.className = "caption-block";
        bEl.id = "bb" + bi;
        if (block.behind) {
          var behindText = block.behind
            .map(function (wi_arr) {
              return W[wi_arr[0]].text;
            })
            .join(" ");
          var behindSize = fitFontSize(behindText, 220, "400", "Instrument Serif", BEHIND_WIDTH);
          var bLine = document.createElement("div");
          bLine.className = "caption-line caption-line--behind";
          block.behind.forEach(function (wi_arr, wi) {
            var span = document.createElement("span");
            span.className = "word word--behind";
            span.id = "bb" + bi + "w" + wi;
            span.textContent = W[wi_arr[0]].text;
            span.style.fontSize = behindSize + "px";
            bLine.appendChild(span);
          });
          bEl.appendChild(bLine);
        }
        behindStage.appendChild(bEl);

        var fEl = document.createElement("div");
        fEl.className = "caption-block";
        fEl.id = "fb" + bi;
        if (block.front) {
          var frontText = block.front
            .map(function (wi_arr) {
              return W[wi_arr[0]].text;
            })
            .join(" ");
          var frontSize = fitFontSize(frontText, 130, "400", "Instrument Serif", FRONT_WIDTH);
          var fLine = document.createElement("div");
          fLine.className = "caption-line";
          block.front.forEach(function (wi_arr, wi) {
            var span = document.createElement("span");
            var isItalic = wi_arr[0] === 7 || wi_arr[0] === 18; // frame., timeline.
            span.className = "word " + (isItalic ? "word--front-italic" : "word--front-normal");
            span.id = "fb" + bi + "w" + wi;
            span.textContent = W[wi_arr[0]].text;
            span.style.fontSize = frontSize + "px";
            fLine.appendChild(span);
          });
          fEl.appendChild(fLine);
        }
        frontStage.appendChild(fEl);
      });

      var allBehind = BLOCKS.map(function (_, i) {
        return byId("bb" + i);
      });
      var allFront = BLOCKS.map(function (_, i) {
        return byId("fb" + i);
      });

      function applyBehindScales() {
        BLOCKS.forEach(function (block, bi) {
          if (block.behind) {
            var line = allBehind[bi].querySelector(".caption-line");
            if (line) {
              var natW = line.scrollWidth;
              if (natW > 0) {
                var s = BEHIND_WIDTH / natW;
                line.style.transform = "scaleX(" + s + ") scaleY(2.8)";
              }
            }
          }
        });
      }
      applyBehindScales();

      timelines = timelines || {};
      var tl = gsap.timeline({ paused: true });

      function blockStart(bi) {
        var b = BLOCKS[bi];
        var firstIdx = b.behind ? b.behind[0][0] : b.front[0][0];
        return W[firstIdx].start;
      }

      BLOCKS.forEach(function (block, bi) {
        var start = blockStart(bi);
        var nextStart = bi < BLOCKS.length - 1 ? blockStart(bi + 1) : DURATION;
        var bEl = allBehind[bi];
        var fEl = allFront[bi];

        allBehind.forEach(function (other, oi) {
          if (oi !== bi) tl.set(other, { opacity: 0 }, start);
        });
        allFront.forEach(function (other, oi) {
          if (oi !== bi) tl.set(other, { opacity: 0 }, start);
        });

        if (block.behind) {
          tl.set(bEl, { opacity: 1 }, start);
          block.behind.forEach(function (wi_arr, wi) {
            var wordEl = byId("bb" + bi + "w" + wi);
            var wordStart = W[wi_arr[0]].start;
            tl.set(wordEl, { opacity: 0 }, start);
            tl.to(wordEl, { opacity: 1, duration: ENTRY_DUR, ease: "power2.out" }, wordStart);
          });
        }

        if (block.front) {
          tl.set(fEl, { opacity: 1 }, start);
          block.front.forEach(function (wi_arr, wi) {
            var wordEl = byId("fb" + bi + "w" + wi);
            var wordStart = W[wi_arr[0]].start;
            tl.set(wordEl, { opacity: 0 }, start);
            tl.set(wordEl, { opacity: 1 }, wordStart);
          });
        }

        tl.set(bEl, { opacity: 0 }, nextStart);
        tl.set(fEl, { opacity: 0 }, nextStart);
      });

      tl.to({}, { duration: DURATION }, 0);
      timelines["caption-parallax-layers"] = tl;

      document.fonts.ready.then(function () {
        applyBehindScales();
      });
    
return Object.values(timelines)[0];
}
