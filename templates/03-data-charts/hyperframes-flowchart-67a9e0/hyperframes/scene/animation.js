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
root.querySelector('[data-mh-copy="copy10"]').textContent=p.copy10;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

        (function () {
          const tl = gsap.timeline({ paused: true });
          const S = '[data-composition-id="flowchart"]';
          const pythonText = root.querySelector(S + " #python-text");

          // 1. Root node scales in
          tl.to(S + " #node-root", { scale: 1, duration: 0.4, ease: "power2.out" });

          // 2. Hold
          tl.addLabel("hold1", "+=0.6");

          // 3. Connectors draw
          tl.to(
            S + " .connector#path-1-L, " + S + " .connector#path-1-R",
            { strokeDashoffset: 0, duration: 0.5, ease: "none" },
            "hold1",
          );

          tl.to(
            S + " #label-yes, " + S + " #label-not-sure",
            { opacity: 1, duration: 0.2 },
            "hold1+=0.25",
          );

          // 4. Level 2 nodes
          tl.to(S + " #node-yes", { scale: 1, duration: 0.4, ease: "back.out(1.7)" }, "hold1+=0.4");
          tl.to(
            S + " #node-not-sure",
            { scale: 1, duration: 0.4, ease: "back.out(1.7)" },
            "hold1+=0.6",
          );

          // 5. Hold
          tl.addLabel("hold2", "+=0.5");

          // 6. Level 2→3 connectors
          tl.to(
            S +
              " .connector#path-2-LL, " +
              S +
              " .connector#path-2-LR, " +
              S +
              " .connector#path-2-RL, " +
              S +
              " .connector#path-2-RR",
            { strokeDashoffset: 0, duration: 0.4, ease: "none" },
            "hold2",
          );

          // 7. Leaf nodes
          const leafNodes = [
            S + " #node-python",
            S + " #node-nocode",
            S + " #node-website",
            S + " #node-course",
          ];
          leafNodes.forEach((id, i) => {
            tl.to(
              id,
              { scale: 1, duration: 0.4, ease: "back.out(1.7)" },
              `hold2+=${0.3 + i * 0.15}`,
            );
          });

          tl.to(S + " .squiggle-container", { opacity: 1, duration: 0.1 }, "hold2+=0.3");

          // 8. Hold
          tl.addLabel("hold3", "+=0.8");

          // 9. Cursor drifts in
          tl.to(S + " #cursor", { x: -1470, y: -540, duration: 1, ease: "power1.inOut" }, "hold3");

          // 10. Cursor clicks — selection border
          tl.set(S + " .selection-border", { opacity: 1 }, "hold3+=1");

          tl.to(
            S + " #cursor",
            { scale: 0.8, duration: 0.05, yoyo: true, repeat: 1, overwrite: "auto" },
            "hold3+=1",
          );

          // 11. Hold
          tl.addLabel("hold4", "+=0.3");

          // 12. Double-click to highlight "Pythom"
          tl.to(
            S + " #cursor",
            { scale: 0.8, duration: 0.05, yoyo: true, repeat: 3, overwrite: "auto" },
            "hold4",
          );
          tl.add(() => {
            if (!pythonText) return;
            pythonText.innerHTML = 'Start with <span class="text-highlight">Pythom</span>';
          }, "hold4+=0.1");

          // 13. Hold
          tl.addLabel("hold5", "+=0.2");

          // 14. Type correction: "Pythom" → "Python"
          const typingStart = tl.labels["hold5"];
          const words = ["P", "Py", "Pyt", "Pyth", "Pytho", "Python"];
          words.forEach((word, i) => {
            tl.add(
              () => {
                if (pythonText)
                  pythonText.innerHTML = `Start with <span class="text-highlight">${word}</span>`;
              },
              typingStart + i * 0.05,
            );
          });

          const typingEnd = typingStart + words.length * 0.05;
          tl.add(() => {
            if (pythonText) pythonText.innerHTML = "Start with Python";
            gsap.set(S + " .squiggle-container", { opacity: 0 });
          }, typingEnd);

          // 15. Hold
          tl.addLabel("hold6", typingEnd + 0.5);

          // 16. Cursor clicks away to deselect
          tl.to(S + " #cursor", { x: -1420, y: -500, duration: 0.3, overwrite: "auto" }, "hold6");
          tl.to(
            S + " #cursor",
            { scale: 0.8, duration: 0.05, yoyo: true, repeat: 1, overwrite: "auto" },
            "hold6+=0.3",
          );
          tl.to(S + " .selection-border", { opacity: 0, duration: 0.1 }, "hold6+=0.3");

          // 17. Emoji pop
          tl.to(
            S + " #emoji-thumb",
            { scale: 1, duration: 0.15, ease: "back.out(2)" },
            "hold6+=0.4",
          );

          // 18. Hold
          tl.addLabel("hold7", "+=2");

          // 19. Fade out
          tl.to(S + " #fade-overlay", { opacity: 1, duration: 0.5 }, "hold7");

          timelines = timelines || {};
          timelines["flowchart"] = tl;
        })();
      
return Object.values(timelines)[0];
}
