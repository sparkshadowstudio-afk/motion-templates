import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;
root.querySelector('[data-mh-copy="copy6"]').textContent=p.copy6;
root.querySelector('[data-mh-copy="copy7"]').textContent=p.copy7;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

      timelines = timelines || {};

      var tl = gsap.timeline({ paused: true });

      var card = byId("card");
      var likeBtn = byId("like-btn");
      var heartOutline = byId("heart-outline");
      var heartFilled = byId("heart-filled");
      var likeCount = byId("like-count");

      // Start off-screen below
      gsap.set(card, { y: 400, opacity: 0 });

      // Slide in from bottom
      tl.to(
        card,
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
        },
        0.1,
      );

      // Like press-in
      tl.to(
        likeBtn,
        {
          scale: 0.85,
          duration: 0.12,
          ease: "power2.out",
        },
        1.5,
      );

      // Like release with spring bounce
      tl.to(
        likeBtn,
        {
          scale: 1,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)",
        },
        1.62,
      );

      // Hide outline heart
      tl.to(
        heartOutline,
        {
          opacity: 0,
          duration: 0.01,
          ease: "none",
        },
        1.62,
      );

      // Show filled heart
      tl.to(
        heartFilled,
        {
          opacity: 1,
          duration: 0.12,
          ease: "none",
        },
        1.62,
      );

      // Like count turns pink + increments
      tl.to(
        likeCount,
        {
          color: "#f91880",
          duration: 0.12,
          ease: "none",
          onStart: function () {
            likeCount.textContent = "11.0K";
          },
        },
        1.62,
      );

      // Slide out to bottom
      tl.to(
        card,
        {
          y: 400,
          opacity: 0,
          duration: 0.3,
          ease: "power3.in",
        },
        4.2,
      );

      timelines["x-post"] = tl;
    
return Object.values(timelines)[0];
}
