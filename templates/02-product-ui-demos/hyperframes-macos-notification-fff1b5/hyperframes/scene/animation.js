import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector(".app-name").textContent=p.app;
root.querySelector(".time-label").textContent=p.time;
root.querySelector(".notification-title").textContent=p.title;
root.querySelector(".notification-body").textContent=p.body;
}
export function createTimeline(root,p){const byId=id=>root.querySelector('#'+id);

      

      var tl = gsap.timeline({ paused: true });
      var notification = byId("notification");

      // Start off-screen to the right
      gsap.set(notification, { x: 420, opacity: 0 });

      // Slide in from right
      tl.to(
        notification,
        {
          x: 0,
          opacity: 1,
          duration:p.enterDuration,
          ease: "power3.out",
        },
        0.2,
      );

      // Slide out to right
      tl.to(
        notification,
        {
          x: 420,
          opacity: 0,
          duration: 0.3,
          ease: "power3.in",
        },
        4.2,
      );

      return tl;
    
}
