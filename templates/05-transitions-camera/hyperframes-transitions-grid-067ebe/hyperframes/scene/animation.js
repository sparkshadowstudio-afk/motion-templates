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
        var tl = gsap.timeline({ defaults: { ease: "none" } });
        timelines = timelines || {};
        timelines["main"] = tl;

        // Generate grid cells
        var gridColors = [
          "#F72585",
          "#7209B7",
          "#3A0CA3",
          "#4361EE",
          "#4CC9F0",
          "#F72585",
          "#7209B7",
          "#3A0CA3",
          "#4361EE",
          "#4CC9F0",
          "#F72585",
          "#7209B7",
        ];
        var gridHTML = "";
        for (var g = 0; g < 12; g++) {
          gridHTML +=
            '<div id="cell-' +
            g +
            '" style="background:' +
            gridColors[g % gridColors.length] +
            '; opacity:0;"></div>';
        }
        byId("grid-container").innerHTML = gridHTML;

        function resetScenes() {
          tl.set("#scene1", { opacity: 1 });
          tl.set("#scene2", { opacity: 0 });
          tl.set("#s1", { x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
          tl.set("#s2", { x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
          for (var g = 0; g < 12; g++) {
            tl.set("#cell-" + g, { opacity: 0 });
          }
        }

        // ===== TITLE CARD (0–3s) =====
        tl.set("#title-card", { opacity: 1 }, 0);
        tl.fromTo(
          ".card-title",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          0.4,
        );
        tl.fromTo(
          ".card-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          0.8,
        );
        tl.to("#title-card", { opacity: 0, duration: 0.4, ease: "power2.in" }, 2.6);

        // ===== DEMO 1: Grid Dissolve (3–8s) =====
        var T;

        tl.call(function () {}, [], 3);
        resetScenes();

        // Show info bar
        tl.to("#info1", { opacity: 1, duration: 0.3, ease: "power2.out" }, 3);

        // Hold 1.5s, transition at T=4.5
        T = 4.5;

        // Cell positions (col, row) and distance from center (1.5, 1)
        var cells = [];
        for (var g = 0; g < 12; g++) {
          var col = g % 4;
          var row = Math.floor(g / 4);
          var dist = Math.sqrt(Math.pow(col - 1.5, 2) + Math.pow(row - 1, 2));
          cells.push({ id: g, dist: dist });
        }
        cells.sort(function (a, b) {
          return a.dist - b.dist;
        });

        // Ripple in from center
        var stag = 0.04;
        for (var c = 0; c < cells.length; c++) {
          tl.to(
            "#cell-" + cells[c].id,
            { opacity: 1, duration: 0.15, ease: "power2.out" },
            T + c * stag,
          );
        }

        // Swap scenes at midpoint
        tl.set("#scene1", { opacity: 0 }, T + 0.35);
        tl.set("#scene2", { opacity: 1 }, T + 0.35);

        // Ripple out
        for (var c = 0; c < cells.length; c++) {
          tl.to(
            "#cell-" + cells[c].id,
            { opacity: 0, duration: 0.15, ease: "power2.in" },
            T + 0.5 + c * stag,
          );
        }

        // Hold 1.0s, hide info, gap 0.5s
        tl.to("#info1", { opacity: 0, duration: 0.3, ease: "power2.in" }, 7.0);

        // ===== OUTRO (8–11s) =====
        tl.set("#scene1", { opacity: 0 }, 8);
        tl.set("#scene2", { opacity: 0 }, 8);
        tl.set("#outro-card", { opacity: 1 }, 8);
        tl.fromTo(
          "#outro-card .card-title",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          8.3,
        );
        tl.fromTo(
          "#outro-card .card-sub",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
          8.7,
        );
        tl.to("#outro-card", { opacity: 0, duration: 0.4, ease: "power2.in" }, 10.5);
      })();
    
return Object.values(timelines)[0];
}
