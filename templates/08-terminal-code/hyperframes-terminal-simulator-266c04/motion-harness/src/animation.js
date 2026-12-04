import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector(".chrome span:last-child").textContent=p.title;const files=root.querySelector(".files");files.textContent=p.files;files.style.whiteSpace="pre-line";root.querySelector(".terminal").textContent=p.command;}
export function createTimeline(root,p){const byId=id=>root.querySelector('#'+id);
const tl=gsap.timeline({paused:true});const startTime=0.6;tl.fromTo('.hf-catalog-terminal-simulator .line', { '--hf-line': 0, '--hf-line-opacity': 0 }, { '--hf-line': 1, '--hf-line-opacity': 1, duration:p.lineDuration, stagger: 0.08, ease: 'power2.out' }, startTime); tl.fromTo('.hf-catalog-terminal-simulator .terminal', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' }, startTime + 0.48);

return tl;
}
