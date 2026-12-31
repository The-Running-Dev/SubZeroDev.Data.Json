import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { defineTheme, renderMasthead } from "subzerodev-platform-ui-masthead";
import { darkTheme, ecosystem, ecosystemLabel } from "subzerodev-platform-ui-masthead/presets/subzerodev";
import { site as s } from "./site.mjs";

const theme = defineTheme({ ...darkTheme.tokens, spaceInlineInset: "0" });
const main = (p) => `https://subzerodev.com/${p}`;
const masthead = renderMasthead({
  brand: { text: "SubZeroDev", href: main("") }, meta: "Professional uncertainty since 2026.", slogan: "Well… Why not?",
  ecosystem, labels: { ecosystem: ecosystemLabel, localNav: "Site navigation" },
  localNav: [["", "Effortless Action"], ["ecosystem/", "The Echo System"], ["in-the-wild/", "In the Wild"], ["contamination/", "Contamination"], ["testimonials/", "Testimonials"], ["consulting/", "Consulting"], ["investors/", "For Investors"], ["contact/", "Contact"]].map(([p, label]) => ({ href: main(p), label })),
  theme: theme.value,
});
if (!masthead.ok) throw new Error(JSON.stringify(masthead.errors));
const css = masthead.value.css + readFileSync("site.css", "utf8") + `
.flow { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0.5rem; margin: 0; padding: 0; list-style: none; }
.flow li { display: flex; align-items: center; gap: 0.5rem; }
.flow li + li::before { content: "→"; color: var(--link); }
.flow span { border: 1px solid var(--link); border-radius: 0.4rem; padding: 0.55rem 0.8rem; font-weight: 700; font-size: 0.85rem; }
@media (max-width: 40rem) { .flow { flex-direction: column; } .flow li { flex-direction: column; align-items: stretch; text-align: center; } .flow li + li::before { content: "↓"; } }
figure { margin: 0; }`;
const esc = (t) => t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (href, text) => `<a class="link" href="${href}">${esc(text)}</a>`;
const list = (tag, items) => `<${tag}>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>`;
const h = {
  p: (t) => `<p>${esc(t)}</p>`,
  head: (t) => `<h2>${esc(t)}</h2>`,
  part: (t, items) => `<section class="tool stack"><h2>${esc(t)}</h2>${list("ul", items)}</section>`,
  steps: (items) => list("ol", items),
  table: (rows) => `<table><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`,
  code: (v, caption) => `<figure class="shot"><pre><code>${esc(v)}</code></pre>${caption ? `<figcaption class="note">${esc(caption)}</figcaption>` : ""}</figure>`,
  flow: (steps, caption) => `<figure class="shot"><ol class="flow">${steps.map((s) => `<li><span>${esc(s)}</span></li>`).join("")}</ol><figcaption class="note">${esc(caption)}</figcaption></figure>`,
  shot: (file, alt, caption) => { const png = readFileSync(`images/${file}`); used.push(file); return `<figure class="shot"><a href="${file}"><img src="${file}" width="${png.readUInt32BE(16)}" height="${png.readUInt32BE(20)}" alt="${esc(alt)}"></a><figcaption class="note">${esc(caption)}</figcaption></figure>`; },
};
let used = [];
const footer = [[main(""), "SubZeroDev.com"], ["https://blog.subzerodev.com/", "Journal"], ["https://portfolio.subzerodev.com/", "Portfolio"], ["https://github.com/The-Running-Dev?tab=repositories", "Projects"], [main("contact/"), "Get in Touch"]];
const page = ({ title, description, body }) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#111113">
<style>${css}</style></head><body><div class="page">
${masthead.value.html}
${body}
<hr class="rule">
<footer class="bar"><p>Trust us… It&#x27;ll be fine. Or not.</p><nav aria-label="Footer links">${footer.map(([a, t]) => link(a, t)).join("")}</nav></footer>
</div></body></html>
`;
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const [file] of [["index.html", "Overview"], ["docs.html", "Guide"]]) {
  const tabs = `<nav class="section-tabs" aria-label="Pages">${[["index.html", "Overview"], ["docs.html", "Guide"]].map(([f, l]) => `<a href="${f}"${f === file ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;
  const about = [s.source ? link(s.source, s.sourceLabel ?? "Source") : "", s.licence ? `<span class="note">${s.licence} licence</span>` : ""].join("");
  const content = file === "index.html"
    ? `<h1>${esc(s.headline)}</h1>${h.p(s.intro)}${s.status ? `<p class="note">${esc(s.status)}</p>` : ""}${s.picture(h)}${s.overview(h)}<p class="cta"><a class="button" href="docs.html">Read the Guide</a>${about}</p>`
    : `<h1>Guide</h1>${s.docs(h)}${about ? `<p class="cta">${about}</p>` : ""}`;
  writeFileSync(`dist/${file}`, page({ title: `${s.title} · SubZeroDev`, description: s.card, body: `<p class="section-title">${esc(s.title)}</p>${tabs}<main class="stack">${content}</main>` }));
}
for (const f of new Set(used)) copyFileSync(`images/${f}`, `dist/${f}`);
