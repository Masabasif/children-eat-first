/* Sends each journal story as a complete page, so Google, Bing and Facebook can read it.
   Stories still come from the admin page (Supabase "posts" table). */
const fs = require("fs"), path = require("path");
const SITE = "https://www.childreneatfirst.co.uk", DB = "https://evfzjuucfdbrtyuednzu.supabase.co/rest/v1/";
const KEY = "sb_publishable_gNCFXyR2oQwzvaekubhXAQ_spWfmrls", HELP = "Help for families";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const date = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" });
const okUrl = u => /^(https?:\/\/|\/(?!\/)|#|mailto:)/i.test(u || "") ? u : "";
const db = q => fetch(DB + q, { headers: { apikey: KEY } }).then(r => { if (!r.ok) throw new Error("db " + r.status); return r.json(); });

const inline = s => esc(s)
  .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => okUrl(u) ? `<img src="${u}" alt="${a}" loading="lazy">` : a)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => okUrl(u) ? `<a href="${u}"${/^http/i.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>` : t)
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
function md(text) {
  const out = []; let list = "", para = [];
  const flush = () => { if (para.length) out.push("<p>" + para.map(inline).join("\n") + "</p>"); para = []; if (list) out.push(`</${list}>`); list = ""; };
  String(text || "").replace(/\r/g, "").split("\n").forEach(l => {
    let m;
    if (!l.trim()) return flush();
    if (m = l.match(/^(#{1,4})\s+(.+)/)) { flush(); const n = Math.max(2, m[1].length); out.push(`<h${n}>${inline(m[2])}</h${n}>`); return; }
    if (m = l.match(/^\s*(?:([-*])|\d+[.)])\s+(.+)/)) {
      const k = m[1] ? "ul" : "ol"; if (list !== k) { flush(); list = k; out.push(`<${k}>`); } out.push(`<li>${inline(m[2])}</li>`); return; }
    if (m = l.match(/^>\s?(.*)/)) { flush(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); return; }
    if (/^(-{3,}|\*{3,})$/.test(l.trim())) { flush(); out.push("<hr>"); return; }
    if (list) flush(); para.push(l);
  });
  flush(); return out.join("\n");
}

module.exports = async (req, res) => {
  let page = fs.readFileSync(path.join(process.cwd(), "journal.html"), "utf8");
  const slug = String(req.query.slug || ""), send = (code, html, cache) => { res.statusCode = code; res.setHeader("Content-Type", "text/html; charset=utf-8"); res.setHeader("Cache-Control", cache); res.end(html); };
  if (!/^[\w-]{1,120}$/.test(slug)) return send(404, page, "no-store");
  let p, more;
  try {
    [[p], more] = await Promise.all([
      db(`posts?slug=eq.${slug}&status=eq.published&select=id,slug,title,excerpt,body,cover_url,category,published_at,updated_at`),
      db(`posts?slug=neq.${slug}&status=eq.published&select=slug,title,category&order=published_at.desc&limit=30`)]);
  } catch (e) { return send(503, page, "no-store"); }
  if (!p) return send(404, page, "no-store");

  const url = `${SITE}/journal/${p.slug}`, help = p.category === HELP, cover = okUrl(p.cover_url), title = `${p.title} | Children Eat First`;
  const org = { "@type": "Organization", name: "Children Eat First", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/icon.png" } };
  const ld = [{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, image: [cover || SITE + "/share.jpg"], datePublished: p.published_at, dateModified: p.updated_at || p.published_at, mainEntityOfPage: url, inLanguage: "en-GB", author: org, publisher: org },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE + "/"], ["Journal", SITE + "/journal"], [p.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }];
  const related = more.sort((a, b) => (b.category === p.category) - (a.category === p.category)).slice(0, 5);
  const box = help
    ? `<div class="share-box"><strong class="serif">Know a family who could use this? Please pass it on.</strong><br><button class="btn btn-primary btn-sm" type="button" data-share>Share this guide</button> <a class="btn btn-soft btn-sm js-donate" href="/#donate">Help feed a child</a></div>`
    : `<div class="promise"><div><p>If this calls you, give what feels true.</p><a class="btn btn-primary btn-sm js-donate" href="/#donate">Donate</a></div></div>`;
  const main = `<main id="view" data-ssr="${esc(p.id)}"><section style="padding:4rem 0 5rem"><div class="wrap"><article class="article">
<nav aria-label="Breadcrumb" class="meta"><a href="/">Home</a> / <a href="/journal">Journal</a></nav>
<p style="margin-top:1.4rem"><span class="pill">${esc(p.category || "Journal")}</span></p>
<h1 class="serif" style="font-size:clamp(2.2rem,5vw,3.4rem);line-height:1.15;font-weight:500;margin:.8rem 0">${esc(p.title)}</h1>
<p class="meta">${date(p.published_at)}</p>
${cover ? `<div class="cover" style="background-image:url('${esc(cover)}')"></div>` : ""}
<div class="prose">${md(p.body)}</div>
${box}
${related.length ? `<aside class="more"><h2 class="serif">More to read</h2><ul>${related.map(r => `<li><a href="/journal/${esc(r.slug)}">${esc(r.title)}</a></li>`).join("")}</ul></aside>` : ""}
<div class="comments"><h2 class="serif" style="font-size:1.8rem;font-weight:600">Conversation <span class="meta" id="ccount"></span></h2><div id="compose"></div><div id="clist"></div></div>
</article></div></section></main>`;
  const set = (re, v) => { page = page.replace(re, () => v); };
  set(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  set(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(p.excerpt)}">`);
  set(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(p.title)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(p.excerpt)}">`);
  set(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`);
  set(/<main id="view">[\s\S]*?<\/main>/, main);
  send(200, page, "public, max-age=0, s-maxage=300, stale-while-revalidate=86400");
};
module.exports.md = md;
