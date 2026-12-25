/* Builds the pages from projects.js. You should not need to edit this file. */
{
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const visible = PROJECTS.filter(p => p.show);
  const href = p => `project.html?id=${encodeURIComponent(p.id)}`;
  const tags = p => p.tools?.length ? `<ul class="tags">${p.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "";
  const stat = p => p.stat?.value ? `<p class="stat"><b>${esc(p.stat.value)}</b> ${esc(p.stat.label)}</p>` : "";
  const picture = (file, alt) => file
    ? `<img src="img/${esc(file)}" alt="${esc(alt)}">`
    : `<span class="noimg">Image to come</span>`;

  const list = document.getElementById("project-list");
  if (list) {
    const card = (p, lead) => {
      const live = p.links?.find(l => /live map/i.test(l.label));
      return `<article class="card${lead ? " lead" : ""}">
      ${picture(p.cardImage, "")}
      <div><h3><a href="${href(p)}">${esc(p.title)}</a></h3>${stat(p)}<p>${esc(p.summary)}</p>${tags(p)}
      <p class="acts">${live ? `<a class="btn" href="${esc(live.url)}" aria-label="Open live map: ${esc(p.title)}">Open live map</a>` : ""}<span class="more" aria-hidden="true">Read about it</span></p></div></article>`;
    };
    const rest = visible.slice(1);
    list.innerHTML = visible.length
      ? card(visible[0], true) + `<div class="grid">${rest.map(p => card(p)).join("")}</div>`
      : "<p>Projects coming soon.</p>";
  }

  const page = document.getElementById("project-page");
  if (page) {
    const id = new URLSearchParams(location.search).get("id");
    const p = visible.find(x => x.id === id);
    if (!p) {
      page.innerHTML = `<h1>Project not found</h1><p><a href="index.html#projects">See all projects</a></p>`;
    } else {
      document.title = `${p.title} | Maximilian Waechter`;
      const part = (title, text) => text ? `<section><h2>${title}</h2><p>${esc(text)}</p></section>` : "";
      const steps = p.methods?.length
        ? `<section><h2>How I did it</h2><ol>${p.methods.map(m => `<li>${esc(m)}</li>`).join("")}</ol></section>` : "";
      const links = p.links?.length
        ? `<p class="go">${p.links.map((l, i) => `<a class="btn${i ? " line" : ""}" href="${esc(l.url)}">${esc(l.label)}</a>`).join("")}</p>` : "";
      const figs = p.images?.length
        ? `<div class="figs${p.images.length > 1 ? " two" : ""}">${p.images.map(f =>
            `<figure>${picture(f.file, f.alt)}<figcaption>${esc(f.caption)}</figcaption></figure>`).join("")}</div>` : "";
      const c = p.compare;
      const compare = c?.before?.file && c?.after?.file ? `<figure class="compare"><div class="cmp" style="--at:50%">
          <img src="img/${esc(c.after.file)}" alt="${esc(c.after.alt)}"><img class="top" src="img/${esc(c.before.file)}" alt="${esc(c.before.alt)}">
          <span class="tag l">${esc(c.before.label)}</span><span class="tag r">${esc(c.after.label)}</span>
          <input type="range" min="0" max="100" value="50" aria-label="Slide between ${esc(c.before.label)} and ${esc(c.after.label)}"><i aria-hidden="true"></i></div>
          ${c.key?.length ? `<ul class="bins">${c.key.map(k => `<li><i style="background:${esc(k[0])}"></i>${esc(k[1])}</li>`).join("")}</ul>` : ""}
          <figcaption>${esc(c.caption)}</figcaption></figure>` : "";
      const next = visible[(visible.indexOf(p) + 1) % visible.length];
      page.innerHTML = `<p class="course">${esc(p.context)}</p><h1>${esc(p.title)}</h1>${stat(p)}<p class="sum">${esc(p.summary)}</p>
        ${tags(p)}${links}${compare}${figs}
        <div class="text">${part("The question", p.question)}${part("What I found", p.findings)}${steps}${part("Data", p.data)}${part("Limits", p.limits)}</div>
        ${next !== p ? `<p class="next">Next project: <a href="${href(next)}">${esc(next.title)}</a></p>` : ""}`;
      const cmp = page.querySelector(".cmp");
      if (cmp) {
        const range = cmp.querySelector("input");
        const show = v => { range.value = v; cmp.style.setProperty("--at", `${range.value}%`); };
        const drag = e => { const b = cmp.getBoundingClientRect(); show(100 * (e.clientX - b.left) / b.width); };
        range.addEventListener("input", () => show(range.value));
        cmp.addEventListener("pointerdown", e => { cmp.setPointerCapture(e.pointerId); drag(e); });
        cmp.addEventListener("pointermove", e => cmp.hasPointerCapture(e.pointerId) && drag(e));
        cmp.addEventListener("dragstart", e => e.preventDefault());
      }
    }
  }
}
