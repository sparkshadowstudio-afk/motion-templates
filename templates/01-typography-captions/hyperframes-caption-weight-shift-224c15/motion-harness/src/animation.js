import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      var DURATION = 8;
      var SAFE_ZONE_WIDTH = 1400;
      var MAX_LINE_WIDTH = SAFE_ZONE_WIDTH - 40;
      var CAPTION_FONT_SIZE = 72;
      var MAX_WORDS_PER_GROUP = 4;
      var WORD_SPACING = 12;
      var PAUSE_THRESHOLD = 0.1;
      var ENTRY_DURATION = 100 / 1000;
      var WEIGHT_TRANSITION = 100 / 1000;
      var FONT_WIDTH_SAFETY = 1.14;
      var FONT_WEIGHT_LIGHT = 300;
      var FONT_WEIGHT_BOLD = 700;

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

      function normalizeWords(rawWords) {
        return rawWords
          .map(function (item) {
            return {
              text: String(item.word || item.text || "").trim(),
              start: Math.max(0, Number(item.start) || 0),
              end: Math.min(DURATION, Math.max(Number(item.start) || 0, Number(item.end) || 0)),
            };
          })
          .filter(function (word) {
            return word.text.length > 0;
          });
      }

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

      var measureCanvas = document.createElement("canvas");
      var measureContext = measureCanvas.getContext("2d");
      measureContext.font = "700 " + CAPTION_FONT_SIZE + "px Montserrat";

      function measureWord(word) {
        return measureContext.measureText(word.text.toLowerCase()).width * FONT_WIDTH_SAFETY;
      }

      function measureLineWidth(words) {
        return words.reduce(function (total, word, index) {
          return total + measureWord(word) + (index ? WORD_SPACING : 0);
        }, 0);
      }

      function fitsInTwoLines(words) {
        return measureLineWidth(words) <= MAX_LINE_WIDTH * 1.8;
      }

      function splitLines(words) {
        if (words.length < 2) {
          return [{ words: words, startIndex: 0 }];
        }
        var bestSplit = Math.ceil(words.length / 2);
        var bestDiff = Infinity;
        for (var s = 1; s < words.length; s++) {
          var w1 = measureLineWidth(words.slice(0, s));
          var w2 = measureLineWidth(words.slice(s));
          if (w1 <= MAX_LINE_WIDTH && w2 <= MAX_LINE_WIDTH) {
            var diff = Math.abs(w1 - w2);
            if (diff < bestDiff) {
              bestDiff = diff;
              bestSplit = s;
            }
          }
        }
        var result = [];
        var line1 = words.slice(0, bestSplit);
        var line2 = words.slice(bestSplit);
        if (line1.length) result.push({ words: line1, startIndex: 0 });
        if (line2.length) result.push({ words: line2, startIndex: line1.length });
        return result;
      }

      function avoidSingleWordGroups(groups) {
        var out = [];
        groups.forEach(function (group) {
          if (
            group.words.length === 1 &&
            out.length > 0 &&
            out[out.length - 1].words.length < MAX_WORDS_PER_GROUP
          ) {
            out[out.length - 1] = makeGroup(out[out.length - 1].words.concat(group.words));
          } else {
            out.push(group);
          }
        });

        for (var i = 0; i < out.length; i++) {
          if (out[i].words.length !== 1) continue;
          if (i + 1 < out.length && out[i + 1].words.length < MAX_WORDS_PER_GROUP) {
            out[i] = makeGroup(out[i].words.concat(out[i + 1].words));
            out.splice(i + 1, 1);
          } else if (i > 0 && out[i - 1].words.length < MAX_WORDS_PER_GROUP) {
            out[i - 1] = makeGroup(out[i - 1].words.concat(out[i].words));
            out.splice(i, 1);
            i--;
          }
        }

        return out;
      }

      function makeGroups(words) {
        var groups = [];
        var current = [];
        words.forEach(function (word, index) {
          var nextWord = words[index + 1];
          var testGroup = current.concat([word]);
          if (testGroup.length > MAX_WORDS_PER_GROUP || !fitsInTwoLines(testGroup)) {
            if (current.length) groups.push(makeGroup(current));
            current = [word];
            return;
          }
          current.push(word);
          var punctuation = /[,.:!?]$/.test(word.text);
          var pause = nextWord ? nextWord.start - word.end : 0;
          if (
            !nextWord ||
            punctuation ||
            pause >= PAUSE_THRESHOLD ||
            current.length >= MAX_WORDS_PER_GROUP
          ) {
            groups.push(makeGroup(current));
            current = [];
          }
        });
        if (current.length) groups.push(makeGroup(current));
        return avoidSingleWordGroups(groups);
      }

      function makeGroup(words) {
        return {
          words: words.slice(),
          lines: splitLines(words),
          start: words[0].start,
          end: words[words.length - 1].end,
        };
      }

      function buildCaptions(groups) {
        var stage = byId("caption-stage");
        groups.forEach(function (group, groupIndex) {
          var groupText = group.words
            .map(function (w) {
              return w.text.toLowerCase();
            })
            .join(" ");
          var computedSize = fitFontSize(
            groupText,
            CAPTION_FONT_SIZE,
            "700",
            "Montserrat",
            MAX_LINE_WIDTH,
          );
          var groupEl = document.createElement("div");
          var copyEl = document.createElement("div");
          groupEl.id = "caption-group-" + groupIndex;
          groupEl.className = "caption-group";
          copyEl.className = "caption-copy";
          group.lines.forEach(function (line, lineIndex) {
            var lineEl = document.createElement("div");
            lineEl.className = "caption-line";
            lineEl.id = "caption-group-" + groupIndex + "-line-" + lineIndex;
            lineEl.style.fontWeight = lineIndex === 0 ? FONT_WEIGHT_BOLD : FONT_WEIGHT_LIGHT;
            lineEl.style.fontSize = computedSize + "px";
            line.words.forEach(function (word, wordIndex) {
              var wordEl = document.createElement("span");
              wordEl.textContent = word.text.toLowerCase();
              wordEl.style.display = "inline-block";
              lineEl.appendChild(wordEl);
            });
            copyEl.appendChild(lineEl);
          });
          groupEl.appendChild(copyEl);
          stage.appendChild(groupEl);
        });
      }

      var WORDS = normalizeWords(TRANSCRIPT);
      var GROUPS = makeGroups(WORDS);
      buildCaptions(GROUPS);

      timelines = timelines || {};
      var tl = gsap.timeline({ paused: true });

      var visibleStarts = GROUPS.map(function (group, groupIndex) {
        var prev = GROUPS[groupIndex - 1];
        var availableGap = prev ? Math.max(0, group.start - prev.end) : ENTRY_DURATION;
        var entryLead = Math.min(ENTRY_DURATION, availableGap);
        return Math.max(0, group.start - entryLead);
      });

      var allGroupEls = GROUPS.map(function (_, i) {
        return byId("caption-group-" + i);
      });

      GROUPS.forEach(function (group, groupIndex) {
        var groupEl = allGroupEls[groupIndex];
        var visibleStart = visibleStarts[groupIndex];
        var visibleEnd = groupIndex < GROUPS.length - 1 ? visibleStarts[groupIndex + 1] : DURATION;

        allGroupEls.forEach(function (otherEl, otherIndex) {
          if (otherIndex !== groupIndex) tl.set(otherEl, { opacity: 0 }, visibleStart);
        });

        tl.set(groupEl, { opacity: 0, scale: 0.85 }, visibleStart);
        tl.to(
          groupEl,
          { opacity: 1, scale: 1, duration: ENTRY_DURATION, ease: "power3.out", force3D: true },
          visibleStart,
        );

        if (group.lines.length === 2) {
          var line1El = byId("caption-group-" + groupIndex + "-line-0");
          var line2El = byId("caption-group-" + groupIndex + "-line-1");
          var line2FirstWord = group.lines[1].words[0];
          var switchTime = line2FirstWord.start;

          tl.to(
            line1El,
            { fontWeight: FONT_WEIGHT_LIGHT, duration: WEIGHT_TRANSITION, ease: "power2.out" },
            switchTime,
          );
          tl.to(
            line2El,
            { fontWeight: FONT_WEIGHT_BOLD, duration: WEIGHT_TRANSITION, ease: "power2.out" },
            switchTime,
          );
        }

        tl.set(groupEl, { opacity: 0 }, visibleEnd);
      });

      timelines["caption-weight-shift"] = tl;
    
return Object.values(timelines)[0];
}
