import {gsap} from 'gsap';
export function applyContent(root,p){}
export function createTimeline(root,p){const byId=id=>root.querySelector('#'+id);

function remap(words, groups, params, keywords) {
 const result=[], mapped=new Set();
 groups.forEach((g,gi)=>{
  const old=words.slice(g.wordStart,g.wordEnd+1);
  const text=params['line'+(gi+1)];
  const tokens=text.trim().split(/\s+/).filter(Boolean);
  const unchanged=text===old.map(w=>w.text).join(' ');
  const a=old[0].start,b=old[old.length-1].end, offset=result.length;
  const fresh=unchanged?old:tokens.map((text,j)=>({text,start:a+(b-a)*j/tokens.length,end:a+(b-a)*(j+1)/tokens.length}));
  fresh.forEach((w,j)=>{if(keywords?.has(g.wordStart+Math.min(old.length-1,Math.floor(j*old.length/fresh.length))))mapped.add(offset+j);});
  g.wordStart=offset;g.wordEnd=offset+fresh.length-1;
  result.push(...fresh);
 });
 return {words:result,groups:groups.filter(g=>g.wordEnd>=g.wordStart),keywords:mapped};
}

      
        

        var TEXTURE_URL=p.textureUrl;

        var _fitCanvas = document.createElement("canvas");
        var _fitCtx = _fitCanvas.getContext("2d");
        function fitFontSize(text, baseFontSize, fontWeight, fontFamily, maxWidth) {
          var size = baseFontSize;
          var minSize = Math.floor(baseFontSize * 0.45);
          while (size > minSize) {
            _fitCtx.font = fontWeight + " " + size + "px " + fontFamily;
            if (_fitCtx.measureText(text).width <= maxWidth) return size;
            size -= 2;
          }
          return minSize;
        }

        var WORDS = [
          { text: "Every", start: 0.0, end: 0.3 },
          { text: "great", start: 0.3, end: 0.55 },
          { text: "video", start: 0.55, end: 0.85 },
          { text: "starts", start: 0.85, end: 1.1 },
          { text: "with", start: 1.1, end: 1.25 },
          { text: "a", start: 1.25, end: 1.35 },
          { text: "single", start: 1.35, end: 1.65 },
          { text: "frame.", start: 1.65, end: 2.0 },
          { text: "HyperFrames", start: 2.1, end: 2.65 },
          { text: "lets", start: 2.65, end: 2.85 },
          { text: "you", start: 2.85, end: 2.95 },
          { text: "write", start: 2.95, end: 3.15 },
          { text: "HTML", start: 3.15, end: 3.55 },
          { text: "and", start: 3.55, end: 3.65 },
          { text: "render", start: 3.65, end: 3.95 },
          { text: "professional", start: 3.95, end: 4.45 },
          { text: "video.", start: 4.45, end: 4.8 },
          { text: "No", start: 4.9, end: 5.05 },
          { text: "timeline.", start: 5.05, end: 5.45 },
          { text: "No", start: 5.5, end: 5.65 },
          { text: "drag", start: 5.65, end: 5.85 },
          { text: "and", start: 5.85, end: 5.95 },
          { text: "drop.", start: 5.95, end: 6.25 },
          { text: "Just", start: 6.35, end: 6.55 },
          { text: "code", start: 6.55, end: 6.8 },
          { text: "that", start: 6.8, end: 6.95 },
          { text: "becomes", start: 6.95, end: 7.3 },
          { text: "cinema.", start: 7.3, end: 7.7 },
        ];

        var KEYWORDS = new Set([8, 12, 15, 24, 27]);

        var GROUPS=[{"wordStart": 0, "wordEnd": 7}, {"wordStart": 8, "wordEnd": 16}, {"wordStart": 17, "wordEnd": 22}, {"wordStart": 23, "wordEnd": 27}];
const changed=remap(WORDS,GROUPS,p,typeof KEYWORDS==='undefined'?null:KEYWORDS);
 WORDS=changed.words;GROUPS=changed.groups;if(typeof KEYWORDS!=='undefined')KEYWORDS=changed.keywords;
 var container = byId("lv-container");
        container.replaceChildren();
 var tl = gsap.timeline({ paused: true });

        WORDS.forEach(function (w, wi) {
          var txt = w.text.toUpperCase();
          var fontSize = fitFontSize(txt, 200, "400", p.font, 1720);

          var shadow = document.createElement("div");
          shadow.className = "lv-shadow";
          shadow.id = "lv-shadow-" + wi;
          gsap.set(shadow, { yPercent: -50 });

          var wordEl = document.createElement("div");
          wordEl.className = "hf-texture-text lv-texture-override lv-word";
          wordEl.id = "lv-word-" + wi;
          wordEl.textContent = txt;
          wordEl.style.fontSize = fontSize + "px";
          wordEl.style.webkitMaskImage = "url('" + TEXTURE_URL + "')";
          wordEl.style.maskImage = "url('" + TEXTURE_URL + "')";
          if (KEYWORDS.has(wi)) wordEl.style.color = "#FFAA44";

          shadow.appendChild(wordEl);
          container.appendChild(shadow);

          var dur = Math.max(w.end - w.start + 0.3, 0.4);

          tl.set(shadow, { visibility: "visible", opacity: 0 }, w.start);
          tl.fromTo(
            shadow,
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.18, ease: "power3.out" },
            w.start,
          );
          tl.set(wordEl, { "--mask-position": "0% 50%" }, w.start);
          tl.to(
            wordEl,
            { "--mask-position": "100% 50%", duration: dur, ease: "sine.inOut" },
            w.start,
          );

          tl.to(shadow, { opacity: 0, scale: 1.08, duration: 0.1, ease: "power2.in" }, w.end);
          tl.set(shadow, { opacity: 0, visibility: "hidden" }, w.end + 0.1);
        });

        tl.seek(0);
        return tl;
      
    
}
