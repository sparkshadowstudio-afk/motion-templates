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
      var upvoteBtn = byId("upvote-btn");
      var upvoteArrow = byId("upvote-arrow");
      var voteCount = byId("vote-count");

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

      // Upvote press-in
      tl.to(
        upvoteBtn,
        {
          scale: 0.85,
          duration: 0.12,
          ease: "power2.out",
        },
        1.5,
      );

      // Upvote release with spring bounce
      tl.to(
        upvoteBtn,
        {
          scale: 1,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)",
        },
        1.62,
      );

      // Arrow turns orange
      tl.to(
        upvoteArrow,
        {
          attr: { fill: "#ff4500" },
          duration: 0.12,
          ease: "none",
        },
        1.62,
      );

      // Vote count turns orange + increments
      tl.to(
        voteCount,
        {
          color: "#ff4500",
          duration: 0.12,
          ease: "none",
          onStart: function () {
            voteCount.textContent = "4.3k";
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

      timelines["reddit-post"] = tl;
    
return Object.values(timelines)[0];
}
