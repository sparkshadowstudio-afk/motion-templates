import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;
root.querySelector('[data-mh-copy="copy6"]').textContent=p.copy6;
root.querySelector('[data-mh-copy="copy7"]').textContent=p.copy7;
root.querySelector('[data-mh-copy="copy8"]').textContent=p.copy8;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      (function () {
        "use strict";

        /* -------- variables -------- */
        var vars = {botName:p.copy1,userMessage:p.copy2,ecSub:p.copy7,ecFooter:p.copy8};

        function text(value, fallback, max) {
          if (typeof value !== "string") return fallback;
          var t = value.trim();
          if (!t) return fallback;
          return t.length > max ? t.slice(0, max) : t;
        }

        var botName = text(vars.botName, "Assistant", 24);
        var userMessage = text(vars.userMessage, "How do I turn my HTML into real video?", 60);
        var answer1 = text(
          vars.answer1,
          "You do not need an editor. HyperFrames renders the HTML you already write into deterministic, pixel-perfect video.",
          220,
        );
        var answer2 = text(vars.answer2, "It is markup, not magic.", 120);
        var answer3 = text(vars.answer3, "What you get out of the box:", 120);
        var bullets = [
          text(vars.bullet1, "A catalog of motion primitives you install and own", 90),
          text(vars.bullet2, "GSAP timelines that seek to any frame", 90),
          text(vars.bullet3, "4K renders from a single CLI command", 90),
        ];

        byId("acr-htitle").textContent = botName;
        byId("acr-bubble").textContent = userMessage;
        byId("acr-echead").innerHTML = "";
        text(vars.ecHeadline, "It's not magic.|It's HTML.", 60)
          .split("|")
          .forEach(function (line, i) {
            var head = byId("acr-echead");
            if (i > 0) head.appendChild(document.createElement("br"));
            head.appendChild(document.createTextNode(line));
          });
        byId("acr-ecsub").textContent = text(
          vars.ecSub,
          "Open-source video rendering — write HTML, ship pixel-perfect video.",
          140,
        );
        root.querySelector("#acr-eccta .acr-lbl").textContent = text(
          vars.ecCta,
          "Try HyperFrames",
          30,
        );
        byId("acr-ecfoot").textContent = text(
          vars.ecFooter,
          "HYPERFRAMES.HEYGEN.COM",
          40,
        );

        /* -------- build the answer DOM: paragraphs of word spans, then bullets -------- */
        var answerEl = byId("acr-answer");
        var wordEls = [];
        function addPara(str) {
          var p = document.createElement("p");
          p.className = "acr-ap";
          str.split(/\s+/).forEach(function (word, i) {
            if (i > 0) p.appendChild(document.createTextNode(" "));
            var s = document.createElement("span");
            s.className = "acr-w";
            s.textContent = word;
            p.appendChild(s);
            wordEls.push(s);
          });
          answerEl.appendChild(p);
        }
        addPara(answer1);
        addPara(answer2);
        addPara(answer3);
        bullets.forEach(function (b) {
          var row = document.createElement("div");
          row.className = "acr-ali";
          var mark = document.createElement("span");
          mark.className = "acr-mark acr-w";
          mark.textContent = "•";
          row.appendChild(mark);
          wordEls.push(mark);
          var body = document.createElement("div");
          body.className = "acr-alitext";
          b.split(/\s+/).forEach(function (word, i) {
            if (i > 0) body.appendChild(document.createTextNode(" "));
            var s = document.createElement("span");
            s.className = "acr-w";
            s.textContent = word;
            body.appendChild(s);
            wordEls.push(s);
          });
          row.appendChild(body);
          answerEl.appendChild(row);
        });

        /* -------- build the keyboard: measured key geometry -------- */
        var keysEl = byId("acr-keys");
        var ROWS = [
          { top: 83, left: 13, letters: "qwertyuiop" },
          { top: 173, left: 48, letters: "asdfghjkl" },
          { top: 263, left: 123, letters: "zxcvbnm" },
        ];
        ROWS.forEach(function (row) {
          row.letters.split("").forEach(function (ch, i) {
            var k = document.createElement("div");
            k.className = "acr-key";
            k.style.left = row.left + i * 73.7 + "px";
            k.style.top = row.top + "px";
            k.style.width = "62px";
            k.textContent = ch;
            keysEl.appendChild(k);
          });
        });
        [
          {
            left: 13,
            top: 263,
            width: 97,
            cls: " acr-gkey",
            html: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round"><path d="M12 4 L4.5 12 H8.5 V17 H15.5 V12 H19.5 Z"/></svg>',
          },
          {
            left: 640,
            top: 263,
            width: 98,
            cls: " acr-gkey",
            html: '<svg width="31" height="24" viewBox="0 0 28 20" fill="none" stroke="#000" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M9 2 H26 V18 H9 L1.5 10 Z"/><path d="M13 6.5 L20 13.5 M20 6.5 L13 13.5"/></svg>',
          },
          { left: 13, top: 353, width: 97, cls: " acr-gkey acr-num", html: "123" },
          {
            left: 118,
            top: 353,
            width: 86,
            cls: "",
            html: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="0.6" fill="#000"/><circle cx="15" cy="10" r="0.6" fill="#000"/><path d="M8 14.5 C9.5 16.5 14.5 16.5 16 14.5"/></svg>',
          },
          { left: 217, top: 353, width: 389, cls: " acr-spc", html: "space" },
          {
            left: 614,
            top: 353,
            width: 124,
            cls: " acr-gkey",
            html: '<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5 V11 H6"/><path d="M9.5 7.5 L6 11 L9.5 14.5"/></svg>',
          },
        ].forEach(function (spec) {
          var k = document.createElement("div");
          k.className = "acr-key" + spec.cls;
          k.style.left = spec.left + "px";
          k.style.top = spec.top + "px";
          k.style.width = spec.width + "px";
          k.innerHTML = spec.html;
          keysEl.appendChild(k);
        });

        /* -------- timeline -------- */
        timelines = timelines || {};
        var tl = gsap.timeline({ paused: true });

        /* keystroke and token rhythms, measured from the reference and cycled */
        var KEY_GAPS = [
          0.1, 0.033, 0.2, 0.133, 0.2, 0.033, 0.067, 0.033, 0.1, 0.067, 0.033, 0.067, 0.067, 0.067,
          0.133, 0.067, 0.033, 0.067, 0.1, 0.1, 0.067, 0.133, 0.1, 0.033, 0.1, 0.033, 0.167, 0.033,
          0.1, 0.1, 0.067, 0.133, 0.033, 0.067, 0.1, 0.033, 0.1, 0.067,
        ];
        var WORD_GAPS = [
          0.167, 0.1, 0.0, 0.367, 0.0, 0.167, 0.133, 0.1, 0.1, 0.133, 0.167, 0.133, 0.0, 0.233,
          0.167, 0.1, 0.0, 0.133, 0.133, 0.1, 0.167, 0.133, 0.1, 0.133, 0.167, 0.1, 0.133, 0.1,
          0.133,
        ];

        /* keyboard rises, composer rides it (verbatim anchors) */
        tl.fromTo("#acr-keyboard", { y: 482 }, { y: 0, duration: 0.2667, ease: "power2.out" }, 0.2);
        tl.fromTo(
          "#acr-composer",
          { y: 0 },
          { y: -497, duration: 0.2667, ease: "power2.out" },
          0.2,
        );

        /* typing: two characters land on the first beat, then the measured gaps */
        tl.set("#acr-ctext", { textContent: "", autoAlpha: 0 }, 0.001);
        var TYPE_START = 0.8637;
        tl.set("#acr-ctext", { autoAlpha: 1 }, TYPE_START);
        tl.set("#acr-ph", { autoAlpha: 0 }, TYPE_START);
        tl.set("#acr-btn-send-grey", { autoAlpha: 0 }, TYPE_START);
        tl.set("#acr-btn-send-black", { autoAlpha: 1 }, TYPE_START);
        var t = TYPE_START;
        for (var n = 2; n <= userMessage.length; n += 1) {
          tl.set("#acr-ctext", { textContent: userMessage.slice(0, n) }, t);
          t += KEY_GAPS[(n - 2) % KEY_GAPS.length];
        }
        var typeEnd = t;
        /* caret blinks on a steady half-second while typing */
        tl.set("#acr-caret", { autoAlpha: 0 }, 0.001);
        for (var c = TYPE_START, on = true; c < typeEnd; c += 0.5333, on = !on) {
          tl.set("#acr-caret", { autoAlpha: on ? 1 : 0 }, c);
        }

        /* send: bubble pops, keyboard drops, stream begins */
        var SEND = typeEnd + 0.1667;
        tl.set("#acr-caret", { autoAlpha: 0 }, SEND);
        tl.set("#acr-ctext", { textContent: "" }, SEND);
        tl.set("#acr-ph", { autoAlpha: 1 }, SEND);
        tl.set("#acr-btn-send-black", { autoAlpha: 0 }, SEND);
        tl.set("#acr-btn-stop", { autoAlpha: 1 }, SEND);
        tl.fromTo(
          "#acr-bubble",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.1667, ease: "power1.out" },
          SEND - 0.03,
        );
        tl.set("#acr-hicons-a", { autoAlpha: 0 }, SEND);
        tl.set("#acr-hicons-b", { autoAlpha: 1 }, SEND);
        tl.to("#acr-keyboard", { y: 482, duration: 0.2667, ease: "power1.inOut" }, SEND - 0.03);
        tl.to("#acr-composer", { y: 0, duration: 0.2667, ease: "power1.inOut" }, SEND - 0.03);

        /* thinking dot: the measured alpha ramp, then it yields to the words */
        var DOT_RAMP = [
          0.488, 0.53, 0.53, 0.56, 0.608, 0.687, 0.729, 0.771, 0.813, 0.867, 0.904, 0.988, 1,
        ];
        var dotStart = SEND + 0.4333;
        tl.set("#acr-dot", { autoAlpha: 0 }, 0.001);
        DOT_RAMP.forEach(function (a, i) {
          tl.set("#acr-dot", { autoAlpha: a }, dotStart + i * 0.0333);
        });
        tl.set("#acr-dot", { autoAlpha: 0 }, dotStart + 0.5667);

        /* the stream: measured token rhythm, fresh grey inking to full colour */
        var w = dotStart + 0.6333;
        wordEls.forEach(function (el, i) {
          if (i > 0) w += WORD_GAPS[i % WORD_GAPS.length];
          tl.set(el, { opacity: 1 }, w);
          tl.fromTo(
            el,
            { color: "#767676" },
            { color: "#141414", duration: 0.2667, ease: "none" },
            w,
          );
        });

        /* stream ends: stop button returns to send */
        tl.set("#acr-btn-stop", { autoAlpha: 0 }, w + 0.4667);
        tl.set("#acr-btn-send-black", { autoAlpha: 1 }, w + 0.4667);

        /* end card */
        tl.set("#acr-endcard-inner", { opacity: 0 }, 0.001);
        tl.fromTo(
          "#acr-endcard-inner",
          { opacity: 0 },
          { opacity: 1, duration: 0.3167, ease: "none" },
          15.8333,
        );

        timelines["ai-chat-reveal"] = tl;
      })();
    
return Object.values(timelines)[0];
}
