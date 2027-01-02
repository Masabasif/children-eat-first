/* Lists every published journal story for search engines. New stories appear by themselves. */
const DB = "https://evfzjuucfdbrtyuednzu.supabase.co/rest/v1/posts?status=eq.published&select=slug,updated_at&order=published_at.desc&limit=1000";
module.exports = async (req, res) => {
  try {
    const r = await fetch(DB, { headers: { apikey: "sb_publishable_gNCFXyR2oQwzvaekubhXAQ_spWfmrls" } });
    if (!r.ok) throw new Error("db " + r.status);
    const rows = await r.json();
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=600, stale-while-revalidate=86400");
    res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.filter(p => /^[\w-]+$/.test(p.slug)).map(p => `<url><loc>https://www.childreneatfirst.co.uk/journal/${p.slug}</loc><lastmod>${new Date(p.updated_at).toISOString()}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  } catch (e) { res.statusCode = 503; res.end("Please try again later"); }
};
