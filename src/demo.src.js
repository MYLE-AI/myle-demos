/* MYLE universal demo page. Loaded by the GHL loader snippet.
   URL: <page>?shop=<slug>  ->  shops/<slug>.json + types/<type>.json  ->  rendered into #myle-demo-root */
(function () {
  var CSS = __CSS__;
  var TYPES = __TYPES__;
  for (var tk in TYPES) { var im = TYPES[tk].images || {}; if (im.poster) new Image().src = im.poster; if (im.hero) new Image().src = im.hero; }
  var BASE = window.MYLE_DEMO_BASE || (document.currentScript && document.currentScript.src.replace(/[^\/]*$/, "")) || "";
  var V = "?v=" + Math.floor(Date.now() / 60000);
  var root = document.getElementById("myle-demo-root");
  if (!root) { root = document.createElement("div"); root.id = "myle-demo-root"; document.body.appendChild(root); }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function getJSON(u) { return fetch(BASE + u + V, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function slugFromUrl() {
    var q = new URLSearchParams(location.search);
    var s = q.get("shop") || q.get("s") || q.get("b") || "";
    return s.toLowerCase().replace(/[^a-z0-9-]/g, "");
  }

  var SVG = {
    phone4: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-primary"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    menu: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-6 h-6"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>',
    arrows: '<svg class="w-5 h-5 text-background" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline><polyline points="9 6 15 12 9 18"></polyline></svg>',
    chev: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-primary"><path d="m6 9 6 6 6-6"></path></svg>',
    mail5: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-primary shrink-0"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-primary"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>',
    pin4: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 text-primary shrink-0"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>'
  };
  SVG.phone5 = SVG.phone4.replace("w-4 h-4", "w-5 h-5");
  SVG.mail4 = SVG.mail5.replace("w-5 h-5", "w-4 h-4");
  var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="ms-star" viewBox="0 0 24 24"><path fill="#ffbc00" stroke="#ffbc00" stroke-width="2" stroke-linejoin="round" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path></symbol><symbol id="ms-g" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3h3.86c2.26-2.09 3.68-5.17 3.68-9.1z"></path><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.37 24 12 24z"></path><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.13-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"></path><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"></path></symbol></svg>';
  function stars(n, sz) { var o = ""; for (var i = 0; i < n; i++) o += '<svg class="' + sz + '"><use href="#ms-star"/></svg>'; return o; }
  var GOOG = '<svg class="w-5 h-5 shrink-0" aria-label="Google review"><use href="#ms-g"/></svg>';
  var BTN = "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-colors h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-md";

  function render(s, t) {
    var IMG = t.images || {};
    function img(k) { return /^https?:/.test(k) ? k : (IMG[k] || ""); }
    var name = esc(s.name), tel = esc(s.tel), phone = esc(s.phone), cta = esc(s.cta || t.cta || "Book a Free Estimate");
    var logo = '<span class="logo-mark">' + esc(s.initials) + '</span><span class="logo-name">' + name + '<small>' + esc(s.logo_sub || t.logo_sub) + '</small></span>';
    var nav = [["Home", "#urh-hero"], ["Services", "#services"], ["Before &amp; After", "#before-after"], ["Reviews", "#reviews"], ["Contact", "#request-free-quote"]];
    var ba = s.ba || t.ba || [];
    if (!ba.length) nav.splice(2, 1);
    var navD = nav.map(function (n) { return '<a class="hover:text-primary transition-colors" href="' + n[1] + '">' + n[0] + '</a>'; }).join("");
    var navM = nav.map(function (n) { return '<a href="' + n[1] + '">' + n[0] + '</a>'; }).join("");
    var stats = (s.stats || []).map(function (x) { return '<div><div class="text-2xl md:text-3xl font-bold">' + esc(x[0]) + '</div><div class="text-xs md:text-sm uppercase tracking-wider opacity-90">' + esc(x[1]) + '</div></div>'; }).join("");
    var services = (s.services || []).map(function (x) {
      return '<div class="bg-background border border-border overflow-hidden group flex flex-col h-full rounded-md hover:border-primary/50 transition-colors"><div class="relative h-48 overflow-hidden bg-secondary flex items-center justify-center"><img src="' + esc(img(x[2])) + '" alt="' + esc(x[0]) + '" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" loading="lazy"><div class="absolute inset-0 bg-gradient-to-t"></div><div class="absolute bottom-3 left-3 right-3 bg-background/90 text-foreground px-4 py-2 font-bold text-sm rounded">' + esc(x[0]) + '</div></div><div class="p-6 flex-grow"><p class="text-muted-foreground leading-relaxed text-sm">' + esc(x[1]) + '</p></div></div>';
    }).join("");
    var steps = (s.steps || t.steps || []).map(function (x, n) {
      return '<div class="bg-card border border-border p-8 rounded-md relative overflow-hidden group hover:border-primary/40 transition-colors"><h4 class="text-lg font-bold uppercase tracking-wider mb-4 text-foreground">' + esc(x[0]) + '</h4><p class="text-muted-foreground text-sm leading-relaxed relative z-10">' + esc(x[1]) + '</p><div class="absolute bottom-2 right-4 text-7xl font-bold text-primary/5 z-0 group-hover:text-primary/10 transition-colors">' + (n < 9 ? "0" : "") + (n + 1) + '</div></div>';
    }).join("");
    function slider(cap, b, a) {
      return '<div class="ba-wrap relative w-full aspect-[4/3] overflow-hidden rounded-md border border-border select-none cursor-ew-resize bg-card"><img src="' + esc(img(a)) + '" alt="After: ' + esc(cap) + '" class="absolute inset-0 w-full h-full pointer-events-none object-cover" loading="lazy"><div class="ba-clip absolute inset-0 overflow-hidden pointer-events-none" style="width:50%"><img src="' + esc(img(b)) + '" alt="" class="absolute inset-0 h-full max-w-none object-cover" loading="lazy"></div><div role="slider" tabindex="0" aria-label="Before and after image comparison slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" class="ba-hit absolute inset-0 z-20"></div><span class="absolute top-3 left-3 bg-black/70 text-white text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded pointer-events-none z-10">Before</span><span class="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded pointer-events-none z-10">After</span><div class="ba-line absolute top-0 w-1 bg-white shadow-lg pointer-events-none z-10" style="bottom:0;left:50%;transform:translateX(-50%)"><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">' + SVG.arrows + '</div></div><p class="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded pointer-events-none z-10 whitespace-nowrap">' + esc(cap) + '</p></div>';
    }
    var baHtml = "";
    for (var i = 0; i < ba.length; i += 2) baHtml += '<div class="grid grid-cols-1 md:grid-cols-2 gap-8">' + slider.apply(null, ba[i]) + (ba[i + 1] ? slider.apply(null, ba[i + 1]) : "") + '</div>';
    var revs = (s.review_list || []).map(function (r, n) {
      var hid = n >= 6 ? " more-rev is-hidden" : "";
      var date = r[3] ? '<span class="text-xs text-muted-foreground font-medium">' + esc(r[3]) + '</span>' : "";
      return '<div class="bg-card border border-border rounded-lg p-6 flex flex-col justify-between hover:border-primary/50 hover:shadow-md transition-all shadow-sm' + hid + '"><div><div class="flex items-center justify-between gap-2 mb-3"><div class="flex items-center gap-1">' + stars(parseInt(r[1], 10) || 5, "w-4 h-4") + '</div>' + date + '</div><p class="text-foreground text-sm leading-relaxed mb-4">' + esc(r[2]) + '</p></div><div class="pt-4 border-t border-border/60 flex items-center justify-between mt-auto"><span class="font-semibold text-foreground text-sm tracking-wide">' + esc(r[0]) + '</span><div class="flex items-center gap-1.5" title="Google review">' + GOOG + '</div></div></div>';
    });
    var more = revs.length > 6 ? '<div class="text-center pt-10 mt-2"><button type="button" id="myle-more" class="inline-flex items-center justify-center gap-2 px-7 py-3 border border-border hover:border-primary/60 bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-sm rounded-md transition-all shadow-sm">Load More Reviews' + SVG.chev + '</button></div>' : "";
    var areas = (s.areas || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
    var hours = (s.hours || []).map(function (h) { return '<li class="flex justify-between gap-4"><span>' + esc(h[0]) + '</span><span class="text-primary font-semibold">' + esc(h[1]) + '</span></li>'; }).join("");
    var email = s.email ? esc(s.email) : "";
    var mailCard = email ? '<a href="mailto:' + email + '" class="flex items-center gap-3 text-lg text-foreground font-medium hover:text-primary transition-colors break-all">' + SVG.mail5 + email + '</a>' : "";
    var mailFoot = email ? '<li><a href="mailto:' + email + '" class="flex items-center gap-2 hover:text-primary transition-colors break-all">' + SVG.mail4 + ' ' + email + '</a></li>' : "";
    var about = (s.about || []).map(function (p, i) { return '<p class="text-lg text-muted-foreground mb-' + (i === 0 ? 6 : 8) + ' leading-relaxed">' + esc(p) + '</p>'; }).join("");
    var hero = s.video || t.video
      ? '<video class="urh-image" poster="' + esc(img(s.poster || "poster")) + '" autoplay muted loop playsinline preload="auto" disablepictureinpicture aria-label="' + esc(s.video_alt || t.video_alt || "") + '"><source src="' + esc(s.video || t.video) + '" type="video/mp4"></video>'
      : '<img class="urh-image" src="' + esc(img(s.hero_image || "hero")) + '" alt="' + esc(s.hero_alt || t.hero_alt || "") + '">';
    var hdr = (s.rating ? '★ ' + esc(s.rating) + ' on Google' + (s.reviews ? ' · ' + esc(s.reviews) + ' Reviews' : '') : "");
    var g = s.rating ? '<div class="flex items-center justify-center gap-2 mt-4"><span class="text-xl sm:text-2xl font-bold text-foreground">' + esc(s.rating) + '</span><div class="flex items-center gap-1 text-[#ffbc00]">' + stars(5, "w-5 h-5") + '</div><span class="text-muted-foreground text-sm font-medium">(' + esc(s.reviews) + ' Google reviews)</span></div>' : "";
    var year = new Date().getFullYear();
    var aboutBtn2 = '<a href="#request-free-quote" class="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-colors border bg-background border-border text-foreground hover:bg-secondary px-8 py-6 rounded-md">Request a Quote</a>';

    return SPRITE + '<div class="demo-bar">Demo website built by MYLE for ' + name + ' · <a href="https://myleai.org" target="_blank" rel="noopener">myleai.org</a></div>' +
      '<div class="flex flex-col bg-background text-foreground">' +
      '<header id="myle-hdr" class="w-full bg-background text-foreground border-b border-border sticky top-0 z-50"><div class="container mx-auto px-4 h-20 lg:h-24 flex items-center justify-between"><a class="flex items-center gap-2 z-50 shrink-0" href="#urh-hero" aria-label="' + name + ' home">' + logo + '</a><div class="hidden lg:flex items-center gap-8"><nav class="flex items-center gap-6 text-sm font-medium text-muted-foreground">' + navD + '</nav><div class="flex items-center gap-4"><a href="tel:' + tel + '" class="flex items-center gap-2 text-foreground bg-secondary hover:bg-secondary/70 px-4 py-2 rounded-md transition-colors text-sm font-medium">' + SVG.phone4 + phone + '</a><a href="#request-free-quote" class="' + BTN + ' px-4 py-2">' + cta + '</a></div></div><button id="myle-menu" class="lg:hidden text-foreground p-2 z-50 rounded focus:outline-none" aria-label="Toggle menu" aria-expanded="false">' + SVG.menu + '</button></div><nav class="mnav">' + navM + '<a class="btn-call" href="tel:' + tel + '">Call ' + phone + '</a></nav></header>' +
      '<main class="flex-1"><div class="flex flex-col">' +
      '<section id="urh-hero" class="urh"><div class="urh-media">' + hero + '</div><div class="urh-fade"></div><div class="urh-content">' + (hdr ? '<span class="urh-badge">' + hdr + '</span>' : '') + '<h1 class="urh-title">' + esc(s.h1) + '</h1><p class="urh-tagline">' + esc(s.tagline) + '</p><p class="urh-text">' + esc(s.blurb) + '</p><div class="urh-buttons"><a class="urh-btn urh-btn-primary" href="#request-free-quote">' + cta + '</a><a class="urh-btn urh-btn-secondary" href="tel:' + tel + '">' + phone + '</a></div></div></section>' +
      (stats ? '<section class="bg-primary text-primary-foreground py-6"><div class="container mx-auto px-4"><div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">' + stats + '</div></div></section>' : '') +
      '<section id="services" class="py-16 md:py-20 bg-card"><div class="container mx-auto px-4"><div class="mb-12 max-w-2xl"><h2 class="text-3xl md:text-5xl font-bold text-foreground mb-4">' + esc(s.services_title || t.services_title) + '</h2><p class="text-lg text-muted-foreground">' + esc(s.services_intro) + '</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">' + services + '</div></div></section>' +
      '<section class="py-16 md:py-24 bg-background"><div class="container mx-auto px-4"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"><div><h2 class="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">' + esc(s.tagline) + '</h2>' + about + '<div class="flex flex-wrap gap-4"><a href="tel:' + tel + '" class="' + BTN + ' px-8 py-6" style="height:auto">Call ' + phone + '</a>' + aboutBtn2 + '</div></div><div class="flex justify-center lg:justify-end"><div class="w-full max-w-md rounded-md border border-border overflow-hidden bg-secondary"><img src="' + esc(img(s.team || "team")) + '" alt="' + esc(s.team_alt || t.team_alt || "") + '" class="w-full h-auto object-contain object-center block" loading="lazy"></div></div></div></div></section>' +
      (steps ? '<section class="py-16 md:py-24 bg-background border-t border-border"><div class="container mx-auto px-4"><div class="mb-16 md:w-2/3"><h2 class="text-4xl md:text-5xl font-bold text-foreground mb-6">How We Work</h2><p class="text-xl text-muted-foreground">' + esc(s.how_intro || t.how_intro) + '</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">' + steps + '</div></div></section>' : '') +
      (baHtml ? '<section id="before-after" class="py-16 md:py-24 bg-card border-t border-border"><div class="container mx-auto px-4"><div class="text-center mb-16 max-w-2xl mx-auto"><h2 class="text-4xl md:text-5xl font-bold text-foreground mb-4">See the Difference</h2><p class="text-lg text-muted-foreground">Drag the slider to compare before and after. Sample project photos.</p></div><div class="flex flex-col gap-8 max-w-5xl mx-auto">' + baHtml + '</div><div class="text-center mt-12"><a href="#request-free-quote" class="' + BTN + ' px-8 py-6" style="height:auto">Request a Quote</a></div></div></section>' : '') +
      '<section id="reviews" class="py-16 md:py-24 bg-background border-t border-border"><div class="container mx-auto px-4"><div class="text-center mb-12 max-w-2xl mx-auto"><h2 class="text-4xl md:text-5xl font-bold text-foreground mb-4">What Customers Say</h2><p class="text-lg text-muted-foreground">Real reviews from ' + name + ' customers on Google.</p></div><div class="w-full max-w-6xl mx-auto"><div class="text-center mb-10 max-w-2xl mx-auto"><h3 class="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3">Google Reviews</h3><p class="text-muted-foreground text-base sm:text-lg leading-relaxed">' + esc(s.reviews_intro) + '</p>' + g + '</div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">' + revs.join("") + '</div>' + more + '</div></div></section>' +
      '<section id="request-free-quote" class="py-16 md:py-24 bg-card border-t border-border"><div class="container mx-auto px-4"><div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"><div><h2 class="text-3xl font-bold mb-8 text-foreground">Request a Free Estimate</h2><div class="flex flex-col gap-4 mb-10"><a href="tel:' + tel + '" class="flex items-center gap-3 text-lg text-foreground hover:text-primary font-medium transition-colors">' + SVG.phone5 + phone + '</a><a href="tel:' + tel + '" class="' + BTN + ' px-8 py-6 w-fit" style="height:auto">Request a Quote</a></div><div class="bg-background p-8 rounded-md border border-border flex flex-col justify-center h-full"><h3 class="text-2xl font-bold text-foreground mb-4">Ready to Talk With Us?</h3><p class="text-muted-foreground mb-6 leading-relaxed">' + esc(s.contact_text || t.contact_text) + '</p><div class="space-y-4"><a href="tel:' + tel + '" class="flex items-center gap-3 text-lg text-foreground font-medium hover:text-primary transition-colors">' + SVG.phone5 + phone + '</a>' + mailCard + '</div><div class="mt-8 flex flex-wrap gap-3">' + (s.badge ? '<span class="inline-flex items-center gap-2 text-sm bg-secondary text-muted-foreground px-3 py-2 rounded">' + SVG.shield + ' ' + esc(s.badge) + '</span>' : '') + '</div></div></div><div><h2 class="text-3xl font-bold mb-8 uppercase text-foreground">Proudly Serving<br>These Areas</h2><ul class="grid grid-cols-2 gap-y-3 gap-x-6 list-disc list-inside text-muted-foreground font-medium">' + areas + '</ul><p class="text-sm text-muted-foreground/70 mt-6">' + esc(s.areas_note || t.areas_note) + '</p></div></div></div></section>' +
      '</div></main>' +
      '<footer class="bg-background text-muted-foreground pt-16 pb-8 border-t border-border"><div class="container mx-auto px-4"><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 text-center md:text-left"><div class="flex flex-col items-center md:items-start"><a class="flex items-center gap-2 mb-6" href="#urh-hero">' + logo + '</a><p class="text-sm text-muted-foreground/80 mb-6 max-w-xs">' + esc(s.footer_text) + '</p><a href="#request-free-quote" class="' + BTN + ' px-4 py-2">' + cta + '</a></div><div class="flex flex-col items-center md:items-start"><h4 class="text-foreground font-bold text-sm tracking-wider uppercase mb-6">Contact</h4><ul class="space-y-3 text-sm flex flex-col items-center md:items-start"><li><a href="tel:' + tel + '" class="flex items-center gap-2 hover:text-primary transition-colors">' + SVG.phone4 + ' ' + phone + '</a></li>' + mailFoot + (s.address ? '<li class="flex items-center gap-2">' + SVG.pin4 + '<span>' + esc(s.address) + '</span></li>' : '') + '</ul></div><div class="flex flex-col items-center md:items-start"><h4 class="text-foreground font-bold text-sm tracking-wider uppercase mb-6">Services</h4><ul class="space-y-3 text-sm flex flex-col items-center md:items-start">' + (s.services || []).slice(0, 8).map(function (x) { return "<li>" + esc(x[0]) + "</li>"; }).join("") + '</ul></div><div class="flex flex-col items-center md:items-start"><h4 class="text-foreground font-bold text-sm tracking-wider uppercase mb-6">Service Areas</h4><ul class="space-y-3 text-sm flex flex-col items-center md:items-start">' + (s.areas || []).slice(0, 5).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + '</ul>' + (hours ? '<h4 class="text-foreground font-bold text-sm tracking-wider uppercase mt-8 mb-4">Hours</h4><ul class="space-y-2 text-sm w-full max-w-[200px] md:max-w-none">' + hours + '</ul>' : '') + '</div></div><div class="pt-8 mt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-center md:text-left"><p>© ' + name + ' ' + year + '. All rights reserved.</p><p>Demo website designed by <a href="https://myleai.org" target="_blank" rel="noopener" class="text-primary">MYLE AI</a></p></div></div></footer>' +
      '</div>';
  }

  function wire(d) {
    var n = d.parentElement;
    while (n && n !== document.body) { ["padding", "margin", "border"].forEach(function (p) { n.style.setProperty(p, "0", "important"); }); n.style.setProperty("max-width", "none", "important"); n.style.setProperty("width", "100%", "important"); n.style.setProperty("overflow", "visible", "important"); n = n.parentElement; }
    document.body.style.margin = "0"; document.documentElement.style.scrollBehavior = "smooth";
    var h = document.getElementById("myle-hdr"), mb = document.getElementById("myle-menu");
    mb.addEventListener("click", function () { var o = h.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    h.querySelectorAll(".mnav a").forEach(function (a) { a.addEventListener("click", function () { h.classList.remove("open"); }); });
    d.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener("click", function (ev) { var t = d.querySelector(a.getAttribute("href")); if (!t) return; ev.preventDefault(); var y = t.getBoundingClientRect().top + window.pageYOffset - (window.innerWidth < 1024 ? 80 : 96); window.scrollTo({ top: y, behavior: "smooth" }); }); });
    var v = d.querySelector("video.urh-image"); if (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    var mo = document.getElementById("myle-more"); if (mo) mo.addEventListener("click", function () { d.querySelectorAll(".more-rev").forEach(function (c) { c.classList.remove("is-hidden"); }); mo.parentNode.style.display = "none"; });
    d.querySelectorAll(".ba-wrap").forEach(function (w) {
      var clip = w.querySelector(".ba-clip"), im = clip.querySelector("img"), ln = w.querySelector(".ba-line"), hit = w.querySelector(".ba-hit"), dr = false;
      function size() { im.style.width = w.clientWidth + "px"; } size(); window.addEventListener("resize", size);
      function set(p) { p = Math.max(0, Math.min(100, p)); clip.style.width = p + "%"; ln.style.left = p + "%"; hit.setAttribute("aria-valuenow", Math.round(p)); }
      function at(x) { var r = w.getBoundingClientRect(); set((x - r.left) / r.width * 100); }
      hit.addEventListener("pointerdown", function (ev) { dr = true; hit.setPointerCapture(ev.pointerId); at(ev.clientX); });
      hit.addEventListener("pointermove", function (ev) { if (dr) at(ev.clientX); });
      hit.addEventListener("pointerup", function () { dr = false; }); hit.addEventListener("pointercancel", function () { dr = false; });
      hit.addEventListener("keydown", function (ev) { var c = parseFloat(hit.getAttribute("aria-valuenow")); if (ev.key === "ArrowLeft") { set(c - 5); ev.preventDefault(); } if (ev.key === "ArrowRight") { set(c + 5); ev.preventDefault(); } });
    });
  }

  function show(html, theme) {
    var d = document.createElement("div"); d.id = "myle-demo";
    var vars = ""; for (var k in (theme || {})) vars += "--" + k + ":" + theme[k] + ";";
    d.innerHTML = "<style>" + CSS + (vars ? "#myle-demo{" + vars + "}" : "") + "</style>" + html;
    root.innerHTML = ""; root.appendChild(d); return d;
  }
  function msg(text) {
    show('<div style="min-height:70vh;display:flex;align-items:center;justify-content:center;padding:40px;text-align:center"><div><h1 class="text-3xl font-bold mb-4">' + esc(text) + '</h1><p class="text-muted-foreground">Demo website by <a class="text-primary" href="https://myleai.org">MYLE</a></p></div></div>');
  }

  var slug = slugFromUrl();
  if (!slug) { msg("Demo website"); return; }
  root.innerHTML = '<div style="min-height:100vh;background:#1c1a2b"></div>';
  (window.MYLE_SHOP || getJSON("shops/" + slug + ".json")).then(function (s) {
    var tn = s.type || "rv-repair";
    return (TYPES[tn] ? Promise.resolve(TYPES[tn]) : getJSON("types/" + tn + ".json")).then(function (t) {
      document.title = s.name;
      var d = show(render(s, t), Object.assign({}, t.theme, s.theme));
      wire(d);
    });
  }).catch(function () { msg("This demo isn't available."); });
})();
