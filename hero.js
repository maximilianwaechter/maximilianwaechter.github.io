/* The interactive campus map on the home page. Stops come from campus-stops.js.
   If the capstone is set to show: false in projects.js, the first visible project's picture is shown instead. */
{
  const box = document.getElementById("hero-map");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const capstone = PROJECTS.find(p => p.id === "campus-mood" && p.show);
  if (!capstone) {
    const p = PROJECTS.find(x => x.show);
    box.innerHTML = p ? `<a href="project.html?id=${encodeURIComponent(p.id)}"><img class="plain" src="img/${esc(p.cardImage)}" alt=""></a><p class="cap">${esc(p.title)}</p>` : "";
  } else {
    const BINS = [[0, "#d73027", "Under 40"], [40, "#fc8d59", "40s"], [50, "#fee090", "50s"], [60, "#abd9e9", "60s"], [70, "#74add1", "70s"], [80, "#313695", "80+"]];
    const color = s => BINS.filter(b => s >= b[0]).pop()[1];
    const ranked = [...CAMPUS_STOPS].sort((a, b) => b.score - a.score || a.id - b.id);
    const place = s => {
      const n = ranked.filter(x => x.score > s.score).length + 1;
      const t = `${ranked.filter(x => x.score === s.score).length > 1 ? "Tied for " : ""}${n === 1 ? "highest" : n === ranked.length ? "lowest" : `#${n}`} of ${ranked.length} stops`;
      return t[0].toUpperCase() + t.slice(1);
    };
    const V = [40, 5, 1400, 1460];
    box.innerHTML = `<p class="ask">How does it feel to be here? <span>Pick a stop.</span></p>
      <svg viewBox="${V.join(" ")}" role="img" aria-label="Map of 50 survey stops around Temple University, colored by average mood score. Use the buttons below to go through every stop.">
        <image href="img/campus-base.svg" x="${V[0]}" y="${V[1]}" width="${V[2]}" height="${V[3]}"/>
        ${CAMPUS_STOPS.map(s => `<circle data-id="${s.id}" cx="${s.x}" cy="${s.y}" r="21" fill="${color(s.score)}"/>`).join("")}
        <circle class="ring" r="36"/></svg>
      <div class="read"><b class="num"></b><div aria-live="polite"><strong></strong><span></span></div>
        <div class="step"><button type="button" aria-label="Higher-scoring stop">&uarr;</button><button type="button" aria-label="Lower-scoring stop">&darr;</button></div></div>
      <ul class="bins" aria-label="Average mood score, 0 to 100">${BINS.map(b => `<li><i style="background:${b[1]}"></i>${b[2]}</li>`).join("")}</ul>
      <p class="cap">Average mood score, 0 to 100, from <a href="project.html?id=campus-mood">my graduate capstone</a>. Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></p>`;
    const svg = box.querySelector("svg"), ring = box.querySelector(".ring"), num = box.querySelector(".num");
    const [up, down] = box.querySelectorAll("button");
    let at;
    const pick = s => {
      if (s === at) return;
      at = s;
      ring.setAttribute("cx", s.x); ring.setAttribute("cy", s.y);
      svg.insertBefore(svg.querySelector(`[data-id="${s.id}"]`), ring);
      num.textContent = s.score;
      num.style.background = color(s.score);
      num.style.color = s.score >= 80 || s.score < 40 ? "#fff" : "#13242e";
      box.querySelector(".read strong").textContent = s.name;
      box.querySelector(".read span").textContent = place(s);
      const i = ranked.indexOf(s);
      up.disabled = i === 0; down.disabled = i === ranked.length - 1;
    };
    // The nearest stop is picked, so small dots are easy to hit on a phone.
    const near = e => {
      const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
      let best, d = e.type === "click" ? 130 : 60;
      for (const s of CAMPUS_STOPS) { const q = Math.hypot(s.x - p.x, s.y - p.y); if (q < d) { d = q; best = s; } }
      if (best) pick(best);
    };
    svg.addEventListener("pointermove", e => e.pointerType === "mouse" && near(e));
    svg.addEventListener("click", near);
    up.onclick = () => pick(ranked[ranked.indexOf(at) - 1]);
    down.onclick = () => pick(ranked[ranked.indexOf(at) + 1]);
    pick(ranked[0]);
  }
}
