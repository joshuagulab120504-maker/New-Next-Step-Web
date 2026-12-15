/* =====================================================================
   SITE SETTINGS: contact details used across every page.
   ===================================================================== */
window.SITE = {
  email: "nextstepgy@gmail.com",
  whatsapp: "https://whatsapp.com/channel/0029VbB2XqT7oQhUHQwGHe11",
  instagram: "https://www.instagram.com/nextstep.gy",
  tiktok: "https://www.tiktok.com/@nextstep.gy",
  /* Every mentor's "Contact" button goes here. Leave it "" to go back to
     emailing (each mentor's own email, or the team email if they have none). */
  mentorContact: "https://wa.me/message/C2S5KQM6RXLVD1",
  /* Pre-form before the WhatsApp chat. Paste your Tally or Google Form link
     here and every "Contact" button opens the form first, with the mentor's
     name filled in wherever you write {mentor} in the link. The form's
     thank-you screen should then link to the WhatsApp chat (mentorContact
     above). Leave it "" to skip the form and go straight to WhatsApp.
     Example (Tally):  "https://tally.so/r/YOUR-FORM-ID?mentor={mentor}" */
  mentorForm: "https://tally.so/r/kbYDqd?mentor={mentor}",
  /* Number shown in the "Community" counter on the home page */
  community: 918
};

/* ----- You shouldn't need to edit below this line ----- */
(function () {
  var S = window.SITE;
  var PAGES = [
    ["index.html", "Home"],
    ["mentors.html", "Mentors"],
    ["resources.html", "Resources"],
    ["navi.html", "Navi"],
    ["events.html", "Q&A Events"],
    ["about.html", "About"],
    ["faq.html", "FAQ"]
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here === "") here = "index.html";
  if (here.indexOf(".") < 0) here += ".html"; /* hosts that hide .html, e.g. /about */

  var mark = '<img class="brand-mark" src="assets/logo-mark.png" alt="" width="40" height="40">';

  var header =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">' + mark + '<span class="brand-name">Next Step <span>Guyana</span></span></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      '<nav class="nav" id="nav" aria-label="Main">' +
        PAGES.map(function (p) {
          return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + ">" + p[1] + "</a>";
        }).join("") +
      "</nav></div></header>";

  var year = new Date().getFullYear();
  var footer =
    '<footer class="site-footer"><div class="wrap">' +
      '<div class="fcol1"><a class="brand" href="index.html">' + mark + '<span class="brand-name">Next Step <span>Guyana</span></span></a>' +
      '<p class="tag">Powered by students, for students. Free mentorship, Q&amp;A events and resources for students across Guyana.</p></div>' +
      "<div class=\"fexplore\"><h4>Explore</h4><ul>" + PAGES.slice(1).map(function (p) { return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
        '<li><a href="mailto:' + S.email + '">' + S.email + "</a></li>" +
        '<li><a href="' + S.whatsapp + '" target="_blank" rel="noopener">WhatsApp channel</a></li>' +
        '<li><a href="' + S.instagram + '" target="_blank" rel="noopener">Instagram</a></li>' +
        '<li><a href="' + S.tiktok + '" target="_blank" rel="noopener">TikTok</a></li>' +
      "</ul></div></div>" +
      '<div class="foot-base"><div class="wrap"><span>© ' + year + " Next Step Guyana</span><span>An independent, student-led initiative</span></div></div>" +
    "</footer>";

  var h = document.getElementById("site-header");
  var f = document.getElementById("site-footer");
  if (h) h.outerHTML = header;
  if (f) f.outerHTML = footer;

  var hdr = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    if (!btn || !nav) return;
    nav.classList.toggle("open", open);
    hdr.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (btn && nav) {
    btn.addEventListener("click", function (e) { e.stopPropagation(); setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !hdr.contains(e.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });
  }

  /* Home: header turns solid once you scroll past the top of the artwork */
  if (document.body.classList.contains("home") && hdr) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { hdr.classList.toggle("solid", window.scrollY > 80); ticking = false; });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    hdr.classList.toggle("solid", window.scrollY > 80);
  }
})();

/* ===== Shared helpers used by the pages ===== */
window.NS = {
  esc: function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  },
  initials: function (name) {
    return name.replace(/,.*$/, "").split(/\s+/).filter(Boolean).map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
  },
  /* Photo with initials fallback if the file is missing */
  photo: function (m, alt) {
    var ini = '<div class="initials" aria-hidden="true">' + NS.initials(m.name) + "</div>";
    if (!m.photo) return ini;
    return ini + '<img src="' + NS.esc(m.photo) + '" alt="' + NS.esc(alt || "") + '" loading="lazy" onerror="this.remove()">';
  },
  /* Short labels for the "Helps with" tags on mentor cards */
  /* How each topic shows on mentor cards and profiles */
  topicLabel: {
    "CSEC & CAPE": "#CSEC #CAPE",
    "Study Abroad & Scholarships": "#StudyAbroad",
    "Business & Economics": "#Business",
    "Engineering & Tech": "#Engineering",
    "Medicine & Science": "#Medicine",
    "Law & Humanities": "#Law",
    "Careers & Skills": "#Careers",
    "Youth Programs": "#YouthPrograms"
  },
  card: function (m, i) {
    var tags = (m.topics || []).slice(0, 3).map(function (t) {
      return '<span class="mtag">' + NS.esc(NS.topicLabel[t] || t) + "</span>";
    }).join("");
    return '<button class="mcard" type="button" data-i="' + i + '" aria-haspopup="dialog">' +
      '<div class="mphoto">' + NS.photo(m, "") + "</div>" +
      '<div class="mbody"><span class="mname">' + NS.esc(m.name) + "</span>" +
      (tags ? '<span class="mtags">' + tags + "</span>" : "") +
      '<span class="mnow"><b>Currently:</b> ' + NS.esc(m.school) + "</span>" +
      '<span class="mview">View profile</span></div></button>';
  },
  /* Profile dialog: call once per page, then NS.openProfile(mentor) */
  setupDialog: function () {
    if (document.getElementById("profile")) return;
    var d = document.createElement("dialog");
    d.className = "profile";
    d.id = "profile";
    d.setAttribute("aria-labelledby", "p-name");
    document.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
  },
  openProfile: function (m) {
    NS.setupDialog();
    var S = window.SITE, d = document.getElementById("profile");
    var first = m.name.split(" ")[0];
    var mail = m.email
      ? "mailto:" + m.email + "?subject=" + encodeURIComponent("Question from a Next Step Guyana student")
      : "mailto:" + S.email + "?subject=" + encodeURIComponent("Please connect me with " + m.name) +
        "&body=" + encodeURIComponent("Hi Next Step Guyana,\n\nI'd like to connect with " + m.name + ".\n\nMy name:\nMy school and year:\nWhat I'd like advice on:\n\nThank you!");
    var form = S.mentorForm ? S.mentorForm.replace("{mentor}", encodeURIComponent(m.name)) : "";
    var links = "";
    if (m.instagram) links += '<a class="btn btn-line" href="' + NS.esc(m.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
    if (m.linkedin) links += '<a class="btn btn-line" href="' + NS.esc(m.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a>';
    d.innerHTML =
      '<button class="pclose" type="button" aria-label="Close profile">×</button>' +
      '<div class="pgrid"><div class="pphoto">' + NS.photo(m, "Photo of " + m.name) + "</div>" +
      '<div class="pbody"><h2 id="p-name">' + NS.esc(m.name) + "</h2>" +
      '<p class="pmeta">' + NS.esc(m.school) + (m.field ? "<br>" + NS.esc(m.field) : "") + "</p>" +
      '<div class="ptopics">' + (m.topics || []).map(function (t) { return "<span>" + NS.esc(NS.topicLabel[t] || t) + "</span>"; }).join("") + "</div>" +
      "<ul>" + m.highlights.map(function (h) { return "<li>" + NS.esc(h) + "</li>"; }).join("") + "</ul>" +
      '<div class="pcontact"><a class="btn btn-gold" href="' + (form || S.mentorContact || mail) + '"' + (form || S.mentorContact ? ' target="_blank" rel="noopener"' : "") + '>Contact ' + NS.esc(first) + "</a>" + links + "</div>" +
      (form
        ? '<p class="pnote">Takes under a minute — then the Next Step Guyana team introduces you to ' + NS.esc(first) + " on WhatsApp.</p>"
        : S.mentorContact
        ? '<p class="pnote">Your message goes to the Next Step Guyana team on WhatsApp, who will introduce you to ' + NS.esc(first) + ".</p>"
        : (m.email ? "" : '<p class="pnote">Your email goes to the Next Step Guyana team, who will introduce you to ' + NS.esc(first) + ".</p>")) +
      "</div></div>";
    d.querySelector(".pclose").addEventListener("click", function () { d.close(); });
    /* A Tally form opens right here in the profile box instead of a new tab */
    var embed = NS.formEmbed(form);
    if (embed) d.querySelector(".pcontact .btn-gold").addEventListener("click", function (e) {
      e.preventDefault();
      NS.openMentorForm(m, form, embed);
    });
    if (!d.open) d.showModal();
  },
  /* Tally link (tally.so/r/ID?...) -> its embeddable version; other forms return "" and open in a new tab */
  formEmbed: function (form) {
    if (!/^https:\/\/tally\.so\/r\//.test(form || "")) return "";
    return form.replace("/r/", "/embed/") + (form.indexOf("?") > -1 ? "&" : "?") +
      "hideTitle=1&transparentBackground=1&alignLeft=1&dynamicHeight=1";
  },
  openMentorForm: function (m, form, embed) {
    var S = window.SITE, d = document.getElementById("profile"), first = m.name.split(" ")[0];
    d.innerHTML =
      '<button class="pclose" type="button" aria-label="Close">\u00d7</button>' +
      '<div class="pform"><button class="pback" type="button">\u2039 Back to ' + NS.esc(first) + "\u2019s profile</button>" +
      '<h2 id="p-name">Connect with ' + NS.esc(first) + "</h2>" +
      '<div class="pframe"><p class="pload">Loading the form\u2026</p>' +
      '<iframe src="' + NS.esc(embed) + '" title="Connect with ' + NS.esc(m.name) + '"></iframe></div>' +
      '<p class="pnote">Form not loading? <a href="' + NS.esc(form) + '" target="_blank" rel="noopener">Open it in a new tab</a>.</p></div>';
    d.querySelector(".pclose").addEventListener("click", function () { d.close(); });
    d.querySelector(".pback").addEventListener("click", function () { NS.openProfile(m); });
    d.scrollTop = 0;
    NS._formMentor = m;
    if (NS._formListening) return;
    NS._formListening = true;
    /* Tally tells the page when the form loads, changes height, and is sent */
    window.addEventListener("message", function (e) {
      if (e.origin !== "https://tally.so") return;
      var msg = e.data;
      if (typeof msg === "string") { try { msg = JSON.parse(msg); } catch (x) { return; } }
      if (!msg || !msg.event) return;
      var box = document.getElementById("profile"), f = box && box.querySelector(".pframe iframe");
      if (!f || f.contentWindow !== e.source) return;
      var load = box.querySelector(".pload");
      if (load) load.remove();
      if (msg.payload && msg.payload.height > 0) f.style.height = Math.ceil(msg.payload.height) + "px";
      if (msg.event === "Tally.FormSubmitted") NS.formDone(NS._formMentor);
    });
  },
  formDone: function (m) {
    var S = window.SITE, d = document.getElementById("profile"), first = m.name.split(" ")[0];
    d.innerHTML =
      '<button class="pclose" type="button" aria-label="Close">\u00d7</button>' +
      '<div class="pform pdone"><h2 id="p-name">You\u2019re almost done!</h2>' +
      (S.mentorContact
        ? "<p>Last step: say hi to the Next Step Guyana team on WhatsApp. We already have your details, and we\u2019ll introduce you to " + NS.esc(first) + ".</p>" +
          '<a class="btn btn-wa btn-lg" href="' + NS.esc(S.mentorContact) + '" target="_blank" rel="noopener">Message us on WhatsApp</a>'
        : "<p>Thanks! The Next Step Guyana team will be in touch to introduce you to " + NS.esc(first) + ".</p>") +
      "</div>";
    d.querySelector(".pclose").addEventListener("click", function () { d.close(); });
    d.scrollTop = 0;
  },
  bindCards: function (root, list) {
    root.addEventListener("click", function (e) {
      var c = e.target.closest(".mcard");
      if (c) NS.openProfile(list[+c.getAttribute("data-i")]);
    });
  },
  /* Sessions: split into upcoming (today or later) and past */
  sessions: function () {
    var all = (window.SESSIONS || []).slice();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var d = function (s) { var p = s.date.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
    /* An event is past once its day is over, or on the day once its finish time
       (the last time in "time", e.g. "6:00 PM to 7:30 PM") has passed, or if marked done: true */
    var isPast = function (s) {
      if (s.done) return true;
      var day = d(s);
      if (day < today) return true;
      if (day > today) return false;
      var t = String(s.time || "").match(/(\d{1,2})(?::(\d{2}))?\s*([AP])\.?M\.?[^0-9]*$/i);
      if (!t) return false;
      var h = +t[1] % 12 + (/p/i.test(t[3]) ? 12 : 0), end = new Date(day);
      end.setHours(h, +(t[2] || 0), 0, 0);
      return new Date() > end;
    };
    return {
      upcoming: all.filter(function (s) { return !isPast(s); }).sort(function (a, b) { return d(a) - d(b); }),
      past: all.filter(isPast).sort(function (a, b) { return d(b) - d(a); }),
      date: d
    };
  },
  sessionHTML: function (s, past) {
    var dt = NS.sessions().date(s);
    var mon = dt.toLocaleString("en", { month: "short" });
    var wk = dt.toLocaleString("en", { weekday: "long" });
    var act = "";
    /* A handout (e.g. the brochure) shows before and after the event and takes the place of the join button */
    if (s.handout) act += '<a class="btn btn-gold" href="' + NS.esc(s.handout) + '">' + NS.esc(s.handoutButton || "View handout") + "</a>";
    if (past && s.recording) act += '<a class="btn btn-line" href="' + NS.esc(s.recording) + '" target="_blank" rel="noopener">Watch recording</a>';
    else if (!past && !s.handout && s.joinLink) act = '<a class="btn btn-gold" href="' + NS.esc(s.joinLink) + '" target="_blank" rel="noopener">' + NS.esc(s.button || "Join event") + "</a>";
    else if (!past && !s.handout) act = '<a class="btn btn-line" href="' + window.SITE.whatsapp + '" target="_blank" rel="noopener">Get the link on WhatsApp</a>';
    /* Optional second link, e.g. a community group (shows before and after the event) */
    if (s.link2) act += '<a class="btn btn-line" href="' + NS.esc(s.link2) + '" target="_blank" rel="noopener">' + NS.esc(s.button2 || "Learn more") + "</a>";
    var gal = "";
    if (s.photos && s.photos.length) {
      var gi = NS._galleries.push(s.photos) - 1, SHOWN = 6;
      gal = '<div class="sgallery"><p class="sglabel">' + NS.esc(s.photosLabel || "Photos from the day") + ' · ' + s.photos.length + "</p><div class=\"sgrid\">" +
        s.photos.slice(0, SHOWN).map(function (ph, i) {
          var more = i === SHOWN - 1 && s.photos.length > SHOWN ? s.photos.length - SHOWN : 0;
          return '<button class="sg-thumb" type="button" data-gal="' + gi + '" data-i="' + i + '" aria-label="Open photo ' + (i + 1) + " of " + s.photos.length + ": " + NS.esc(ph.alt) + '">' +
            NS.pic(ph, "(min-width:720px) 190px, 31vw") + (more ? '<span class="sg-more">+' + more + "</span>" : "") + "</button>";
        }).join("") + "</div></div>";
    }
    return '<article class="session"' + (s.id ? ' id="' + NS.esc(s.id) + '"' : "") + '><div class="sdate"><b>' + dt.getDate() + "</b><span>" + mon + " " + dt.getFullYear() + "</span></div>" +
      "<div>" + (s.theme ? '<span class="stheme">' + NS.esc(s.theme) + "</span>" : "") +
      "<h3>" + NS.esc(s.title) + "</h3>" +
      '<p class="smeta">' + wk + (s.time ? ", " + NS.esc(s.time) : "") + "</p>" +
      (s.where ? '<p class="swhere">' + NS.esc(s.where) + "</p>" : "") +
      (s.about ? '<p class="sabout">' + NS.esc(s.about) + "</p>" : "") +
      (s.showMentors && s.mentors && s.mentors.length ? '<p class="smentors"><b>With</b> ' + s.mentors.map(NS.esc).join(", ") + "</p>" : "") +
      "</div>" + (act ? '<div class="sact">' + act + "</div>" : "") + gal + "</article>";
  },

  /* ---------- Photos ---------- */
  _galleries: [],
  /* <picture> for a gallery photo { src: "folder/01", alt } (small WebP, JPG for older browsers) */
  pic: function (ph, sizes) {
    return '<picture><source type="image/webp" srcset="' + NS.esc(ph.src) + "-sm.webp 640w, " + NS.esc(ph.src) + '.webp 1600w" sizes="' + sizes + '">' +
      '<img src="' + NS.esc(ph.src) + '-sm.jpg" alt="' + NS.esc(ph.alt) + '" loading="lazy" decoding="async"></picture>';
  },
  /* Full-screen photo viewer: arrows, swipe, keyboard, Esc to close */
  openGallery: function (photos, start) {
    var d = document.getElementById("lightbox");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "lightbox"; d.className = "lightbox"; d.setAttribute("aria-label", "Photo viewer");
      d.innerHTML = '<div class="lb-top"><span class="lb-count" aria-live="polite"></span>' +
        '<button class="lb-close" type="button" aria-label="Close">\u00d7</button></div>' +
        '<figure class="lb-stage"><img alt=""></figure>' +
        '<button class="lb-nav lb-prev" type="button" aria-label="Previous photo">\u2039</button>' +
        '<button class="lb-nav lb-next" type="button" aria-label="Next photo">\u203a</button>';
      document.body.appendChild(d);
      var x0 = null;
      d.querySelector(".lb-close").addEventListener("click", function () { d.close(); });
      d.querySelector(".lb-prev").addEventListener("click", function () { d._show(d._i - 1); });
      d.querySelector(".lb-next").addEventListener("click", function () { d._show(d._i + 1); });
      d.addEventListener("click", function (e) { if (e.target === d || e.target.classList.contains("lb-stage")) d.close(); });
      d.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") d._show(d._i + 1); else if (e.key === "ArrowLeft") d._show(d._i - 1);
      });
      d.addEventListener("touchstart", function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
      d.addEventListener("touchend", function (e) {
        if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 45) d._show(d._i + (dx < 0 ? 1 : -1));
      });
      d.addEventListener("close", function () { document.documentElement.style.overflow = ""; });
    }
    var img = d.querySelector("img");
    d._show = function (i) {
      d._i = (i + photos.length) % photos.length;
      var ph = photos[d._i], big = ph.src + ".webp";
      /* Show the small version straight away (already loaded), then swap in the sharp one */
      img.src = ph.src + "-sm.jpg"; img.alt = ph.alt; /* alt text stays for screen readers; no visible caption */
      var hi = new Image(); hi.onload = function () { if (photos[d._i] === ph) img.src = big; }; hi.src = big;
      new Image().src = photos[(d._i + 1) % photos.length].src + ".webp";
      d.querySelector(".lb-count").textContent = (d._i + 1) + " / " + photos.length;
    };
    d._show(start || 0);
    if (typeof d.showModal === "function") { d.showModal(); document.documentElement.style.overflow = "hidden"; }
    else window.open(photos[start || 0].src + ".webp", "_blank");
  }
};
document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(".sg-thumb");
  if (t) NS.openGallery(NS._galleries[+t.getAttribute("data-gal")], +t.getAttribute("data-i"));
});
