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
        // Generate horizontal blind strips
        var blindsHTML = "";
        for (var i = 0; i < 8; i++) {
          blindsHTML +=
            '<div id="blind-' +
            i +
            '" style="position:absolute; left:0; width:1920px; height:135px; top:' +
            i * 135 +
            "px; background:" +
            [
              "#3A0CA3",
              "#4361EE",
              "#4CC9F0",
              "#F72585",
              "#3A0CA3",
              "#4361EE",
              "#4CC9F0",
              "#F72585",
            ][i] +
            '; transform:translateX(-1920px);"></div>';
        }
        byId("blinds-container").innerHTML = blindsHTML;

        // Generate vertical blind strips
        var vblindsHTML = "";
        for (var i = 0; i < 8; i++) {
          vblindsHTML +=
            '<div id="vblind-' +
            i +
            '" style="position:absolute; top:0; height:1080px; width:240px; left:' +
            i * 240 +
            "px; background:" +
            [
              "#3A0CA3",
              "#4361EE",
              "#4CC9F0",
              "#F72585",
              "#3A0CA3",
              "#4361EE",
              "#4CC9F0",
              "#F72585",
            ][i] +
            '; transform:translateY(-1080px);"></div>';
        }
        byId("vblinds-container").innerHTML = vblindsHTML;

        var tl = gsap.timeline({ paused: false });
        timelines = timelines || {};
        timelines["main"] = tl;

        // Own the full transform via GSAP from the start (not CSS), so the
        // later x tweens below don't clobber a value GSAP never tracked.
        gsap.set(["#wipe-a", "#wipe-b"], { x: -1920 });

        // Transition demos config
        var demos = [
          { label: "STAGGERED BLOCKS", desc: "Use a staggered color blocks transition" },
          { label: "HORIZONTAL BLINDS", desc: "Use a horizontal blinds transition" },
          { label: "VERTICAL BLINDS", desc: "Use a vertical blinds transition" },
        ];

        // Reset scenes helper
        function resetScenes(t, demoIndex) {
          tl.set("#scene1", { opacity: 1 }, t);
          tl.set("#scene2", { opacity: 0 }, t);
          tl.set("#info-label-a", { textContent: demos[demoIndex].label }, t);
          tl.set("#info-desc-a", { textContent: demos[demoIndex].desc }, t);
          tl.set("#info-label-b", { textContent: demos[demoIndex].label }, t);
          tl.set("#info-desc-b", { textContent: demos[demoIndex].desc }, t);
          // Reset wipes
          tl.set("#wipe-a", { x: -1920 }, t);
          tl.set("#wipe-b", { x: -1920 }, t);
          // Reset horizontal blinds
          for (var i = 0; i < 8; i++) {
            tl.set("#blind-" + i, { x: -1920 }, t);
          }
          // Reset vertical blinds
          for (var i = 0; i < 8; i++) {
            tl.set("#vblind-" + i, { y: -1080 }, t);
          }
        }

        // ===== TITLE CARD (0s - 3s) =====
        tl.to("#title-h1", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 0.3);
        tl.to("#title-sub", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.6);
        tl.to("#title-card", { opacity: 0, duration: 0.4, ease: "power1.inOut" }, 2.5);

        // ===== DEMO 1: STAGGERED BLOCKS (3s - 8s) =====
        var T1 = 3;
        resetScenes(T1, 0);
        // Show Scene A for a beat, then transition at midpoint
        var T = T1 + 2;
        tl.set("#wipe-a", { x: -1920 }, T - 0.01);
        tl.set("#wipe-b", { x: -1920 }, T - 0.01);
        tl.to("#wipe-a", { x: 0, duration: 0.25, ease: "power3.inOut" }, T);
        tl.to("#wipe-b", { x: 0, duration: 0.25, ease: "power3.inOut" }, T + 0.06);
        tl.set("#scene1", { opacity: 0 }, T + 0.2);
        tl.set("#scene2", { opacity: 1 }, T + 0.2);
        tl.to("#wipe-a", { x: 1920, duration: 0.25, ease: "power3.inOut" }, T + 0.28);
        tl.to("#wipe-b", { x: 1920, duration: 0.25, ease: "power3.inOut" }, T + 0.34);

        // ===== DEMO 2: HORIZONTAL BLINDS (8s - 13s) =====
        var T2 = 8;
        resetScenes(T2, 1);
        T = T2 + 2;
        var stagger = 0.03;
        for (var i = 0; i < 8; i++) {
          tl.fromTo(
            "#blind-" + i,
            { x: -1920 },
            { x: 0, duration: 0.2, ease: "power3.inOut" },
            T + i * stagger,
          );
        }
        tl.set("#scene1", { opacity: 0 }, T + 0.5);
        tl.set("#scene2", { opacity: 1 }, T + 0.5);
        for (var i = 0; i < 8; i++) {
          tl.to(
            "#blind-" + i,
            { x: 1920, duration: 0.2, ease: "power3.inOut" },
            T + 0.55 + i * stagger,
          );
        }

        // ===== DEMO 3: VERTICAL BLINDS (13s - 18s) =====
        var T3 = 13;
        resetScenes(T3, 2);
        T = T3 + 2;
        for (var i = 0; i < 8; i++) {
          tl.fromTo(
            "#vblind-" + i,
            { y: -1080 },
            { y: 0, duration: 0.2, ease: "power3.inOut" },
            T + i * 0.03,
          );
        }
        tl.set("#scene1", { opacity: 0 }, T + 0.5);
        tl.set("#scene2", { opacity: 1 }, T + 0.5);
        for (var i = 0; i < 8; i++) {
          tl.to(
            "#vblind-" + i,
            { y: 1080, duration: 0.2, ease: "power3.inOut" },
            T + 0.55 + i * 0.03,
          );
        }

        // ===== OUTRO (18s - 21s) =====
        tl.to("#scene1", { opacity: 0, duration: 0.3 }, 18);
        tl.to("#scene2", { opacity: 0, duration: 0.3 }, 18);
        tl.to("#outro", { opacity: 1, duration: 0.4, ease: "power1.inOut" }, 18.2);
        tl.to("#outro-h2", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 18.5);
        tl.to("#outro-tag", { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 18.8);
      })();
    
return Object.values(timelines)[0];
}
