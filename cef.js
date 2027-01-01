/* Children Eat First - shared site script (auth, CMS content, header, helpers) */
(function () {
  const SUPABASE_URL = "https://evfzjuucfdbrtyuednzu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_gNCFXyR2oQwzvaekubhXAQ_spWfmrls";
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  /* ---------- editable content: every key the admin can change ---------- */
  const SETTINGS = [
    { group: "Links & fundraising", items: [
      ["donate_url", "Donate link, any amount (Stripe)", "url", "https://donate.stripe.com/4gM3cugH6edxfFl3KH0co02"],
      ["donate_url_1", "Gift 1 donate link (Stripe)", "url", "https://donate.stripe.com/00weVc4Yo4CX2Szchd0co03"],
      ["donate_url_2", "Gift 2 donate link (Stripe)", "url", "https://donate.stripe.com/14A3cu8aA9Xh1Ovchd0co04"],
      ["donate_url_3", "Gift 3 donate link (Stripe)", "url", "https://donate.stripe.com/8x2bJ0eyY8Td0Krdlh0co05"],
      ["shop_url", "Outside shop link (leave empty to use the shop page on this website)", "url", ""],
      ["raised_amount", "Amount raised (£, numbers only)", "text", "430"],
      ["goal_amount", "Goal (£, numbers only)", "text", "1600"],
      ["donation_count", "Number of donations", "text", "22"],
      ["figures_date", "Figures last checked (date shown)", "text", "28 December 2026"],
      ["announcement_text", "Announcement bar text (empty = hidden)", "text", ""],
      ["announcement_link", "Announcement bar link", "url", ""],
      ["contact_email", "Public contact email (footer)", "text", ""],
      ["instagram_url", "Instagram link", "url", ""],
      ["facebook_url", "Facebook link", "url", ""],
      ["tiktok_url", "TikTok link", "url", ""]
    ]},
    { group: "Home", items: [
      ["hero_welcome", "Welcome line", "text", "Welcome to Children Eat First."],
      ["hero_tagline", "Tagline", "text", "We feed children with love, and we nourish body and heart."],
      ["hero_image", "Background photo", "image", "https://images.unsplash.com/photo-1777458480883-506383822bb2?auto=format&fit=crop&w=1800&q=70"],
      ["logo_image", "Logo", "image", "unnamed%203.jpg"]
    ]},
    { group: "Giving amounts", items: [
      ["tier1_amount", "Gift 1 amount", "text", "£5"],
      ["tier1_short", "Gift 1 short label", "text", "milk and bread"],
      ["tier1_text", "Gift 1 description", "text", "buys the essentials, milk and bread"],
      ["tier1_image", "Gift 1 photo", "image", "https://images.unsplash.com/photo-1609246280917-339404083c49?auto=format&fit=crop&w=800&q=70"],
      ["tier2_amount", "Gift 2 amount", "text", "£20"],
      ["tier2_short", "Gift 2 short label", "text", "a nutritious meal"],
      ["tier2_text", "Gift 2 description", "text", "buys the essentials for a nutritious meal"],
      ["tier2_image", "Gift 2 photo", "image", "https://images.unsplash.com/photo-1605034997426-399051e3f7ae?auto=format&fit=crop&w=800&q=70"],
      ["tier3_amount", "Gift 3 amount", "text", "£80"],
      ["tier3_short", "Gift 3 short label", "text", "a therapy session"],
      ["tier3_text", "Gift 3 description", "text", "buys a therapy session for a child who needs gentle care and healing"],
      ["tier3_image", "Gift 3 photo", "image", "https://images.unsplash.com/photo-1777458480883-506383822bb2?auto=format&fit=crop&w=800&q=70"],
      ["donate_heading", "Giving section heading", "text", "Every pound, a plate of love"],
      ["promise_text", "Receipt promise", "textarea", "“I will post every receipt. Real care. Real dignity. Real change.”"]
    ]},
    { group: "My story", items: [
      ["story_heading", "Heading", "text", "Who I am, and why I began"],
      ["story_photo", "Founder photo", "image", "unnamed%202.jpg"],
      ["story_intro", "Opening line", "text", "Hi, my name is Liliana."],
      ["story_lead", "Lead quote", "textarea", "“I am building Children Eat First from the heart — a place where children are nourished in body and spirit, and every family is met with warmth, dignity and love.”"],
      ["story_p1", "Paragraph", "textarea", "“For years I stayed silent. But in 2026 the veil lifted fully for me.”"],
      ["story_quote", "Highlighted quote", "textarea", "“We are here to feed the innocents, not the illusions.”"],
      ["story_p2", "Paragraph", "textarea", "“I know poverty. I was raised in poverty but never spoke about it. Alone I can’t change the world, but with collaboration I can.”"],
      ["story_p3", "Paragraph", "textarea", "“Every pound goes straight to children who need it most: food in empty bowls, and therapies for bodies that hurt.”"],
      ["story_signature", "Signature", "text", "With Infinite Love, Liliana"],
      ["pull_quote", "Large quote (2 lines, use a new line)", "textarea", "Children eat first.\nBecause we are the children."]
    ]},
    { group: "The cause", items: [
      ["cause_heading", "Heading", "text", "More than a meal"],
      ["cause_intro", "Introduction", "textarea", "Children Eat First is not only about feeding children. It is about everything else they lack. I want to nourish them emotionally and help them grow strong in mind and heart, face to face."],
      ["pillar1_title", "Pillar 1 title", "text", "Body"],
      ["pillar1_text", "Pillar 1 text", "textarea", "Good food first: milk, bread and nutritious meals, so no child is too hungry to grow."],
      ["pillar2_title", "Pillar 2 title", "text", "Heart"],
      ["pillar2_text", "Pillar 2 text", "textarea", "Emotional nourishment and gentle care, including therapy for children who need time and kindness to heal."],
      ["pillar3_title", "Pillar 3 title", "text", "Mind"],
      ["pillar3_text", "Pillar 3 text", "textarea", "Helping children grow strong in mind and heart, face to face, with real people who show up."]
    ]},
    { group: "Film band", items: [
      ["film_title", "Big line", "text", "The children are waiting."],
      ["film_sub", "Small line", "textarea", "“If this calls you, give what feels true. If not, walk past in peace.”"],
      ["film_button", "Button text", "text", "Give what feels true"],
      ["film_video", "Video link (.mp4)", "url", "https://videos.pexels.com/video-files/20729438/20729438-hd_1280_720_24fps.mp4"]
    ]},
    { group: "Vision", items: [
      ["vision_heading", "Heading", "text", "We start locally, then grow"],
      ["step1_title", "Step 1 title", "text", "Begin at home"],
      ["step1_text", "Step 1 text", "textarea", "“Local families first, then wherever the orchard calls.” One table, one family, one receipt at a time."],
      ["step2_title", "Step 2 title", "text", "Grow together"],
      ["step2_text", "Step 2 text", "textarea", "Alone I can’t change the world, but with collaboration, with Friends of Children Eat First, we can."],
      ["step3_title", "Step 3 title", "text", "Go face to face"],
      ["step3_text", "Step 3 text", "textarea", "One day, to children wherever the call comes from."],
      ["vision_places", "Places", "text", "Africa · Afghanistan · Gaza · wherever the place is calling"]
    ]},
    { group: "Get involved & FAQ", items: [
      ["friends_heading", "Heading", "text", "Become a Friend of Children Eat First"],
      ["faq1_q", "Question 1", "text", "Where does my money go?"],
      ["faq1_a", "Answer 1", "textarea", "£5 buys the essentials, milk and bread. £20 buys the essentials for a nutritious meal. £80 buys a therapy session for a child who needs gentle care and healing."],
      ["faq2_q", "Question 2", "text", "How will I know my gift was used?"],
      ["faq2_a", "Answer 2", "textarea", "“I will post every receipt. Real care. Real dignity. Real change.” Every receipt appears in the Receipts section of this site."],
      ["faq3_q", "Question 3", "text", "Is it only about food?"],
      ["faq3_a", "Answer 3", "textarea", "No. Children Eat First is about everything else children lack too: nourishing them emotionally and helping them grow strong in mind and heart, face to face."],
      ["faq4_q", "Question 4", "text", "Where does Children Eat First work?"],
      ["faq4_a", "Answer 4", "textarea", "We start locally, then grow. The bigger dream is to one day go face to face to children in places like Africa, Afghanistan, Gaza, or wherever the place is calling."]
    ]},
    { group: "Receipts & shop", items: [
      ["receipts_intro", "Receipts introduction", "textarea", "Every gift is spent on children, and every receipt is shared here. You will see what was bought and how it helped, always with care for each family’s privacy and dignity."],
      ["shop_heading", "Shop heading", "text", "The shop"],
      ["shop_text", "Shop text", "textarea", "Soft sage t-shirts with the golden Children Eat First script. And gifts too: bags, bottles, mugs, blankets and scarves."],
      ["footer_tagline", "Footer tagline", "text", "Feeding children with love · Nourishing body and heart"]
    ]},
    { group: "Friends of Children Eat First", items: [
      ["friends_list", "Friends, one per line. To add a link: Name | https://their-website", "textarea", "Elevate Media"]
    ]},
    { group: "Shop products: prices, photos, payment links", items: [
      ["shop_tee_price", "T-shirt price", "text", "£14.44"],
      ["shop_tee_big_price", "T-shirt price, bigger sizes", "text", "£16.44"],
      ["shop_tee_pay", "T-shirt payment link (Stripe or PayPal)", "url", "https://buy.stripe.com/9B64gygH6c5p1Ov3KH0co00"],
      ["shop_tee_big_pay", "T-shirt bigger sizes payment link", "url", "https://buy.stripe.com/6oU3cu0I81qLal12GD0co01"],
      ["shop_tee_image", "T-shirt photo", "image", ""],
      ...[["bag", "Bags"], ["bottle", "Bottles"], ["mug", "Mugs"], ["blanket", "Blankets"], ["scarf", "Scarves"]].flatMap(([k, n]) => [
        ["shop_" + k + "_price", n + ": price (empty = on request)", "text", ""],
        ["shop_" + k + "_pay", n + ": payment link", "url", ""],
        ["shop_" + k + "_image", n + ": photo", "image", ""]])
    ]},
    { group: "Search engines", items: [
      ["seo_title", "Page title", "text", "Children Eat First | Feeding children with love"],
      ["seo_description", "Description", "textarea", "Children Eat First, founded by Liliana DaCruz, feeds children with love and nourishes body and heart."]
    ]}
  ];
  const DEFAULTS = {};
  SETTINGS.forEach(g => g.items.forEach(i => { DEFAULTS[i[0]] = i[3]; }));

  /* ---------- helpers ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nl2br = s => esc(s).replace(/\n/g, "<br>");
  const fmtDate = d => d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  const ago = d => {
    const s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 60) return "just now"; if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago"; if (s < 604800) return Math.floor(s / 86400) + "d ago";
    return fmtDate(d);
  };
  const qs = k => new URLSearchParams(location.search).get(k);
  const md = text => {
    if (window.marked && window.DOMPurify) return DOMPurify.sanitize(marked.parse(text || ""));
    return nl2br(text);
  };
  const initials = n => (n || "?").split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();
  const safeUrl = u => /^(https?:\/\/|\/|#|mailto:)/i.test(u || "") || /^[\w%.-]+\.(jpg|jpeg|png|webp|gif)$/i.test(u || "") ? u : "";

  function toast(msg, kind) {
    let box = document.getElementById("cef-toasts");
    if (!box) { box = document.createElement("div"); box.id = "cef-toasts"; document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "cef-toast " + (kind || "");
    t.textContent = msg; box.appendChild(t);
    setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3800);
  }

  /* ---------- settings ---------- */
  let settingsCache = null;
  async function loadSettings() {
    if (settingsCache) return settingsCache;
    const out = { ...DEFAULTS };
    try {
      const { data } = await sb.from("site_settings").select("key,value");
      (data || []).forEach(r => { if (r.value !== null && r.value !== "") out[r.key] = r.value; else if (r.key in DEFAULTS && r.value === "") out[r.key] = ""; });
    } catch (e) { /* offline: defaults */ }
    settingsCache = out; return out;
  }
  function applySettings(s) {
    document.querySelectorAll("[data-cms]").forEach(el => { const v = s[el.dataset.cms]; if (v !== undefined && v !== "") el.textContent = v; });
    document.querySelectorAll("[data-cms-br]").forEach(el => { const v = s[el.dataset.cmsBr]; if (v) el.innerHTML = nl2br(v); });
    document.querySelectorAll("[data-cms-src]").forEach(el => { const v = safeUrl(s[el.dataset.cmsSrc]); if (v) el.src = v; });
    document.querySelectorAll("[data-cms-bg]").forEach(el => { const v = safeUrl(s[el.dataset.cmsBg]); if (v) el.style.backgroundImage = `url("${v.replace(/"/g, "%22")}")`; });
    document.querySelectorAll("[data-cms-hero]").forEach(el => { const v = safeUrl(s[el.dataset.cmsHero]); if (v) el.style.backgroundImage = `linear-gradient(180deg,rgba(248,239,234,.78),rgba(248,239,234,.93) 70%,var(--blush)),url("${v.replace(/"/g, "%22")}")`; });
    const raised = parseFloat(s.raised_amount) || 0, goal = parseFloat(s.goal_amount) || 0;
    const pct = goal ? Math.min(100, Math.round(raised / goal * 100)) : 0;
    document.querySelectorAll("[data-raised]").forEach(el => el.textContent = "£" + raised.toLocaleString("en-GB"));
    document.querySelectorAll("[data-goal]").forEach(el => el.textContent = "£" + goal.toLocaleString("en-GB"));
    document.querySelectorAll("[data-count]").forEach(el => el.textContent = s.donation_count);
    document.querySelectorAll("[data-figdate]").forEach(el => el.textContent = s.figures_date);
    document.querySelectorAll("[data-bar]").forEach(el => el.style.width = Math.max(pct, 3) + "%");
    document.querySelectorAll("[data-pct]").forEach(el => el.textContent = pct + "%");
    // links
    const donate = safeUrl(s.donate_url);
    document.querySelectorAll(".js-donate").forEach(a => { const url = safeUrl(s["donate_url_" + a.dataset.gift]) || donate; if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } });
    const shop = safeUrl(s.shop_url);
    document.querySelectorAll(".js-shop").forEach(a => { if (shop) { a.href = shop; a.target = "_blank"; a.rel = "noopener"; } });
    document.querySelectorAll(".soon").forEach(a => { if (shop) { a.classList.remove("soon"); a.removeAttribute("aria-disabled"); a.textContent = "Visit the shop"; } });
    const fb = safeUrl(s.facebook_url);
    document.querySelectorAll("[data-fb]").forEach(a => { a.hidden = !fb; if (fb) a.href = fb; });
    // film
    const v = document.querySelector("[data-cms-video]");
    if (v && safeUrl(s.film_video) && v.querySelector("source")?.src !== s.film_video) { v.querySelector("source").src = s.film_video; v.load(); }
    // announcement
    const bar = document.getElementById("announce");
    if (bar) {
      if (s.announcement_text) {
        bar.hidden = false;
        const link = safeUrl(s.announcement_link);
        bar.innerHTML = link ? `<a href="${esc(link)}">${esc(s.announcement_text)} &rarr;</a>` : esc(s.announcement_text);
      } else bar.hidden = true;
    }
    if (document.body.dataset.page === "home") {
      if (s.seo_title) document.title = s.seo_title;
      const m = document.querySelector('meta[name="description"]'); if (m && s.seo_description) m.content = s.seo_description;
    }
    // socials
    const soc = document.getElementById("socials");
    if (soc) {
      const items = [["instagram_url", "Instagram"], ["facebook_url", "Facebook"], ["tiktok_url", "TikTok"]].filter(([k]) => safeUrl(s[k]));
      soc.innerHTML = items.map(([k, n]) => `<a href="${esc(s[k])}" target="_blank" rel="noopener">${n}</a>`).join("") +
        (s.contact_email ? `<a href="mailto:${esc(s.contact_email)}">${esc(s.contact_email)}</a>` : "");
    }
  }

  /* ---------- auth ---------- */
  let current = { user: null, profile: null };
  async function refreshUser() {
    const { data: { session } } = await sb.auth.getSession();
    current.user = session?.user || null;
    current.profile = null;
    if (current.user) {
      const { data } = await sb.from("profiles").select("id,full_name,avatar_url,bio,role,created_at").eq("id", current.user.id).maybeSingle();
      current.profile = data;
    }
    renderAccountButton();
    document.dispatchEvent(new CustomEvent("cef:auth", { detail: current }));
    return current;
  }
  const isAdmin = () => current.profile?.role === "admin";

  function renderAccountButton() {
    const slot = document.getElementById("account-slot");
    if (!slot) return;
    if (current.user) {
      const name = current.profile?.full_name || current.user.email;
      slot.innerHTML = `<div class="acct-menu"><button class="avatar" aria-label="My account" title="${esc(name)}">${esc(initials(name))}</button>
        <div class="acct-drop"><div class="acct-name">${esc(name)}</div>
        <a href="account.html">My account</a><a href="wishlist.html#mine">My wish list</a>
        ${isAdmin() ? '<a href="admin.html">Admin dashboard</a>' : ""}
        <button type="button" data-signout>Sign out</button></div></div>`;
      slot.querySelector(".avatar").onclick = e => { e.stopPropagation(); slot.querySelector(".acct-menu").classList.toggle("open"); };
      slot.querySelector("[data-signout]").onclick = async () => { await sb.auth.signOut(); toast("Signed out"); location.reload(); };
      if (!window.__cefMenuBound) { window.__cefMenuBound = true; document.addEventListener("click", () => document.querySelector(".acct-menu.open")?.classList.remove("open")); }
    } else {
      slot.innerHTML = `<button class="btn btn-soft btn-sm" type="button" data-open-auth>Sign in</button>`;
      slot.querySelector("[data-open-auth]").onclick = () => openAuth("signin");
    }
  }

  function openAuth(mode, after) {
    let m = document.getElementById("auth-modal");
    if (!m) {
      m = document.createElement("div"); m.id = "auth-modal"; m.className = "modal";
      m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button class="modal-x" aria-label="Close">&times;</button>
        <img src="unnamed%203.jpg" alt="" class="modal-logo">
        <h3 id="auth-title"></h3><p class="modal-sub"></p>
        <form class="stack" novalidate>
          <label data-f="name">Your name<input name="name" autocomplete="name" maxlength="80"></label>
          <label data-f="email">Email<input name="email" type="email" autocomplete="email" required></label>
          <label data-f="password">Password<input name="password" type="password" autocomplete="current-password" minlength="6" required></label>
          <button class="btn btn-primary" type="submit"></button>
          <p class="form-msg" aria-live="polite"></p>
        </form>
        <p class="modal-links"></p><p class="meta center">See our <a href="privacy.html">privacy notice</a>.</p></div>`;
      document.body.appendChild(m);
      m.addEventListener("click", e => { if (e.target === m || e.target.classList.contains("modal-x")) m.classList.remove("open"); });
    }
    const set = (md) => {
      m.dataset.mode = md;
      const t = { signin: ["Welcome back", "Sign in to comment, join the community and keep your wish list.", "Sign in"],
        signup: ["Become a Friend", "Create a free account to comment, start threads and save a wish list.", "Create my account"],
        reset: ["Reset your password", "We will email you a link to set a new password.", "Send reset link"] }[md];
      m.querySelector("h3").textContent = t[0]; m.querySelector(".modal-sub").textContent = t[1];
      m.querySelector("button[type=submit]").textContent = t[2];
      m.querySelector('[data-f="name"]').hidden = md !== "signup";
      m.querySelector('[data-f="password"]').hidden = md === "reset";
      m.querySelector("input[name=password]").autocomplete = md === "signup" ? "new-password" : "current-password";
      m.querySelector(".form-msg").textContent = "";
      m.querySelector(".modal-links").innerHTML = md === "signin"
        ? `New here? <a href="#" data-m="signup">Create an account</a> &middot; <a href="#" data-m="reset">Forgot password?</a>`
        : `Already a Friend? <a href="#" data-m="signin">Sign in</a>`;
      m.querySelectorAll("[data-m]").forEach(a => a.onclick = e => { e.preventDefault(); set(a.dataset.m); });
    };
    set(mode || "signin");
    const form = m.querySelector("form");
    form.onsubmit = async e => {
      e.preventDefault();
      const f = new FormData(form), msg = m.querySelector(".form-msg"), btn = form.querySelector("button[type=submit]");
      const email = (f.get("email") || "").trim(), password = f.get("password") || "", name = (f.get("name") || "").trim();
      if (!email) { msg.textContent = "Please enter your email."; return; }
      btn.disabled = true; msg.textContent = "One moment…";
      try {
        const md = m.dataset.mode;
        if (md === "signin") {
          const { error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw error;
          m.classList.remove("open"); await refreshUser(); toast("Welcome back"); if (after) after();
        } else if (md === "signup") {
          if (password.length < 8) throw new Error("Please choose a password of at least 8 characters.");
          const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name || email.split("@")[0] } } });
          if (error) throw error;
          if (data.session) { m.classList.remove("open"); await refreshUser(); toast("Welcome, Friend"); if (after) after(); }
          else msg.textContent = "Almost there. Please check your inbox and click the link to confirm your email, then sign in.";
        } else {
          const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/account" });
          if (error) throw error;
          msg.textContent = "If that email has an account, a reset link is on its way.";
        }
      } catch (err) { msg.textContent = err.message || "Something went wrong. Please try again."; }
      btn.disabled = false;
    };
    m.classList.add("open");
    setTimeout(() => m.querySelector(m.dataset.mode === "signup" ? "input[name=name]" : "input[name=email]").focus(), 50);
  }
  function requireUser(after) { if (current.user) { after(); return true; } openAuth("signup", after); return false; }

  sb.auth.onAuthStateChange((event) => {
    if (event !== "PASSWORD_RECOVERY") return;
    try { sessionStorage.setItem("cef_recovery", "1"); } catch (e) {}
    if (!location.pathname.includes("account")) location.href = "account.html#reset";
    else document.dispatchEvent(new CustomEvent("cef:auth", { detail: current }));
  });

  /* ---------- shared header & footer ---------- */
  function renderChrome() {
    const page = document.body.dataset.page || "";
    const h = document.getElementById("site-header");
    if (h) {
      const link = (href, label, key) => `<li><a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a></li>`;
      h.innerHTML = `<div id="announce" class="announce" hidden></div>
      <header><div class="wrap nav">
        <a class="brand" href="index.html" aria-label="Children Eat First home"><img src="unnamed%203.jpg" alt="" data-cms-src="logo_image"><span>Children Eat First</span></a>
        <button class="menu" aria-label="Menu" aria-expanded="false" type="button">&#9776;</button>
        <ul class="links">
          ${link("index.html#story", "My story", "story")}
          ${link("index.html#cause", "The cause", "cause")}
          ${link("shop.html", "Shop", "shop")}
          ${link("friends.html", "Friends", "friends")}
          ${link("index.html#contact", "Contact", "contact")}
          <li><a class="btn btn-primary btn-sm js-donate" href="index.html#donate">Donate</a></li>
          <li id="account-slot"></li>
        </ul></div></header>`;
      const menu = h.querySelector(".menu"), links = h.querySelector(".links");
      const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
      menu.onclick = () => setMenu(!links.classList.contains("open"));
      links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    }
    const f = document.getElementById("site-footer");
    if (f) {
      f.innerHTML = `<footer><div class="wrap">
        <div class="script">Children Eat First</div>
        <p class="serif" style="font-style:italic;font-size:1.15rem" data-cms="footer_tagline">Feeding children with love · Nourishing body and heart</p>
        <nav><a href="index.html#story">My story</a><a href="shop.html">Shop</a><a href="friends.html">Friends</a><a href="index.html#contact">Contact</a><a href="journal.html">Journal</a><a href="community.html">Community</a><a href="wishlist.html">Wish list</a><a href="index.html#receipts">Receipts</a><a class="js-donate" href="index.html#donate">Donate</a><a href="account.html">My account</a><a href="privacy.html">Privacy</a></nav>
        <nav id="socials" class="socials"></nav>
        <small>&copy; ${new Date().getFullYear()} Children Eat First &middot; childreneatfirst.co.uk</small>
        <small class="credits">Photos on <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> &middot; Film on <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a> by Nicky Pe &middot; Payments and donations by Stripe</small>
      </div></footer>`;
    }
  }

  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
    document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
  }

  async function boot() {
    renderChrome();
    const s = await loadSettings();
    applySettings(s);
    reveal();
    await refreshUser();
    document.dispatchEvent(new CustomEvent("cef:ready", { detail: { settings: s } }));
  }

  window.CEF = { sb, SETTINGS, DEFAULTS, esc, nl2br, md, fmtDate, ago, qs, toast, openAuth, requireUser, isAdmin, current: () => current,
    refreshUser, loadSettings, applySettings, reveal, initials, safeUrl, resetSettingsCache: () => { settingsCache = null; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
