import { gsap } from 'gsap';
export function createTimeline(root, p) {
 const byId = id => root.querySelector('#'+id);

      

      const amount = root.querySelector("#amount");
      const moneyBurst = root.querySelector("#moneyBurst");
      const countState = { value: 0 };
      moneyBurst.replaceChildren();

      function formatMoney(value) {
        const bounded = Math.max(0, Math.min(p.target, value));
        const rounded = Math.round(bounded);
        return p.symbol + rounded.toLocaleString("en-US");
      }

      function renderAmount(value) {
        amount.textContent = formatMoney(value);
      }

      const moneyIcons = [];
      const moneySpecs = [];

      for (let i = 0; i < 62; i += 1) {
        const icon = document.createElement("div");
        const isCoin = i % 3 === 0;
        icon.className = "money-icon " + (isCoin ? "coin" : "bill");
        icon.innerHTML = '<span class="mark">$</span>';
        icon.querySelector(".mark").textContent = p.symbol;
        moneyBurst.appendChild(icon);
        moneyIcons.push(icon);

        const angle = i * 2.399963229728653;
        const ring = i % 5;
        const radiusX = 260 + ring * 145 + (i % 7) * 12;
        const radiusY = 160 + ring * 78 + (i % 6) * 12;
        const offsetX = (i % 4) * 24 - 36;
        const offsetY = (i % 5) * 18 - 36;
        const x = Math.max(-865, Math.min(865, Math.cos(angle) * radiusX + offsetX));
        const y = Math.max(-465, Math.min(465, Math.sin(angle * 1.13) * radiusY + offsetY));

        moneySpecs.push({
          x,
          y,
          delay: (i % 8) * 0.025,
          duration: 0.74 + (i % 5) * 0.045,
          fadeDelay: (i % 5) * 0.05,
          rotation: ((i * 43) % 160) - 80,
          scale: isCoin ? 0.72 + (i % 4) * 0.08 : 0.68 + (i % 5) * 0.07,
        });
      }

      renderAmount(0);

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      gsap.set(moneyIcons, {
        x: 0,
        y: 0,
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 0.18,
        transformOrigin: "50% 50%",
      });

      tl.from(
        "#amount",
        {
          y: 26,
          opacity: 0,
          scale: 0.985,
          duration: 0.45,
          ease: "power2.out",
        },
        0,
      );

      tl.to(
        countState,
        {
          value: p.target,
          duration: p.countDuration,
          ease: "none",
          onUpdate: () => renderAmount(countState.value),
          onComplete: () => renderAmount(p.target),
        },
        0,
      );

      tl.to(
        "#amount",
        {
          color: "var(--accent, #30d158)",
          textShadow:
            "0 3px 0 var(--bg, rgba(255,255,255,0.52)), 0 18px 40px var(--accent, rgba(48,209,88,0.3)), 0 46px 96px var(--brand, rgba(7,84,31,0.2))",
          duration: 0.18,
        },
        3.16,
      );
      tl.to("#amount", { scale: 1.06, duration: 0.16, ease: "back.out(2.2)" }, 3.16);
      tl.to("#amount", { scale: 1, duration: 0.23, ease: "power2.out" }, 3.33);

      tl.to("#greenFlash", { opacity: 0.34, duration: 0.08, ease: "none" }, 3.16);
      tl.to("#greenFlash", { opacity: 0.22, duration: 0.76, ease: "none" }, 3.24);
      tl.to("#greenFlash", { opacity: 0, duration: 0.16, ease: "power2.out" }, 4);

      moneyIcons.forEach((icon, i) => {
        const spec = moneySpecs[i];
        tl.to(
          icon,
          {
            x: spec.x,
            y: spec.y,
            rotation: spec.rotation,
            scale: spec.scale,
            opacity: 1,
            duration: spec.duration,
            ease: "power4.out",
          },
          3.28 + spec.delay,
        );
        tl.to(
          icon,
          {
            y: spec.y + (spec.y < 0 ? -58 : 58),
            scale: spec.scale * 0.54,
            opacity: 0,
            duration: 0.38,
            ease: "power2.in",
          },
          4.18 + spec.fadeDelay,
        );
      });

      tl.to("#amount", { opacity: 0, scale: 0.985, duration: 0.28, ease: "power2.in" }, 4.36);

      return tl;
    
}
