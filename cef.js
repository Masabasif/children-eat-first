/* Children Eat First - shared site script (auth, CMS content, header, helpers) */
(function () {
  const SUPABASE_URL = "https://evfzjuucfdbrtyuednzu.supabase.co";
  const SUPABASE_KEY = "sb_publishable_gNCFXyR2oQwzvaekubhXAQ_spWfmrls";
  /* if the database library cannot load, the site still shows its built-in words and links */
  const offline = (() => { const r = { data: null, error: { message: "Could not connect. Please try again." } }, p = new Proxy(function () {}, { get: (_, k) => k === "then" ? ok => ok(r) : p, apply: () => p }); return p; })();
  const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : offline;
  document.documentElement.classList.add("js");

  const GIFTS = [["bag", "Bags", "https://images.unsplash.com/photo-1574365569389-a10d488ca3fb?auto=format&fit=crop&w=800&q=60"], ["bottle", "Bottles", "https://images.unsplash.com/photo-1605714312496-01e90cb509cc?auto=format&fit=crop&w=800&q=60"], ["mug", "Mugs", "https://images.unsplash.com/photo-1687158179173-b9f3eac1fde9?auto=format&fit=crop&w=800&q=60"], ["blanket", "Blankets", "https://images.unsplash.com/photo-1491245257527-395e9c480145?auto=format&fit=crop&w=800&q=60"], ["scarf", "Scarves", "https://images.unsplash.com/photo-1457545195570-67f207084966?auto=format&fit=crop&w=800&q=60"]];

  /* ---------- editable content: every key the admin can change ---------- */
  const SETTINGS = [
    { group: "Links & fundraising", items: [
      ["donate_url", "Donate link, any amount (Stripe)", "url", "https://donate.stripe.com/4gM3cugH6edxfFl3KH0co02"],
      ["donate_url_1", "Gift 1 donate link (Stripe)", "url", "https://donate.stripe.com/00weVc4Yo4CX2Szchd0co03"],
      ["donate_url_2", "Gift 2 donate link (Stripe)", "url", "https://donate.stripe.com/14A3cu8aA9Xh1Ovchd0co04"],
      ["donate_url_3", "Gift 3 donate link (Stripe)", "url", "https://donate.stripe.com/8x2bJ0eyY8Td0Krdlh0co05"],
      ["shop_url", "Outside shop link (leave empty to use the shop page on this website)", "url", ""],
      ["raised_amount", "Amount raised (£, numbers only; empty = total hidden)", "text", ""],
      ["goal_amount", "Goal (£, numbers only)", "text", ""],
      ["donation_count", "Number of donations", "text", ""],
      ["figures_date", "Figures last checked (date shown)", "text", ""],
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
      ["hero_image", "Background photo", "image", "https://images.unsplash.com/photo-1777458480883-506383822bb2?auto=format&fit=crop&w=1200&q=60"],
      ["logo_image", "Logo", "image", "/logo.webp"]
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
      ["tier3_image", "Gift 3 photo", "image", "https://images.unsplash.com/photo-1765913186506-a4f1ca060ced?auto=format&fit=crop&w=800&q=70"],
      ["impact_button", "Word under each amount at the top", "text", "Give"],
      ["donate_heading", "Giving section heading", "text", "Every pound, a plate of love"],
      ["promise_text", "Note about updates", "textarea", "I will share regular updates on how gifts are used. Real care. Real dignity. Real change."],
      ["stripe_note", "Small line above the donate button", "text", "Donations are paid securely through Stripe."],
      ["any_heading", "Any amount, heading", "text", "Give what feels true"]
    ]},
    { group: "Latest news on the home page", items: [
      ["latest_eyebrow", "Small heading", "text", "New Year 2027"],
      ["latest_heading", "Heading", "text", "The same simple promise"],
      ["latest_text", "News text (empty = the whole section is hidden)", "textarea", "“Our Tuesday soup lunches will be back very soon after New Year, and I can’t wait to see those smiles again.”"],
      ["latest_more", "Second line", "textarea", "“Kindness grows when we share it.”"],
      ["latest_button", "Button words", "text", "Read Liliana’s post on Facebook"],
      ["latest_link", "Button link (empty = no button)", "url", "https://www.facebook.com/share/p/1GbVjKajLv/"],
      ["latest_image", "Photo", "image", "https://images.pexels.com/photos/4495761/pexels-photo-4495761.jpeg?auto=compress&cs=tinysrgb&w=1000"]
    ]},
    { group: "My story", items: [
      ["story_heading", "Heading", "text", "Who I am, and why I began"],
      ["story_photo", "Founder photo", "image", "/portrait.webp"],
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
      ["pillar1_image", "Pillar 1 photo", "image", "https://images.unsplash.com/photo-1585251174338-f0c60c67d723?auto=format&fit=crop&w=800&q=60"],
      ["pillar2_image", "Pillar 2 photo", "image", "https://images.unsplash.com/photo-1476994230281-1448088947db?auto=format&fit=crop&w=800&q=60"],
      ["pillar3_image", "Pillar 3 photo", "image", "https://images.unsplash.com/photo-1614226114667-c8318d06f300?auto=format&fit=crop&w=800&q=60"],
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
      ["step1_text", "Step 1 text", "textarea", "“Local families first, then wherever the orchard calls.” One table, one family at a time."],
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
      ["faq3_q", "Question 3", "text", "Is it only about food?"],
      ["faq3_a", "Answer 3", "textarea", "No. Children Eat First is about everything else children lack too: nourishing them emotionally and helping them grow strong in mind and heart, face to face."],
      ["faq4_q", "Question 4", "text", "Where does Children Eat First work?"],
      ["faq4_a", "Answer 4", "textarea", "We start locally, then grow. The bigger dream is to one day go face to face to children in places like Africa, Afghanistan, Gaza, or wherever the place is calling."],
      ["faq2_q", "Extra question (empty = hidden)", "text", ""],
      ["faq2_a", "Extra answer", "textarea", ""],
      ["faq5_q", "Another extra question (empty = hidden)", "text", ""],
      ["faq5_a", "Another extra answer", "textarea", ""]
    ]},
    { group: "Gift updates & shop", items: [
      ["receipts_intro", "Gift updates introduction (shows once you add an update)", "textarea", "What your gifts have made possible, shared with care for each family’s privacy and dignity."],
      ["shop_heading", "Shop heading", "text", "The shop"],
      ["shop_text", "Shop text", "textarea", "Soft sage t-shirts with the golden Children Eat First script. And gifts coming very soon: bags, bottles, mugs, blankets and scarves."],
      ["footer_tagline", "Footer tagline", "text", "Feeding children with love · Nourishing body and heart"]
    ]},
    { group: "Friends of Children Eat First", items: [
      ["friends_list", "Friends, one per line: Name | https://their-website | logo picture link | a few words about them (only the name is needed)", "textarea", "AI Walay | https://www.aiwalay.com/?utm_source=childreneatfirst&utm_medium=referral | https://www.aiwalay.com/assets/aiwalay-wordmark-D-1Nuyh-.png | Websites, IT support and AI for businesses\nTaste of Portugal | https://www.facebook.com/BodminTasteofportugal/ | https://graph.facebook.com/BodminTasteofportugal/picture?type=large | Portuguese café and restaurant, Bodmin\nElevate Media | https://www.facebook.com/elevatemedia0 | https://graph.facebook.com/elevatemedia0/picture?type=large | Marketing agency\nZero Saints | https://www.facebook.com/ZeroSaintsOfficial | https://graph.facebook.com/ZeroSaintsOfficial/picture?type=large | Clothing and accessories, Bodmin\nRide N Shine | https://www.facebook.com/185059401348716/ | https://graph.facebook.com/185059401348716/picture?type=large | Hand car wash and valeting\nLuís Taxis\nSoul Nails\nMira Pia\nNelson Ribeiro\nNélia Felicio Education\nVanessa Tropic"],
      ["friends_first", "Words under the first Friend (empty = hidden)", "text", "Our very first Friend"],
      ["friends_first_name", "Who was the first Friend", "text", "Elevate Media"],
      ["footer_credit", "Website credit in the footer (empty = hidden)", "text", "Website care by AI Walay"],
      ["footer_credit_link", "Website credit link", "url", "https://www.aiwalay.com/?utm_source=childreneatfirst&utm_medium=referral&utm_content=footer"],
      ["friends_thanks", "Thank-you line under the Friends", "text", "With gratitude, from Liliana and the children"]
    ]},
    { group: "Shop products: prices, photos, payment links", items: [
      ["shop_tee_price", "T-shirt price", "text", "£14.44"],
      ["shop_tee_big_price", "T-shirt price, bigger sizes", "text", "£16.44"],
      ["shop_tee_pay", "T-shirt payment link (Stripe or PayPal)", "url", "https://buy.stripe.com/9B64gygH6c5p1Ov3KH0co00"],
      ["shop_tee_big_pay", "T-shirt bigger sizes payment link", "url", "https://buy.stripe.com/6oU3cu0I81qLal12GD0co01"],
      ["shop_tee_image", "T-shirt photo", "image", ""],
      ...GIFTS.flatMap(([k, n, img]) => [
        ["shop_" + k + "_price", n + ": price (empty = coming soon)", "text", ""],
        ["shop_" + k + "_pay", n + ": payment link", "url", ""],
        ["shop_" + k + "_image", n + ": photo", "image", img]])
    ]},
    { group: "Shop: names, descriptions and extra products", items: [
      ["shop_tee_name", "T-shirt name", "text", "T-shirt"],
      ["shop_tee_text", "T-shirt description", "textarea", "Sage, with the golden Children Eat First script."],
      ["shop_tee_big_name", "Bigger t-shirt name", "text", "T-shirt, bigger sizes"],
      ["shop_tee_big_text", "Bigger t-shirt description", "textarea", "The same t-shirt in bigger sizes."],
      ...GIFTS.flatMap(([k, n]) => [["shop_" + k + "_name", n + ": name (type - to hide this product)", "text", n], ["shop_" + k + "_text", n + ": description", "textarea", ""]]),
      ["shop_extra", "Extra products, one per line: Name | price | photo link | payment link | description", "textarea", ""],
      ["shop_gifts_heading", "Heading above gifts without a price yet", "text", "More gifts, coming soon"],
      ["shop_ask", "Question link under the t-shirt", "text", "Ask about sizes or postage"],
      ["shop_soon", "Words on gifts without a price yet", "text", "Coming soon"],
      ["shop_photo_note", "Note under the products", "textarea", "Gift photos are examples. The finished item may look different."]
    ]},
    { group: "Shop page words", items: [
      ["shop_eyebrow", "Small heading", "text", "Wear the love", "[data-page=shop] .page-hero .eyebrow, #shop .eyebrow"],
      ["shop_page_title", "Page heading", "text", "The shop", "[data-page=shop] .page-hero h1"],
      ["shop_page_intro", "Introduction", "textarea", "T-shirts from Children Eat First, with gifts coming very soon.", "[data-page=shop] .lead2"],
      ["shop_note1_title", "Note 1 title", "text", "UK postage", ".notes div:nth-child(1) h3"],
      ["shop_note1_text", "Note 1 text", "textarea", "Added at cost. Liliana will email you the amount before posting.", ".notes div:nth-child(1) p"],
      ["shop_note2_title", "Note 2 title", "text", "Collection", ".notes div:nth-child(2) h3"],
      ["shop_note2_text", "Note 2 text", "textarea", "Free.", ".notes div:nth-child(2) p"],
      ["shop_note3_title", "Note 3 title", "text", "Other items and gifts", ".notes div:nth-child(3) h3"],
      ["shop_note3_text", "Note 3 text", "textarea", "Quoted on request.", ".notes div:nth-child(3) p"],
      ["order_heading", "Order form heading", "text", "Order or ask", "#order h2"],
      ["order_intro", "Order form introduction", "textarea", "T-shirts can be bought straight away with “Buy now” above. For anything else, tell Liliana what you would like and she will reply by email with the total and how to pay. Nothing is charged when you send this form.", "#order h2 + p"],
      ["order_button", "Order form button", "text", "Send my request", "#order-form button"],
      ["shop_home_button", "Home page shop button", "text", "Visit the shop", "#shop .js-shop"]
    ]},
    { group: "Home: more photos", items: [
      ["step1_image", "Vision step 1", "image", "https://images.pexels.com/photos/4198049/pexels-photo-4198049.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["step2_image", "Vision step 2", "image", "https://images.pexels.com/photos/9630204/pexels-photo-9630204.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["step3_image", "Vision step 3", "image", "https://images.pexels.com/photos/33770621/pexels-photo-33770621.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["way1_image", "Way 1, Give", "image", "https://images.pexels.com/photos/4964485/pexels-photo-4964485.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["way2_image", "Way 2, Join", "image", "https://images.pexels.com/photos/6633452/pexels-photo-6633452.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["way3_image", "Way 3, Share", "image", "https://images.pexels.com/photos/7784602/pexels-photo-7784602.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["way4_image", "Way 4, Talk with us", "image", "https://images.pexels.com/photos/8790886/pexels-photo-8790886.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["contact_image", "Above the contact form", "image", "https://images.pexels.com/photos/9700837/pexels-photo-9700837.jpeg?auto=compress&cs=tinysrgb&w=800"],
      ["vision_image", "Vision background", "image", "https://images.unsplash.com/photo-1659787704391-d98510483feb?auto=format&fit=crop&w=1200&q=45"]
    ]},
    { group: "Page header photos", items: [
      ["page_account_image", "My account", "image", "https://images.pexels.com/photos/6633452/pexels-photo-6633452.jpeg?auto=compress&cs=tinysrgb&w=1400"],
      ["page_privacy_image", "Privacy", "image", "https://images.pexels.com/photos/9700837/pexels-photo-9700837.jpeg?auto=compress&cs=tinysrgb&w=1400"],
      ["page_shop_image", "Shop", "image", "https://images.unsplash.com/photo-1491245257527-395e9c480145?auto=format&fit=crop&w=1400&q=60"],
      ["page_friends_image", "Friends", "image", "https://images.unsplash.com/photo-1547573854-74d2a71d0826?auto=format&fit=crop&w=1400&q=60"],
      ["page_journal_image", "Journal", "image", "https://images.unsplash.com/photo-1568051417544-7be7671f4c2a?auto=format&fit=crop&w=1400&q=60"],
      ["page_community_image", "Community", "image", "https://images.unsplash.com/photo-1740065592719-052d3e5ec6fb?auto=format&fit=crop&w=1400&q=60"],
      ["page_wishlist_image", "Wish list", "image", "https://images.unsplash.com/photo-1693762894461-8305cd26ba9f?auto=format&fit=crop&w=1400&q=60"],
      ["journal_image", "Journal stories without their own photo", "image", "https://images.unsplash.com/photo-1578941838877-141265f3a898?auto=format&fit=crop&w=800&q=60"],
      ["film_poster", "Film band: photo shown before the film plays", "image", "https://images.unsplash.com/photo-1777458480883-506383822bb2?auto=format&fit=crop&w=1400&q=60"]
    ]},
    { group: "Home: small headings and buttons", items: [
      ["btn_donate", "Donate buttons", "text", "Donate", ".hero .js-donate, .links .js-donate, footer nav .js-donate, .way .js-donate, [data-page=friends] main .js-donate, .promise .btn"],
      ["btn_shop", "Shop button at the top", "text", "Shop", ".hero .js-shop"],
      ["story_eyebrow", "My story", "text", "My story", "#story .eyebrow"],
      ["simple1", "My story, tag 1", "text", "No brand", ".simple span:nth-child(1)"],
      ["simple2", "My story, tag 2", "text", "No courses", ".simple span:nth-child(2)"],
      ["simple3", "My story, tag 3", "text", "No noise", ".simple span:nth-child(3)"],
      ["cause_eyebrow", "The cause", "text", "The cause", "#cause .eyebrow"],
      ["donate_eyebrow", "Giving", "text", "How your gift helps", "#donate .eyebrow"],
      ["donate_any_button", "Any amount button", "text", "Donate any amount", ".progress .js-donate"],
      ["vision_eyebrow", "Vision", "text", "My vision", "#vision .eyebrow"],
      ["journal_eyebrow", "Journal, small heading", "text", "From the orchard", "#journal .eyebrow, [data-page=journal] .page-hero .eyebrow"],
      ["journal_heading", "Journal heading", "text", "Journal", "#journal h2, [data-page=journal] .page-hero h1"],
      ["journal_button", "Journal button", "text", "Read the journal", "#journal > .wrap > .btn"],
      ["friends_eyebrow", "Get involved, small heading", "text", "Alone I can’t, together we can", "#friends .eyebrow"],
      ["friends_intro", "Get involved, sentence before the Friends link", "text", "Thank you to our Friends of Children Eat First. ", "#friends .intro"],
      ["way1_title", "Way 1 title", "text", "Give", ".way:nth-child(1) h3"],
      ["way1_text", "Way 1 text", "textarea", "Every gift goes to children.", ".way:nth-child(1) p"],
      ["way2_title", "Way 2 title", "text", "Join", ".way:nth-child(2) h3"],
      ["way2_text", "Way 2 text", "textarea", "Create a free account to comment, start threads and keep a wish list.", ".way:nth-child(2) p"],
      ["way2_button", "Way 2 button", "text", "Become a Friend", "#join-btn"],
      ["way3_title", "Way 3 title", "text", "Share", ".way:nth-child(3) h3"],
      ["way3_text", "Way 3 text", "textarea", "Tell one person about Children Eat First. That is how every orchard begins.", ".way:nth-child(3) p"],
      ["way4_title", "Way 4 title", "text", "Talk with us", ".way:nth-child(4) h3"],
      ["way4_text", "Way 4 text", "textarea", "Ask questions, share ideas and meet other Friends in the community.", ".way:nth-child(4) p"],
      ["way3_button", "Way 3 button", "text", "Share", "#share"],
      ["way4_button", "Way 4 button", "text", "Community", ".way:nth-child(4) .btn"],
      ["friends_link", "Get involved, Friends link", "text", "Meet the Friends", "#friends .intro a"],
      ["shop_donate_button", "Shop section, second button", "text", "Donate instead", "#shop .js-donate"],
      ["film_credit", "Film credit", "text", "Film: Nicky Pe, Pexels", ".film .credit"],
      ["receipts_eyebrow", "Gift updates, small heading", "text", "With open hands", "#updates .eyebrow"],
      ["receipts_heading", "Gift updates heading", "text", "How gifts are used", "#updates h2"]
    ]},
    { group: "Newsletter and contact", items: [
      ["news_eyebrow", "Small heading", "text", "Stay close", "#contact .eyebrow"],
      ["news_heading", "Newsletter heading", "text", "Letters from the orchard", "#contact h2"],
      ["news_intro", "Newsletter introduction", "textarea", "Receive news and stories by email. No noise.", "#contact .intro"],
      ["news_button", "Newsletter button", "text", "Join", "#newsletter button"],
      ["contact_heading", "Contact form heading", "text", "Write to Liliana", "#contact .compose h3, [data-page=friends] .cta .btn-primary"],
      ["contact_button", "Contact form button", "text", "Send message", "#contact-form button"]
    ]},
    { group: "Friends, community, journal and wish list pages", items: [
      ["friends_page_eyebrow", "Friends: small heading", "text", "With gratitude", "[data-page=friends] .page-hero .eyebrow"],
      ["friends_page_title", "Friends: heading", "text", "Friends of Children Eat First", "[data-page=friends] h1"],
      ["friends_page_intro", "Friends: introduction", "textarea", "The people and businesses who support the project.", "[data-page=friends] .lead2"],
      ["friends_join_heading", "Friends: lower heading", "text", "Become a Friend", "[data-page=friends] .tint h2"],
      ["friends_join_text", "Friends: lower text", "textarea", "“Alone I can’t change the world, but with collaboration I can.”", "[data-page=friends] .tint .intro"],
      ["community_eyebrow", "Community: small heading", "text", "Friends of Children Eat First", "[data-page=community] .page-hero .eyebrow"],
      ["community_title", "Community: heading", "text", "Community", "[data-page=community] .page-hero h1"],
      ["community_intro", "Community: introduction", "textarea", "A gentle place to ask, share ideas and meet the people helping children eat first.", "[data-page=community] .page-hero .lead2"],
      ["journal_intro", "Journal: introduction", "textarea", "Letters and stories from Children Eat First. Real care. Real dignity. Real change.", "[data-page=journal] .page-hero .lead2"],
      ["journal_give_text", "Journal: line above the Donate button in each story", "text", "If this calls you, give what feels true.", "[data-page=journal] .promise p"],
      ["wishlist_eyebrow", "Wish list: small heading", "text", "The children's wish list", "[data-page=wishlist] .page-hero .eyebrow"],
      ["wishlist_title", "Wish list: heading", "text", "Carry a wish", "[data-page=wishlist] .page-hero h1"],
      ["wishlist_intro", "Wish list: introduction", "textarea", "Every wish is something real a child needs. Save the ones that speak to you, share them with friends, and give when it feels true.", "[data-page=wishlist] .lead2"]
    ]},
    { group: "Menu and footer", items: [
      ["site_name", "Name next to the logo", "text", "Children Eat First", ".brand span, footer .script"],
      ["nav_story", "Menu: My story", "text", "My story", '.links a[href$="#story"], footer nav a[href$="#story"]'],
      ["nav_cause", "Menu: The cause", "text", "The cause", '.links a[href$="#cause"]'],
      ["nav_shop", "Menu: Shop", "text", "Shop", '.links a[href="/shop"], footer nav a[href="/shop"]'],
      ["nav_friends", "Menu: Friends", "text", "Friends", '.links a[href="/friends"], footer nav a[href="/friends"]'],
      ["nav_contact", "Menu: Contact", "text", "Contact", '.links a[href$="#contact"], footer nav a[href$="#contact"]'],
      ["nav_journal", "Footer: Journal", "text", "Journal", 'footer nav a[href="/journal"]'],
      ["nav_help", "Footer: Help with food (empty = hidden)", "text", "Help with food", 'footer nav a[href="/journal/help-with-food-cornwall"]'],
      ["nav_community", "Footer: Community", "text", "Community", 'footer nav a[href="/community"]'],
      ["nav_wishlist", "Footer: Wish list", "text", "Wish list", 'footer nav a[href="/wishlist"]'],
      ["nav_account", "Footer: My account", "text", "My account", 'footer nav a[href="/account"]'],
      ["nav_privacy", "Footer: Privacy", "text", "Privacy", 'footer nav a[href="/privacy"]']
    ]},
    { group: "Account and privacy pages", items: [
      ["account_title", "Account: heading", "text", "Your account", "[data-page=account] .page-hero h1"],
      ["account_intro", "Account: introduction", "textarea", "Sign in to comment, start conversations in the community and keep your own wish list.", "[data-page=account] h1 + .lead2"],
      ["privacy_title", "Privacy: heading", "text", "Privacy notice", "[data-page=privacy] .page-hero h1"],
      ["privacy_intro", "Privacy: introduction", "textarea", "What we collect, why, and the choices you have.", "[data-page=privacy] .lead2"]
    ]},
    { group: "Privacy notice", items: [
      ["privacy_text", "Your own privacy notice. Leave empty to keep the current one. Start a line with ## for a heading or - for a list", "textarea", ""]
    ]},
    { group: "Search engines", items: [
      ["seo_title", "Home: page title", "text", "Children Eat First | Feeding children with love"],
      ["seo_description", "Home: description", "textarea", "Children Eat First, founded by Liliana DaCruz, feeds children with love and nourishes body and heart. £5 buys milk and bread, £20 a nutritious meal, £80 a therapy session for a child who needs gentle care and healing."],
      ["seo_shop_title", "Shop: page title", "text", "Shop | Children Eat First"],
      ["seo_shop_description", "Shop: description", "textarea", "Children Eat First t-shirts at £14.44, or £16.44 for bigger sizes, and gifts: bags, bottles, mugs, blankets and scarves."],
      ["seo_friends_title", "Friends: page title", "text", "Friends | Children Eat First"],
      ["seo_friends_description", "Friends: description", "textarea", "The people and businesses who support Children Eat First, with our thanks."],
      ["seo_journal_title", "Journal: page title", "text", "Journal | Children Eat First"],
      ["seo_journal_description", "Journal: description", "textarea", "Stories and letters from Children Eat First."],
      ["seo_community_title", "Community: page title", "text", "Community | Children Eat First"],
      ["seo_community_description", "Community: description", "textarea", "Meet the Friends of Children Eat First. Ask, share and talk together."],
      ["seo_wishlist_title", "Wish list: page title", "text", "Wish list | Children Eat First"],
      ["seo_wishlist_description", "Wish list: description", "textarea", "The children’s wish list. Save a wish, share it, and give when it feels true."]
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
      const { data } = await Promise.race([sb.from("site_settings").select("key,value"), new Promise(r => setTimeout(r, 5000, {}))]);
      (data || []).forEach(r => { if (r.value !== null && r.value !== "") out[r.key] = r.value; else if (r.key in DEFAULTS && r.value === "") out[r.key] = ""; });
    } catch (e) { /* offline: defaults */ }
    settingsCache = out; return out;
  }
  /* words tied to a place on the page: [key, label, type, default, selector] */
  const BOUND = SETTINGS.flatMap(g => g.items).filter(i => i[4]);
  function setWords(el, v) {
    const t = el.children.length ? [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()) : null;
    if (t) { if (t.textContent.trim() !== v.trim()) t.textContent = v.trim() + " "; } else if (!el.children.length && el.textContent !== v) el.textContent = v;
  }
  function applyWords(s) {
    BOUND.forEach(([k, , , , sel]) => document.querySelectorAll(sel).forEach(el => { if (s[k]) setWords(el, s[k]); else el.hidden = true; }));
    const hero = document.querySelector(".page-hero"), img = safeUrl(s["page_" + document.body.dataset.page + "_image"]);
    if (hero && img) { hero.classList.add("photo"); hero.style.backgroundImage = `linear-gradient(180deg,rgba(248,239,234,.8),rgba(248,239,234,.94)),url("${img.replace(/"/g, "%22")}")`; }
  }
  /* photos load just before they scroll into view */
  const bgIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.backgroundImage = e.target.__bg; bgIO.unobserve(e.target); } }), { rootMargin: "500px" });
  const lazyBg = (el, v) => { el.__bg = v; bgIO.observe(el); };
  function donateLinks(s) {
    const donate = safeUrl(s.donate_url);
    document.querySelectorAll(".js-donate").forEach(a => { const url = safeUrl(s["donate_url_" + a.dataset.gift]) || donate; if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } });
  }
  function applySettings(s) {
    applyWords(s);
    const tee = safeUrl(s.shop_tee_image), sc = document.querySelector(".shop-card");
    if (tee && sc) { sc.style.background = `url("${tee.replace(/"/g, "%22")}") center/cover no-repeat`; }
    const fv = document.querySelector("[data-cms-video]"); if (fv && safeUrl(s.film_poster)) fv.poster = s.film_poster;
    document.querySelectorAll("[data-cms]").forEach(el => { const v = s[el.dataset.cms]; if (v) el.textContent = v; else if (v === "") el.hidden = true; });
    document.querySelectorAll(".faq details").forEach(d => { d.hidden = !s[d.querySelector("summary").dataset.cms]; });
    document.querySelectorAll("[data-cms-br]").forEach(el => { const v = s[el.dataset.cmsBr]; if (v) el.innerHTML = nl2br(v); else el.hidden = true; });
    document.querySelectorAll("[data-cms-src]").forEach(el => { const v = safeUrl(s[el.dataset.cmsSrc]); if (v) el.src = v; else el.hidden = true; });
    document.querySelectorAll("[data-cms-bg]").forEach(el => { const v = safeUrl(s[el.dataset.cmsBg]); if (v) lazyBg(el, `url("${v.replace(/"/g, "%22")}")`); else el.hidden = true; });
    document.querySelectorAll("[data-cms-href]").forEach(el => { const v = safeUrl(s[el.dataset.cmsHref]); if (v) el.href = v; else el.hidden = true; });
    document.querySelectorAll("[data-cms-hero]").forEach(el => { const v = safeUrl(s[el.dataset.cmsHero]); if (v) el.style.backgroundImage = `linear-gradient(180deg,rgba(248,239,234,.78),rgba(248,239,234,.93) 70%,var(--blush)),url("${v.replace(/"/g, "%22")}")`; });
    const raised = parseFloat(s.raised_amount) || 0, goal = parseFloat(s.goal_amount) || 0;
    const pct = goal ? Math.min(100, Math.round(raised / goal * 100)) : 0;
    document.querySelectorAll("[data-total]").forEach(el => el.hidden = !raised);
    document.querySelectorAll("[data-goalpart]").forEach(el => el.hidden = !goal);
    document.querySelectorAll("[data-countpart]").forEach(el => el.hidden = !s.donation_count);
    document.querySelectorAll("[data-datepart]").forEach(el => el.hidden = !s.figures_date);
    document.querySelectorAll("[data-raised]").forEach(el => el.textContent = "£" + raised.toLocaleString("en-GB"));
    document.querySelectorAll("[data-goal]").forEach(el => el.textContent = "£" + goal.toLocaleString("en-GB"));
    document.querySelectorAll("[data-count]").forEach(el => el.textContent = s.donation_count);
    document.querySelectorAll("[data-figdate]").forEach(el => el.textContent = s.figures_date);
    document.querySelectorAll("[data-bar]").forEach(el => el.style.width = Math.max(pct, 3) + "%");
    document.querySelectorAll("[data-pct]").forEach(el => el.textContent = pct + "%");
    // links
    donateLinks(s);
    const shop = safeUrl(s.shop_url);
    document.querySelectorAll(".js-shop").forEach(a => { if (shop) { a.href = shop; a.target = "_blank"; a.rel = "noopener"; } });
    document.querySelectorAll(".soon").forEach(a => { if (shop) { a.classList.remove("soon"); a.removeAttribute("aria-disabled"); a.textContent = "Visit the shop"; } });
    const fb = safeUrl(s.facebook_url);
    document.querySelectorAll("[data-fb]").forEach(a => { a.hidden = !fb; if (fb) a.href = fb; });
    // film
    const v = document.querySelector("[data-cms-video]");
    if (v && safeUrl(s.film_video) && v.querySelector("source")?.src !== s.film_video) { v.querySelector("source").src = s.film_video; v.load(); }
    if (v && !v.__io) {
      const tg = document.querySelector(".film-toggle"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
      let want = !still;
      const show = () => { if (tg) { tg.hidden = false; tg.textContent = v.paused ? "\u25B6" : "\u275A\u275A"; tg.setAttribute("aria-label", v.paused ? "Play film" : "Pause film"); } };
      v.onplay = v.onpause = show; show();
      if (tg) tg.onclick = () => { want = v.paused; want ? v.play().catch(() => {}) : v.pause(); };
      v.__io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && want ? v.play().catch(() => {}) : v.pause()), { rootMargin: "200px" }); v.__io.observe(v);
    }
    // announcement
    const bar = document.getElementById("announce");
    if (bar) {
      if (s.announcement_text) {
        bar.hidden = false;
        const link = safeUrl(s.announcement_link);
        bar.innerHTML = link ? `<a href="${esc(link)}">${esc(s.announcement_text)} &rarr;</a>` : esc(s.announcement_text);
      } else bar.hidden = true;
    }
    const pg = document.body.dataset.page, seo = pg === "home" ? "seo_" : "seo_" + pg + "_";
    const ready = document.querySelector("[data-ssr]"); /* a story keeps its own title */
    if (s[seo + "title"] && !ready) document.title = s[seo + "title"];
    const m = document.querySelector('meta[name="description"]'); if (m && s[seo + "description"] && !ready) m.content = s[seo + "description"];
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
    const { data: auth } = await sb.auth.getSession();
    current.user = auth?.session?.user || null;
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
        <a href="/account">My account</a><a href="/wishlist#mine">My wish list</a>
        ${isAdmin() ? '<a href="/admin">Admin dashboard</a>' : ""}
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
        <img src="/icon.png" alt="" class="modal-logo">
        <h3 id="auth-title"></h3><p class="modal-sub"></p>
        <form class="stack" novalidate>
          <label data-f="name">Your name<input name="name" autocomplete="name" maxlength="80"></label>
          <label data-f="email">Email<input name="email" type="email" autocomplete="email" required></label>
          <label data-f="password">Password<input name="password" type="password" autocomplete="current-password" minlength="6" required></label>
          <button class="btn btn-primary" type="submit"></button>
          <p class="form-msg" aria-live="polite"></p>
        </form>
        <p class="modal-links"></p><p class="meta center">See our <a href="/privacy">privacy notice</a>.</p></div>`;
      document.body.appendChild(m);
      document.addEventListener("keydown", e => {
        if (!m.classList.contains("open")) return;
        if (e.key === "Escape") m.classList.remove("open");
        if (e.key !== "Tab") return;
        const f = [...m.querySelectorAll("a,button,input")].filter(x => x.offsetParent), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
      new MutationObserver(() => { const open = m.classList.contains("open"); if (!open && m.__was) m.__from?.focus?.(); m.__was = open; }).observe(m, { attributeFilter: ["class"] });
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
    m.__from = document.activeElement; m.classList.add("open");
    setTimeout(() => m.querySelector(m.dataset.mode === "signup" ? "input[name=name]" : "input[name=email]").focus(), 50);
  }
  function requireUser(after) { if (current.user) { after(); return true; } openAuth("signup", after); return false; }

  sb.auth.onAuthStateChange((event) => {
    if (event !== "PASSWORD_RECOVERY") return;
    try { sessionStorage.setItem("cef_recovery", "1"); } catch (e) {}
    if (!location.pathname.includes("account")) location.href = "/account#reset";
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
        <a class="brand" href="/" aria-label="Children Eat First home"><img src="/icon.png" alt="" data-cms-src="logo_image"><span>Children Eat First</span></a>
        <button class="menu" aria-label="Menu" aria-expanded="false" type="button">&#9776;</button>
        <ul class="links">
          ${link("/#story", "My story", "story")}
          ${link("/#cause", "The cause", "cause")}
          ${link("/shop", "Shop", "shop")}
          ${link("/friends", "Friends", "friends")}
          ${link("/#contact", "Contact", "contact")}
          <li><a class="btn btn-primary btn-sm js-donate" href="/#donate">Donate</a></li>
          <li id="account-slot"></li>
        </ul></div></header>`;
      const menu = h.querySelector(".menu"), links = h.querySelector(".links");
      const setMenu = open => { links.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "\u2715" : "\u2630"; };
      document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menu.focus(); } });
      menu.onclick = () => setMenu(!links.classList.contains("open"));
      links.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
    }
    const f = document.getElementById("site-footer");
    if (f) {
      f.innerHTML = `<footer><div class="wrap">
        <div class="script">Children Eat First</div>
        <p class="serif" style="font-style:italic;font-size:1.15rem" data-cms="footer_tagline">Feeding children with love · Nourishing body and heart</p>
        <nav><a href="/#story">My story</a><a href="/shop">Shop</a><a href="/friends">Friends</a><a href="/#contact">Contact</a><a href="/journal">Journal</a><a href="/journal/help-with-food-cornwall">Help with food</a><a href="/community">Community</a><a href="/wishlist">Wish list</a><a class="js-donate" href="/#donate">Donate</a><a href="/account">My account</a><a href="/privacy">Privacy</a></nav>
        <nav id="socials" class="socials"></nav>
        <a class="made" data-cms-href="footer_credit_link" href="https://www.aiwalay.com/" target="_blank" rel="noopener"><span data-cms="footer_credit">Website care by AI Walay</span></a>
        <small>&copy; ${new Date().getFullYear()} Children Eat First &middot; childreneatfirst.co.uk</small>
        <small class="credits">Photos on <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a> and <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a> &middot; Film on <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a> by Nicky Pe &middot; Payments and donations by Stripe</small>
      </div></footer>`;
    }
  }

  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
    document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
  }

  /* skip link, and a donate button that stays in reach on phones */
  function helpers() {
    const main = document.querySelector("main"); if (!main) return;
    main.id = main.id || "main"; main.tabIndex = -1;
    document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#${main.id}">Skip to content</a>`);
    if (document.body.dataset.page !== "home") return;
    document.body.insertAdjacentHTML("beforeend", `<div class="stick"><a class="btn btn-primary js-donate" href="#donate">Donate <span class="heart">&#9829;</span></a></div>`);
    const bar = document.querySelector(".stick"), seen = new Set();
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle("on", !seen.size); });
    document.querySelectorAll(".hero, .film, #donate, #contact, #site-footer").forEach(el => io.observe(el));
  }

  async function boot() {
    renderChrome(); helpers(); donateLinks(DEFAULTS); reveal();
    const s = await loadSettings();
    applySettings(s);
    const view = document.getElementById("view");
    if (view) new MutationObserver(() => applyWords(settingsCache || s)).observe(view, { childList: true });
    reveal();
    await refreshUser();
    document.dispatchEvent(new CustomEvent("cef:ready", { detail: { settings: s } }));
  }

  window.CEF = { sb, GIFTS, SETTINGS, DEFAULTS, esc, nl2br, md, fmtDate, ago, qs, toast, openAuth, requireUser, isAdmin, current: () => current,
    refreshUser, loadSettings, applySettings, reveal, initials, safeUrl, resetSettingsCache: () => { settingsCache = null; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
