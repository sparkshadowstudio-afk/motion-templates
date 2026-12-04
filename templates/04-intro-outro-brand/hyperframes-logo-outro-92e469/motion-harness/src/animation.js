import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector(".tagline").textContent=p.tagline;root.querySelector(".url-text").textContent=p.url;}
export function createTimeline(root,p){const byId=id=>root.querySelector('#'+id);

        
          const tl = gsap.timeline({ paused: true });

          const pieces = {
            tl: '[data-composition-id="logo-outro"] .logo-tl',
            tr: '[data-composition-id="logo-outro"] .logo-tr',
            ml: '[data-composition-id="logo-outro"] .logo-ml',
            mr: '[data-composition-id="logo-outro"] .logo-mr',
            bl: '[data-composition-id="logo-outro"] .logo-bl',
          };

          const pieceArray = [pieces.tl, pieces.tr, pieces.ml, pieces.mr, pieces.bl];
          const logoGlow = '[data-composition-id="logo-outro"] .logo-glow';
          const tagline = '[data-composition-id="logo-outro"] .tagline';
          const urlPill = '[data-composition-id="logo-outro"] .url-pill';

          // 1. Pieces slide in from the right with ripple stagger
          pieceArray.forEach((piece, i) => {
            tl.fromTo(
              piece,
              { x: 1920, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
              i * 0.08,
            );
          });

          // 2. Expand and close
          const expandTime = 1.2;

          tl.to(
            pieceArray,
            { scale: 1.15, duration: 0.5, ease: "back.out(1.7)", stagger: 0.02 },
            expandTime,
          );

          tl.to(pieceArray, { scale: 1, duration: 0.4, ease: "power2.inOut" }, expandTime + 0.3);

          // 3. Glow bloom
          tl.fromTo(
            logoGlow,
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1.2, duration: 0.4, ease: "power2.out" },
            expandTime,
          );
          tl.to(
            logoGlow,
            { opacity: 0, scale: 1.8, duration: 1.2, ease: "power2.out" },
            expandTime + 0.4,
          );

          // 4. Tagline and URL pill fade in
          const textStartTime = expandTime + 0.8;
          tl.fromTo(
            tagline,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: p.revealDuration, ease: "power3.out" },
            textStartTime,
          );

          tl.fromTo(
            urlPill,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
            textStartTime + 0.4,
          );

          
          return tl;
        
      
}
