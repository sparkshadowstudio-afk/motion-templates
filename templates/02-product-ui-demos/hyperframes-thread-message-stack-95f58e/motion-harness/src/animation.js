import {gsap} from 'gsap';
export function applyContent(root,p){const d={"messages": [{"side": "incoming", "text": "wait, that is actually wild", "sender": "Northbeam support"}, {"side": "outgoing", "text": "can you fix it?"}, {"side": "incoming", "text": "way ahead of you"}, {"side": "outgoing", "text": "you are unreal"}, {"side": "incoming", "text": "he owes you dinner for this one"}, {"side": "outgoing", "text": "already booked"}], "stagger": 0.86, "hold": 1};d.messages[0].text=p.message1;d.messages[1].text=p.message2;d.messages[2].text=p.message3;d.messages[3].text=p.message4;d.messages[4].text=p.message5;d.messages[5].text=p.message6;d.messages[0].sender=p.sender;root.querySelector('[data-hf-primitive-data]').textContent=JSON.stringify(d);}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

          (function () {
            "use strict";
            timelines = timelines || {};
            var root = byId("tms-root");
            var column = byId("tms-column");
            var roll = byId("tms-roll");
            var data = JSON.parse(
              root
                .querySelector("[data-hf-primitive-data]")
                .textContent.replace(/\s*[\r\n]+\s*/g, " "),
            );
            var messages = data.messages;
            var duration = Number(root.dataset.duration || 8);
            var available = Math.max(0.2, duration - Math.max(0, Number(data.hold || 0)) - 0.35);
            var requestedStagger = Math.max(0, Number(data.stagger == null ? 0.72 : data.stagger));
            var stagger =
              messages.length <= 1 ? 0 : Math.min(requestedStagger, available / messages.length);
            var start = 0.25;
            var rows = [];

            messages.forEach(function (message, index) {
              var row = document.createElement("div");
              row.id = "tms-message-" + index;
              row.className = "tms-row";
              row.dataset.side = message.side;
              if (message.sender !== undefined) {
                var sender = document.createElement("div");
                sender.className = "tms-sender";
                sender.textContent = message.sender;
                row.appendChild(sender);
              }
              var bubble = document.createElement("div");
              bubble.className = "tms-bubble";
              bubble.textContent = message.text;
              row.appendChild(bubble);
              column.appendChild(row);
              rows.push(row);
            });

            var heights = rows.map(function (row) {
              return Math.max(118, row.offsetHeight || 118) + 22;
            });
            var tl = gsap.timeline({ paused: true });
            tl.fromTo(
              roll,
              { x: 0, y: 0, scale: 1.12 },
              { x: -54, y: -22, scale: 1.18, duration: duration, ease: "sine.inOut" },
              0,
            );

            rows.forEach(function (row, index) {
              var at = start + index * stagger;
              var direction = row.dataset.side === "incoming" ? -1 : 1;
              tl.fromTo(
                row,
                { x: direction * 34, y: 0, scale: 0.94, opacity: 0 },
                { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.28, ease: "back.out(1.45)" },
                at,
              );
              var offset = 0;
              for (var previous = index - 1; previous >= 0; previous -= 1) {
                offset += heights[previous + 1];
                tl.to(rows[previous], { y: -offset, duration: 0.24, ease: "power3.out" }, at);
              }
            });

            timelines["thread-message-stack"] = tl;
          })();
        
return Object.values(timelines)[0];
}
