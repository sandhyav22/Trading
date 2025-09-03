 // Select all tabs and contents
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      // add active class to clicked tab
      tab.classList.add('active');

      // hide all contents
      contents.forEach(c => c.classList.remove('active'));

      // show content of clicked tab
      const target = tab.getAttribute('data-target');
      document.getElementById(target).classList.add('active');
    });
  });







  function drawCurvedConnectors() {
      const circles = document.querySelectorAll('.circle');
      const svg = document.querySelector('.connector');
      const path1 = svg.querySelector('.first');
      const path2 = svg.querySelector('.second');
      
      let d1 = "";
      let d2 = "";

      circles.forEach((circle, i) => {
        const rect = circle.getBoundingClientRect();
        const svgRect = svg.getBoundingClientRect();

        const x = rect.left - svgRect.left + rect.width / 2;
        const y = rect.top - svgRect.top + rect.height / 2;

        const offset = 15; // distance between the two lines

        if (i === 0) {
          d1 += `M ${x} ${y - offset} `;
          d2 += `M ${x} ${y + offset} `;
        } else {
          // Previous circle
          const prevRect = circles[i - 1].getBoundingClientRect();
          const px = prevRect.left - svgRect.left + prevRect.width / 2;
          const py = prevRect.top - svgRect.top + prevRect.height / 2;

          // Midpoint for smooth curve
          const midX = (px + x) / 2;

          // Curved connectors (S-shape)
          d1 += `C ${midX} ${py - offset}, ${midX} ${y - offset}, ${x} ${y - offset} `;
          d2 += `C ${midX} ${py + offset}, ${midX} ${y + offset}, ${x} ${y + offset} `;
        }
      });

      path1.setAttribute("d", d1);
      path2.setAttribute("d", d2);
    }

    window.addEventListener("load", drawCurvedConnectors);
    window.addEventListener("resize", drawCurvedConnectors);