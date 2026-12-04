import {gsap} from 'gsap';
export function applyContent(root,p){root.querySelector('[data-mh-copy="copy1"]').textContent=p.copy1;
root.querySelector('[data-mh-copy="copy2"]').textContent=p.copy2;
root.querySelector('[data-mh-copy="copy3"]').textContent=p.copy3;
root.querySelector('[data-mh-copy="copy4"]').textContent=p.copy4;
root.querySelector('[data-mh-copy="copy5"]').textContent=p.copy5;}
export function createTimeline(root,p){
let timelines={};const byId=id=>root.querySelector('#'+CSS.escape(id));

        (function () {
          const svg = root.querySelector('[data-composition-id="data-chart"] .chart-svg');
          const tl = gsap.timeline({ paused: true });

          // Data
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
          const revenueData = [8, 12, 15, 11, 18, 22];
          const conversionData = [2.1, 2.8, 3.2, 2.9, 3.8, 4.2];

          // Chart Dimensions
          const chartWidth = 1400;
          const chartHeight = 500;
          const startX = 100;
          const startY = 600;
          const barWidth = 80;
          const spacing = (chartWidth - barWidth * months.length) / (months.length + 1);

          // Scales
          const maxRevenue = 25;
          const maxConversion = 5;

          const getBarY = (val) => startY - (val / maxRevenue) * chartHeight;
          const getLineY = (val) => startY - (val / maxConversion) * chartHeight;
          const getX = (i) => startX + spacing + i * (barWidth + spacing) + barWidth / 2;

          // Setup Elements
          const gridGroup = svg.querySelector(".gridlines");
          const xAxisGroup = svg.querySelector(".x-axis-labels");
          const barsGroup = svg.querySelector(".bars-group");
          const barLabelsGroup = svg.querySelector(".bar-labels-group");
          const lineLabelsGroup = svg.querySelector(".line-labels-group");
          const conversionPath = svg.querySelector(".conversion-path");
          const lineDot = svg.querySelector(".line-dot");

          // Create Gridlines
          for (let i = 1; i <= 5; i++) {
            const y = startY - i * (chartHeight / 5);
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", startX);
            line.setAttribute("y1", y);
            line.setAttribute("x2", startX + chartWidth);
            line.setAttribute("y2", y);
            line.setAttribute("class", "grid-line");
            gridGroup.appendChild(line);
          }

          // Create X-Axis Labels & Bars & Bar Labels
          const linePoints = [];
          months.forEach((month, i) => {
            const x = getX(i);

            const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
            label.setAttribute("x", x);
            label.setAttribute("y", startY + 30);
            label.setAttribute("class", "axis-label");
            label.textContent = month;
            xAxisGroup.appendChild(label);

            const barHeight = (revenueData[i] / maxRevenue) * chartHeight;
            const bar = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            bar.setAttribute("x", x - barWidth / 2);
            bar.setAttribute("y", startY);
            bar.setAttribute("width", barWidth);
            bar.setAttribute("height", 0);
            bar.setAttribute("class", "bar");
            barsGroup.appendChild(bar);

            const barLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
            barLabel.setAttribute("x", x);
            barLabel.setAttribute("y", getBarY(revenueData[i]) - 10);
            barLabel.setAttribute("class", "bar-label");
            barLabel.textContent = `$${revenueData[i]}K`;
            barLabelsGroup.appendChild(barLabel);

            linePoints.push(`${x},${getLineY(conversionData[i])}`);

            const lineLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
            lineLabel.setAttribute("x", x);
            lineLabel.setAttribute("y", getLineY(conversionData[i]) - 15);
            lineLabel.setAttribute("class", "line-label");
            lineLabel.textContent = `${conversionData[i]}%`;
            lineLabelsGroup.appendChild(lineLabel);
          });

          // Set Path Data
          conversionPath.setAttribute("d", `M ${linePoints.join(" L ")}`);
          const pathLength = conversionPath.getTotalLength();
          conversionPath.style.strokeDasharray = pathLength;
          conversionPath.style.strokeDashoffset = pathLength;

          // --- ANIMATION TIMELINE ---

          tl.to(
            '[data-composition-id="data-chart"] .headline',
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.2,
              ease: "power1.inOut",
            },
            0,
          );

          tl.to(
            '[data-composition-id="data-chart"] .subtitle',
            {
              clipPath: "inset(0 0% 0 0)",
              duration: 1.2,
              ease: "power1.inOut",
            },
            0.2,
          );

          tl.to(
            '[data-composition-id="data-chart"] .key',
            {
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
            },
            1.0,
          );

          tl.to(
            '[data-composition-id="data-chart"] .grid-line',
            {
              opacity: 1,
              duration: 0.5,
              stagger: 0.25,
              ease: "power2.out",
            },
            0.5,
          );

          // Bars
          const bars = barsGroup.querySelectorAll(".bar");
          const barLabels = barLabelsGroup.querySelectorAll(".bar-label");

          bars.forEach((bar, i) => {
            const barHeight = (revenueData[i] / maxRevenue) * chartHeight;
            const startTime = 1.5 + i * 0.5;

            tl.to(
              bar,
              {
                attr: { height: barHeight, y: startY - barHeight },
                duration: 0.8,
                ease: "power2.out",
              },
              startTime,
            );

            tl.to(
              barLabels[i],
              {
                opacity: 1,
                duration: 0.3,
                ease: "power2.out",
              },
              startTime + 0.8,
            );
          });

          // Line
          const lastBarStartTime = 1.5 + (months.length - 1) * 0.5;
          const lineStartTime = lastBarStartTime + 0.5;

          tl.to(
            conversionPath,
            {
              strokeDashoffset: 0,
              duration: 3,
              ease: "none",
            },
            lineStartTime,
          );

          // Line Dot & Labels
          tl.set(
            lineDot,
            {
              opacity: 1,
              attr: { cx: getX(0), cy: getLineY(conversionData[0]) },
            },
            lineStartTime,
          );

          const lineLabels = lineLabelsGroup.querySelectorAll(".line-label");
          months.forEach((_, i) => {
            if (i > 0) {
              const x = getX(i);
              const y = getLineY(conversionData[i]);
              tl.to(
                lineDot,
                {
                  attr: { cx: x, cy: y },
                  duration: 3 / (months.length - 1),
                  ease: "none",
                },
                lineStartTime + ((i - 1) / (months.length - 1)) * 3,
              );
            }

            const labelTime = lineStartTime + (i / (months.length - 1)) * 3 + 0.2;

            lineLabels[i].textContent = "0.0%";

            tl.to(
              lineLabels[i],
              {
                opacity: 1,
                duration: 0.1,
                ease: "power2.out",
              },
              labelTime,
            );

            const dummy = { val: 0 };
            tl.to(
              dummy,
              {
                val: conversionData[i],
                duration: 0.8,
                ease: "power2.out",
                onUpdate: () => {
                  lineLabels[i].textContent = dummy.val.toFixed(1) + "%";
                },
              },
              labelTime,
            );
          });

          // Source Line
          tl.to(
            '[data-composition-id="data-chart"] .source',
            {
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
            },
            ">+0.5",
          );

          timelines = timelines || {};
          timelines["data-chart"] = tl;
        })();
      
return Object.values(timelines)[0];
}
