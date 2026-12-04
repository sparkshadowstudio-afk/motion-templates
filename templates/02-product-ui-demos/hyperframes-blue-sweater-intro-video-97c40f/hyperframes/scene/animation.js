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

      const promptEl = root.querySelector("#promptText");
      const promptText = promptEl.textContent.replace(/\s+/g, " ").trim();
      promptEl.textContent = "";
      for (const char of promptText) {
        const span = document.createElement("span");
        span.textContent = char;
        promptEl.appendChild(span);
      }

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

      tl.set(["#warmup", "#intro", "#burst", "#brand", "#ui"], { opacity: 0 });
      tl.set("#cursor", { x: 690, y: 846, rotation: -8, scale: 0.72, opacity: 0 });
      tl.set(".panel-full", { opacity: 0 });
      tl.set(".panel-thinking", { opacity: 0 });
      tl.set(".prompt-text span", { opacity: 0 });
      tl.set("#sendFull", { opacity: 0, scale: 0.84 });
      tl.set([".selection-box", ".intro-remnant", ".frag", ".final-wordmark"], { opacity: 0 });
      tl.set([".x-result", ".social-card"], { opacity: 0 });
      tl.set(".x-trigger", { scale: 1 });

      tl.to("#warmup", { opacity: 1, duration: 0.01 }, 0);
      tl.fromTo(
        "#warmBlock",
        { x: -820, scaleX: 0.42, opacity: 0, filter: "blur(14px)" },
        { x: -25, scaleX: 1, opacity: 1, filter: "blur(0px)", duration: 0.22, ease: "power2.out" },
        0.02,
      );
      tl.to(
        "#warmBlock",
        { x: 620, opacity: 0, filter: "blur(18px)", duration: 0.24, ease: "power2.in" },
        0.25,
      );
      tl.to("#warmup", { opacity: 0, duration: 0.08 }, 0.4);

      tl.to("#intro", { opacity: 1, duration: 0.1 }, 0.44);
      tl.fromTo(
        "#introTitle",
        { opacity: 0, y: 26, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.46, ease: "expo.out" },
        0.48,
      );
      tl.to("#cursor", { opacity: 1, duration: 0.12 }, 0.44);
      tl.to(
        "#cursor",
        { x: 942, y: 604, rotation: -3, duration: 0.36, ease: "power2.inOut", overwrite: "auto" },
        0.44,
      );
      tl.to(
        "#cursor",
        { x: 982, y: 642, rotation: -6, duration: 0.24, ease: "power2.inOut", overwrite: "auto" },
        1.28,
      );
      tl.to(
        "#introTitle",
        { opacity: 0.26, filter: "blur(4px)", duration: 0.03, ease: "power2.in" },
        1.43,
      );
      tl.fromTo(
        ".intro-remnant",
        { opacity: 0, x: 0, y: 0, filter: "blur(2px)" },
        {
          opacity: 0.32,
          x: (index) => [-22, 8, 32, -10][index],
          y: (index) => [-10, 5, -18, 28][index],
          filter: "blur(7px)",
          duration: 0.055,
          stagger: 0.004,
          ease: "power2.out",
        },
        1.435,
      );
      tl.to(
        "#introTitle",
        { opacity: 0, y: -8, filter: "blur(10px)", duration: 0.08, ease: "power2.in" },
        1.47,
      );
      tl.to(
        ".intro-remnant",
        { opacity: 0, filter: "blur(11px)", duration: 0.07, ease: "power2.in" },
        1.49,
      );
      tl.to("#intro", { opacity: 0, duration: 0.06 }, 1.56);

      tl.to("#burst", { opacity: 1, duration: 0.02 }, 1.4);
      tl.fromTo(
        ".burst-star",
        { opacity: 0, scale: 0.08, rotation: -20 },
        { opacity: 1, scale: 0.16, rotation: -6, duration: 0.08, ease: "power2.out" },
        1.43,
      );
      tl.to(
        ".burst-star",
        { scale: 1, rotation: 0, duration: 0.42, ease: "expo.out", overwrite: "auto" },
        1.55,
      );
      const blockPaths = [
        {
          source: [-1, 28],
          scatter: [-160, -96],
          drift: [-151, -126],
          select: [-82, -86],
          squeeze: [19, -68],
          release: [19, -68],
          fade: 2.17,
        },
        {
          source: [-11, 5],
          scatter: [165, -123],
          drift: [153, -126],
          select: [61, -118],
          squeeze: [-81, -65],
          release: [-81, -65],
          fade: 2.17,
        },
        {
          source: [-3, -8],
          scatter: [169, -28],
          drift: [174, -24],
          select: [127, 9],
          squeeze: [37, 70],
          release: [-78, 96],
          fade: 2.33,
        },
        {
          source: [-9, 2],
          scatter: [-153, 80],
          drift: [-157, 76],
          select: [-133, 39],
          squeeze: [-90, -40],
          release: [-90, -40],
          fade: 2.17,
        },
        {
          source: [-7, -13],
          scatter: [-10, 129],
          drift: [-17, 128],
          select: [-38, 83],
          squeeze: [-67, -18],
          release: [-92, -87],
          fade: 2.33,
        },
      ];
      gsap.utils.toArray(".burst-block").forEach((block, index) => {
        const path = blockPaths[index];
        if (!path) {
          tl.set(block, { opacity: 0 });
          return;
        }
        tl.set(
          block,
          {
            x: path.source[0],
            y: path.source[1],
            scale: 0.78,
            rotation: index % 2 ? 3 : -3,
            filter: "blur(8px)",
          },
          1.45,
        );
        tl.to(
          block,
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            filter: "blur(0px)",
            duration: 0.055,
            ease: "power3.out",
          },
          1.455,
        );
        tl.to(
          block,
          {
            x: path.scatter[0],
            y: path.scatter[1],
            rotation: index % 2 ? 2 : -2,
            duration: 0.2,
            ease: "sine.out",
          },
          1.5,
        );
        tl.to(
          block,
          {
            x: path.drift[0],
            y: path.drift[1],
            rotation: index % 2 ? 1 : -1,
            duration: 0.2,
            ease: "sine.inOut",
          },
          1.7,
        );
        tl.to(
          block,
          { x: path.select[0], y: path.select[1], rotation: 0, duration: 0.2, ease: "sine.inOut" },
          1.9,
        );
        tl.to(
          block,
          {
            x: path.squeeze[0],
            y: path.squeeze[1],
            scale: 1,
            rotation: 0,
            filter: "blur(0.6px)",
            duration: 0.07,
            ease: "sine.inOut",
          },
          2.1,
        );
        tl.to(
          block,
          {
            x: path.release[0],
            y: path.release[1],
            scale: 0.84,
            rotation: 0,
            filter: "blur(1.5px)",
            duration: 0.05,
            ease: "sine.inOut",
          },
          2.17,
        );
        tl.to(
          block,
          { opacity: 0, scale: 0.38, filter: "blur(7px)", duration: 0.05, ease: "power2.in" },
          path.fade,
        );
      });
      tl.to(
        "#cursor",
        { x: 1540, y: 112, rotation: -9, duration: 0.26, ease: "power2.inOut", overwrite: "auto" },
        1.56,
      );
      tl.to(
        "#cursor",
        { x: 380, y: 252, rotation: -7, duration: 0.16, ease: "power2.inOut", overwrite: "auto" },
        1.82,
      );
      tl.fromTo(
        ".selection-box",
        { opacity: 0, scaleX: 0.06, scaleY: 0.1, x: 0, y: 0, filter: "blur(3px)" },
        {
          opacity: 1,
          scaleX: 1,
          scaleY: 1,
          x: 42,
          y: 52,
          filter: "blur(0px)",
          duration: 0.18,
          ease: "power2.out",
        },
        1.96,
      );
      tl.to(
        "#cursor",
        { x: 930, y: 478, rotation: -4, duration: 0.14, ease: "power2.inOut", overwrite: "auto" },
        1.96,
      );
      tl.to(
        "#cursor",
        { x: 1168, y: 560, rotation: -4, duration: 0.14, ease: "power2.inOut", overwrite: "auto" },
        2.12,
      );
      tl.to(
        ".selection-box",
        { x: 220, y: 158, width: 640, height: 190, duration: 0.2, ease: "power2.inOut" },
        2.16,
      );
      tl.to(
        ".burst-star",
        {
          x: 118,
          y: -62,
          scale: 0.16,
          opacity: 0.45,
          duration: 0.18,
          ease: "power2.inOut",
          overwrite: "auto",
        },
        2.12,
      );

      tl.to("#brand", { opacity: 1, duration: 0.04 }, 2.08);

      const fragmentMotion = [
        {
          selector: ".frag-alg",
          from: [112, -118, 4],
          carry: [88, -96],
          settle: [20, -24],
          lock: [0, 0],
          visible: 1,
        },
        {
          selector: ".frag-row",
          from: [-12, 78, 5],
          carry: [-22, 56],
          settle: [-8, 18],
          lock: [0, 0],
          visible: 1,
        },
        {
          selector: ".frag-x",
          from: [38, 70, 7],
          carry: [18, 48],
          settle: [6, 14],
          lock: [0, 0],
          visible: 0.82,
        },
        {
          selector: ".frag-clau",
          from: [-82, -108, 4],
          carry: [-54, -78],
          settle: [-18, -18],
          lock: [0, 0],
          visible: 1,
        },
        {
          selector: ".frag-de",
          from: [62, 22, 5],
          carry: [38, 12],
          settle: [12, 4],
          lock: [0, 0],
          visible: 1,
        },
      ];

      fragmentMotion.forEach((piece, index) => {
        tl.fromTo(
          piece.selector,
          {
            opacity: 0,
            x: piece.from[0],
            y: piece.from[1],
            scale: 0.99,
            filter: `blur(${piece.from[2]}px)`,
          },
          {
            opacity: piece.visible,
            x: piece.carry[0],
            y: piece.carry[1],
            scale: 1,
            filter: "blur(1.2px)",
            duration: 0.16,
            ease: "sine.out",
            overwrite: "auto",
          },
          2.12 + index * 0.004,
        );
        tl.to(
          piece.selector,
          {
            x: piece.settle[0],
            y: piece.settle[1],
            opacity: piece.visible,
            filter: "blur(0.35px)",
            duration: 0.28,
            ease: "power3.out",
            overwrite: "auto",
          },
          2.28 + index * 0.003,
        );
        tl.to(
          piece.selector,
          {
            opacity: 0,
            x: piece.settle[0] + [8, -6, 2, -8, 6][index],
            y: piece.settle[1] + [-6, 7, 4, -5, 3][index],
            filter: "blur(4px)",
            duration: 0.14,
            ease: "power2.out",
            overwrite: "auto",
          },
          2.31 + index * 0.002,
        );
      });

      tl.fromTo(
        ".final-wordmark",
        { opacity: 0, x: -12, y: 8, scale: 0.995, filter: "blur(5px)" },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.24,
          ease: "power4.out",
          overwrite: "auto",
        },
        2.38,
      );
      tl.to(".burst-star", { opacity: 0, duration: 0.12, ease: "power2.in" }, 2.32);
      tl.to(
        ".selection-box",
        { opacity: 0, filter: "blur(5px)", duration: 0.16, ease: "power2.in" },
        2.33,
      );
      tl.to(
        "#cursor",
        { x: 1256, y: 587, rotation: -3, duration: 0.3, ease: "power2.inOut", overwrite: "auto" },
        2.34,
      );
      tl.to("#burst", { opacity: 0, filter: "blur(6px)", duration: 0.14, ease: "power2.in" }, 2.58);
      tl.to("#cursor", { opacity: 0, duration: 0.13, ease: "power2.in" }, 2.86);
      tl.set("#cursor", { opacity: 0 }, 3.0);
      tl.to(
        "#brand",
        { opacity: 0, y: 26, filter: "blur(9px)", duration: 0.22, ease: "power2.in" },
        2.9,
      );

      tl.to("#ui", { opacity: 1, duration: 0.08 }, 3.02);
      tl.fromTo(
        ".input-stack",
        { opacity: 0, scale: 0.88, y: 92, filter: "blur(14px)" },
        { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 0.66, ease: "expo.out" },
        3.05,
      );
      tl.fromTo(
        ".star-panel",
        { opacity: 0, scale: 0.5, rotation: -16 },
        { opacity: 1, scale: 1, rotation: 0, duration: 0.38, ease: "power3.out" },
        3.18,
      );
      tl.fromTo(".placeholder", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.34 }, 3.3);
      tl.fromTo(
        ".panel-empty .panel-plus, .panel-empty .model",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.06 },
        3.42,
      );

      tl.to(".panel-empty", { opacity: 0, duration: 0.18, ease: "power2.inOut" }, 4.12);
      tl.to(".panel-full", { opacity: 1, duration: 0.18, ease: "power2.inOut" }, 4.12);
      tl.to(
        ".input-stack",
        { scale: 1.32, x: 300, y: -100, duration: 0.26, ease: "power2.inOut" },
        4.14,
      );
      tl.to(".input-stack", { scale: 1, x: 0, y: 0, duration: 0.74, ease: "power2.inOut" }, 4.92);

      tl.to(
        ".prompt-text span",
        { opacity: 1, duration: 0.01, stagger: { amount: 2.85 }, ease: "none" },
        4.18,
      );
      tl.to("#sendFull", { opacity: 1, scale: 1, duration: 0.24, ease: "power3.out" }, 7.32);
      tl.fromTo(
        "#cursor",
        { x: 1328, y: 900, rotation: -6, scale: 1, opacity: 0 },
        {
          x: 1530,
          y: 900,
          rotation: -5,
          scale: 1,
          opacity: 1,
          duration: 0.48,
          ease: "power2.inOut",
        },
        6.92,
      );
      tl.to(
        "#cursor",
        { x: 1512, y: 620, rotation: -5, duration: 0.5, ease: "power2.inOut" },
        7.44,
      );

      tl.to("#sendFull", { scale: 0.86, duration: 0.08, ease: "power2.in" }, 7.9);
      tl.to("#sendFull", { scale: 1, duration: 0.14, ease: "back.out(1.7)" }, 7.98);
      tl.to(".panel-full", { opacity: 0, duration: 0.16, ease: "power2.inOut" }, 8.15);
      tl.to(".panel-thinking", { opacity: 1, duration: 0.18, ease: "power2.inOut" }, 8.15);
      tl.set(".thinking-line", { opacity: 0 }, 8.24);
      tl.to(
        ".thinking-line",
        { opacity: 1, duration: 0.3, ease: "power3.out", overwrite: "auto" },
        8.25,
      );
      tl.to("#cursor", { x: 1554, y: 620, rotation: -5, duration: 0.28, ease: "power2.out" }, 7.94);
      tl.to(
        ".thinking-line",
        { opacity: 0, duration: 0.18, ease: "power2.inOut", overwrite: "auto" },
        8.64,
      );
      tl.fromTo(
        ".x-result",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
        8.82,
      );
      tl.to(
        "#cursor",
        { x: 365, y: 418, rotation: -6, duration: 0.58, ease: "power2.inOut", overwrite: "auto" },
        8.74,
      );
      tl.to(
        ".x-trigger",
        {
          keyframes: [
            { scale: 0.88, duration: 0.08, ease: "power2.in" },
            { scale: 1, duration: 0.14, ease: "back.out(1.7)" },
          ],
          overwrite: "auto",
        },
        9.34,
      );
      tl.to(".x-result", { opacity: 0, y: -8, duration: 0.18, ease: "power2.inOut" }, 9.5);
      tl.to(
        ".input-stack",
        {
          opacity: 0,
          scale: 0.93,
          y: 26,
          filter: "blur(12px)",
          duration: 0.4,
          ease: "power3.inOut",
        },
        9.5,
      );
      tl.to(
        ".star-panel",
        { opacity: 0, scale: 0.72, rotation: 12, duration: 0.28, ease: "power2.inOut" },
        9.5,
      );
      tl.fromTo(
        ".social-card",
        { opacity: 0, y: 34, scale: 0.88, filter: "blur(12px)" },
        { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.6, ease: "expo.out" },
        9.86,
      );
      tl.to(
        "#cursor",
        { x: 1408, y: 246, rotation: -5, duration: 0.42, ease: "power2.inOut", overwrite: "auto" },
        9.96,
      );
      tl.to(
        "#cursor",
        { x: 1242, y: 446, rotation: -5, duration: 0.36, ease: "power2.inOut", overwrite: "auto" },
        10.5,
      );
      tl.to(".follow-button", { scale: 0.9, duration: 0.08, ease: "power2.in" }, 10.88);
      tl.to(
        ".follow-button",
        { scale: 1, backgroundColor: "#2f2f2f", duration: 0.28, ease: "elastic.out(1, 0.45)" },
        10.96,
      );
      tl.to(".follow-label-follow", { opacity: 0, duration: 0.08, ease: "none" }, 10.96);
      tl.to(".follow-label-following", { opacity: 1, duration: 0.08, ease: "none" }, 10.99);
      tl.to(
        "#cursor",
        { x: 1286, y: 472, rotation: -5, duration: 0.16, ease: "power2.out", overwrite: "auto" },
        11,
      );

      timelines["blue-sweater-intro-video"] = tl;
    
return Object.values(timelines)[0];
}
