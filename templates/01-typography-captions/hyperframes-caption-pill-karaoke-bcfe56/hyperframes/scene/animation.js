import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      var DURATION = 8;
      var SAFE_ZONE_WIDTH = 1400;
      var PILL_MAX_WIDTH = 1400;
      var PILL_MIN_PADDING_X = 30;
      var PILL_MAX_PADDING_X = 60;
      var FONT_WIDTH_SAFETY = 1.18;
      var FONT_FAMILY = "Poppins";
      var FONT_WEIGHT = "700";
      var BASE_FONT_SIZE = 72;
      var MIN_FONT_SIZE = 52;
      var MAX_WORDS_PER_GROUP = 4;
      var WORD_SPACING = 16;
      var PAUSE_THRESHOLD = 0.1;
      var GROUP_END_BUFFER = 0.3;
      var COLOR_INACTIVE = "#A6A6A6";
      var COLOR_ACTIVE = "#1C1E1D";
      var COLOR_FADE_DURATION = 0.1;
      var WORD_FADE_LEAD = 0.05;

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
            var text = String(item.word || item.text || "").trim();
            return {
              text: text,
              start: Math.max(0, Number(item.start) || 0),
              end: Math.min(DURATION, Math.max(Number(item.start) || 0, Number(item.end) || 0)),
            };
          })
          .filter(function (w) {
            return w.text.length > 0;
          });
      }

      var measureCanvas = document.createElement("canvas");
      var measureContext = measureCanvas.getContext("2d");

      function measureWordWidth(text, fontSize) {
        measureContext.font = FONT_WEIGHT + " " + fontSize + "px " + FONT_FAMILY;
        return measureContext.measureText(text).width * FONT_WIDTH_SAFETY;
      }

      function measureLineWidth(words, fontSize) {
        return words.reduce(function (total, word, index) {
          return (
            total + measureWordWidth(word.text.toLowerCase(), fontSize) + (index ? WORD_SPACING : 0)
          );
        }, 0);
      }

      function splitLinesForGroup(words, fontSize) {
        var maxLineWidth = PILL_MAX_WIDTH - PILL_MIN_PADDING_X * 2;
        if (
          words.some(function (w) {
            return measureWordWidth(w.text.toLowerCase(), fontSize) > maxLineWidth;
          })
        ) {
          return null;
        }
        if (measureLineWidth(words, fontSize) <= maxLineWidth) return [words];
        var bestSplit = null;
        var bestImbalance = Infinity;
        for (var split = 1; split < words.length; split++) {
          var firstLine = words.slice(0, split);
          var secondLine = words.slice(split);
          var firstWidth = measureLineWidth(firstLine, fontSize);
          var secondWidth = measureLineWidth(secondLine, fontSize);
          if (firstWidth <= maxLineWidth && secondWidth <= maxLineWidth) {
            var imbalance = Math.abs(firstWidth - secondWidth);
            if (imbalance < bestImbalance) {
              bestSplit = [firstLine, secondLine];
              bestImbalance = imbalance;
            }
          }
        }
        return bestSplit;
      }

      function fitsInTwoLinesAtSize(words, fontSize) {
        return splitLinesForGroup(words, fontSize) !== null;
      }

      function planPillLayout(words, fontSize) {
        var lines = splitLinesForGroup(words, fontSize) || [words];
        var widestLine = lines.reduce(function (max, lineWords) {
          return Math.max(max, measureLineWidth(lineWords, fontSize));
        }, 0);
        var availablePadding = Math.floor((PILL_MAX_WIDTH - widestLine) / 2);
        var padX = Math.max(PILL_MIN_PADDING_X, Math.min(PILL_MAX_PADDING_X, availablePadding));
        var pillWidth = Math.min(PILL_MAX_WIDTH, Math.ceil(widestLine + padX * 2));
        return { lines: lines, padX: padX, pillWidth: pillWidth };
      }

      function makeGroups(words) {
        var groups = [];
        var current = [];
        words.forEach(function (word, index) {
          var testGroup = current.concat([word]);
          var nextWord = words[index + 1];
          var wouldExceedMaxWords = testGroup.length > MAX_WORDS_PER_GROUP;
          var wouldExceedTwoLines = !fitsInTwoLinesAtSize(testGroup, BASE_FONT_SIZE);
          if (wouldExceedMaxWords || wouldExceedTwoLines) {
            if (current.length) {
              groups.push({
                words: current.slice(),
                start: current[0].start,
                end: current[current.length - 1].end,
              });
            }
            current = [word];
            return;
          }
          current.push(word);
          var hasPunctuation = /[,.:!?]$/.test(word.text);
          var pauseDuration = nextWord ? nextWord.start - word.end : 0;
          var hasNaturalPause = pauseDuration >= PAUSE_THRESHOLD;
          var maxWordsReached = current.length >= MAX_WORDS_PER_GROUP;
          if (maxWordsReached || !nextWord || hasPunctuation || hasNaturalPause) {
            groups.push({
              words: current.slice(),
              start: current[0].start,
              end: current[current.length - 1].end,
            });
            current = [];
          }
        });
        if (current.length)
          groups.push({
            words: current.slice(),
            start: current[0].start,
            end: current[current.length - 1].end,
          });
        return groups;
      }

      function fontSizeForGroup(words) {
        var size = BASE_FONT_SIZE;
        while (size > MIN_FONT_SIZE && !fitsInTwoLinesAtSize(words, size)) {
          size -= 2;
        }
        return size;
      }

      function buildCaptions(groups) {
        var stage = byId("caption-stage");
        groups.forEach(function (group, groupIndex) {
          var groupEl = document.createElement("div");
          var pillEl = document.createElement("div");
          var copyEl = document.createElement("div");
          var fontSize = fontSizeForGroup(group.words);
          groupEl.id = "caption-group-" + groupIndex;
          groupEl.className = "caption-group";
          pillEl.className = "caption-pill";
          copyEl.className = "caption-copy";
          copyEl.style.fontSize = fontSize + "px";
          var indexedWords = group.words.map(function (word, wordIndex) {
            return { text: word.text, start: word.start, end: word.end, wordIndex: wordIndex };
          });
          var layout = planPillLayout(indexedWords, fontSize);
          pillEl.style.width = layout.pillWidth + "px";
          pillEl.style.paddingLeft = layout.padX + "px";
          pillEl.style.paddingRight = layout.padX + "px";
          layout.lines.slice(0, 2).forEach(function (lineWords) {
            var lineEl = document.createElement("div");
            lineEl.className = "caption-line";
            lineWords.forEach(function (word) {
              var wordEl = document.createElement("span");
              wordEl.id = "caption-word-" + groupIndex + "-" + word.wordIndex;
              wordEl.className = "caption-word";
              wordEl.textContent = word.text.toLowerCase();
              lineEl.appendChild(wordEl);
            });
            copyEl.appendChild(lineEl);
          });
          pillEl.appendChild(copyEl);
          groupEl.appendChild(pillEl);
          stage.appendChild(groupEl);
        });
      }

      var WORDS = normalizeWords(TRANSCRIPT);
      var GROUPS = makeGroups(WORDS);
      buildCaptions(GROUPS);

      timelines = timelines || {};
      var tl = gsap.timeline({ paused: true });

      GROUPS.forEach(function (group, groupIndex) {
        var groupEl = byId("caption-group-" + groupIndex);
        var nextGroup = GROUPS[groupIndex + 1];
        var isLastGroup = groupIndex === GROUPS.length - 1;
        var effectiveEnd = isLastGroup
          ? DURATION
          : Math.min(nextGroup.start, group.end + GROUP_END_BUFFER);
        var visibleStart = Math.max(0, group.start);
        var visibleEnd = Math.max(visibleStart + 0.01, effectiveEnd);

        tl.set(groupEl, { opacity: 1 }, visibleStart);
        tl.set(groupEl, { opacity: 0 }, visibleEnd);

        group.words.forEach(function (word, wordIndex) {
          var wordEl = byId("caption-word-" + groupIndex + "-" + wordIndex);
          var isFirstWord = wordIndex === 0;
          var wordStart = Math.max(visibleStart, word.start - WORD_FADE_LEAD);
          tl.set(wordEl, { color: isFirstWord ? COLOR_ACTIVE : COLOR_INACTIVE }, visibleStart);
          if (isFirstWord) return;
          tl.to(
            wordEl,
            { color: COLOR_ACTIVE, duration: COLOR_FADE_DURATION, ease: "none" },
            wordStart,
          );
        });
      });

      timelines["caption-pill-karaoke"] = tl;
    
return Object.values(timelines)[0];
}
