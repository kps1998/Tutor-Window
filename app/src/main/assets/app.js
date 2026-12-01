"use strict";
const byId = id => document.getElementById(id);
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem("shortlist") || "[]");
  if (Array.isArray(ids))
    saved = new Set(ids.filter(id => tutors.some(t => t.id === id)));
} catch {}
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function toggle(id) {
  if (saved.has(id))
    saved.delete(id);
  else
    saved.add(id);
  try {
    localStorage.setItem("shortlist", JSON.stringify([...saved]));
  } catch {}
  render();
}
function render() {
  const results = byId("results");
  results.replaceChildren();
  const list = byId("saved");
  list.replaceChildren();
  for (const t of tutors.filter(t => saved.has(t.id))) {
    const b = element("button", "Remove " + t.name);
    b.onclick = () => toggle(t.id);
    list.append(b, document.createTextNode(" "));
  }
  if (!saved.size)
    list.textContent = "Save a tutor to compare options here.";
  try {
    const [h,m] = byId("time").value.split(":").map(Number);
    const hits = findTutors(tutors, {
      subject: byId("subject").value,
      day: byId("day").value,
      start: h * 60 + m,
      duration: Number(byId("length").value),
      budget: byId("budget").valueAsNumber,
      mode: byId("mode").value
    });
    byId("summary").textContent = hits.length ? hits.length + " available · lowest hourly rate first" : "No full-session matches. Try another day or a shorter session.";
    for (const t of hits) {
      const card = element("article", "");
      const save = element("button", saved.has(t.id) ? "Remove from shortlist" : "Save to shortlist");
      save.setAttribute("aria-label", save.textContent + " · " + t.name);
      save.onclick = () => toggle(t.id);
      card.append(element("h3", t.name), element("p", t.subject + " · " + t.language), element("p", t.bio), element("p", "€" + t.rate + "/hour · " + t.modes.join(" / ")), save);
      results.append(card);
    }
  } catch (e) {
    byId("summary").textContent = e.message;
  }
}
byId("filters").addEventListener("input", render);
byId("filters").addEventListener("submit", e => e.preventDefault());
render();
