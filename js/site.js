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
     above, or the mentor's own number if they have "whatsapp" in
     data/mentors.js). Leave it "" to skip the form and go straight to WhatsApp.
     Example (Tally):  "https://tally.so/r/YOUR-FORM-ID?mentor={mentor}" */
  mentorForm: "https://tally.so/r/kbYDqd?mentor={mentor}",
  /* The team's WhatsApp number (digits, with country code). After the form,
     students of mentors without their own number message this chat, with
     their name, school, question and the mentor's name already written. */
  teamWhatsApp: "16504417301",
  /* Number shown in the "Community" counter on the home page */
  community: 918
};

/* ----- You shouldn't need to edit below this line ----- */
(function () {
  var S = window.SITE;
  var PAGES = [
    ["index.html", "Home"],
    ["mentors.html", "Mentors"],
    ["opportunities.html", "Opportunities"],
    ["navi.html", "Navi"],
    ["events.html", "Q&A Events"],
    ["about.html", "About us"],
    ["get-involved.html", "Get involved"]
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here === "") here = "index.html";
  if (here.indexOf(".") < 0) here += ".html"; /* hosts that hide .html, e.g. /about */
  /* Pages inside the Navi hub keep "Navi" highlighted in the menu */
  if (["careers.html", "subjects.html", "resources.html", "answers.html"].indexOf(here) >= 0) here = "navi.html";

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

  /* Footer contact icons (24×24). WhatsApp and TikTok shapes from Simple Icons (CC0). */
  var ICONS = {
    whatsapp: '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>',
    instagram: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.5" cy="6.5" r="1.25" fill="currentColor"/>',
    tiktok: '<path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>',
    email: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></g>'
  };
  function social(href, label, icon) {
    var external = href.indexOf("mailto:") !== 0;
    return '<li><a class="social" href="' + href + '" aria-label="' + label + '" title="' + label + '"' +
      (external ? ' target="_blank" rel="noopener"' : "") + '>' +
      '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + icon + "</svg></a></li>";
  }

  var year = new Date().getFullYear();
  var footer =
    '<footer class="site-footer"><div class="wrap">' +
      '<div class="fcol1"><a class="brand" href="index.html">' + mark + '<span class="brand-name">Next Step <span>Guyana</span></span></a>' +
      '<p class="tag">Powered by students, for students. Free mentorship, Q&amp;A events and resources for students across Guyana.</p></div>' +
      "<div class=\"fexplore\"><h4>Explore</h4><ul>" + PAGES.slice(1).concat([["get-involved.html#faq", "FAQ"]]).map(function (p) { return '<li><a href="' + p[0] + '">' + p[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div class=\"fcontact\"><h4>Contact</h4><ul class=\"socials\">" +
        social(S.mentorContact || S.whatsapp, "Chat with us on WhatsApp", ICONS.whatsapp) +
        social(S.instagram, "Instagram", ICONS.instagram) +
        social(S.tiktok, "TikTok", ICONS.tiktok) +
        social("mailto:" + S.email, "Email " + S.email, ICONS.email) +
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
    window.addEventListener("resize", function () { if (window.innerWidth > 1000) setMenu(false); });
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
  /* "Show: All types ⌄" menu used on Opportunities and Mentors.
     NS.picker.html(id, choices) gives the markup; NS.picker.bind(el, choices, onPick, start) wires it up.
     choices: [{ value, label, n }]. Works with mouse, touch and keyboard (arrows, Enter, Esc, Home, End). */
  picker: {
    html: function (id, choices) {
      return '<div class="picker"><span class="picker-label" id="' + id + '-label">Show</span>' +
        '<div class="picker-wrap"><button type="button" class="picker-btn" id="' + id + '" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="' + id + "-label " + id + '"></button>' +
        '<ul class="picker-list" role="listbox" tabindex="-1" aria-labelledby="' + id + '-label" hidden>' +
        choices.map(function (c, i) {
          return '<li role="option" id="' + id + "-" + i + '">' + NS.esc(c.label) + ' <span class="picker-n">' + c.n + "</span></li>";
        }).join("") + "</ul></div></div>";
    },
    bind: function (el, choices, onPick, start) {
      var btn = el.querySelector(".picker-btn"), listEl = el.querySelector(".picker-list");
      var items = [].slice.call(listEl.children), current = start || 0, active = current;
      function highlight(i) {
        active = (i + items.length) % items.length;
        items.forEach(function (li, j) { li.classList.toggle("is-active", j === active); });
        listEl.setAttribute("aria-activedescendant", items[active].id);
        items[active].scrollIntoView({ block: "nearest" });
      }
      function open() {
        listEl.hidden = false; btn.setAttribute("aria-expanded", "true");
        highlight(current); listEl.focus();
        document.addEventListener("pointerdown", outside);
      }
      function close(focusBtn) {
        listEl.hidden = true; btn.setAttribute("aria-expanded", "false");
        document.removeEventListener("pointerdown", outside);
        if (focusBtn) btn.focus();
      }
      function outside(e) { if (!el.contains(e.target)) close(false); }
      function mark(i) {
        current = i;
        items.forEach(function (li, j) { li.setAttribute("aria-selected", j === i ? "true" : "false"); });
        btn.textContent = choices[i].label;
      }
      function pick(i) { mark(i); onPick(choices[i].value); close(true); }
      mark(current);
      items.forEach(function (li, j) {
        li.addEventListener("click", function () { pick(j); });
        li.addEventListener("pointermove", function () { if (active !== j) highlight(j); });
      });
      btn.addEventListener("click", function () { if (listEl.hidden) open(); else close(true); });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
      });
      listEl.addEventListener("keydown", function (e) {
        var k = e.key;
        if (k === "ArrowDown") highlight(active + 1);
        else if (k === "ArrowUp") highlight(active - 1);
        else if (k === "Home") highlight(0);
        else if (k === "End") highlight(items.length - 1);
        else if (k === "Enter" || k === " ") pick(active);
        else if (k === "Escape") close(true);
        else if (k === "Tab") { close(false); return; }
        else return;
        e.preventDefault();
      });
    }
  },
  /* Photo with initials fallback if the file is missing */
  photo: function (m, alt, eager) {
    var ini = '<div class="initials" aria-hidden="true">' + NS.initials(m.name) + "</div>";
    if (!m.photo) return ini;
    return ini + '<img src="' + NS.esc(m.photo) + '" alt="' + NS.esc(alt || "") + '" ' +
      (eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"') + ' decoding="async" onerror="this.remove()">';
  },
  /* A mentor's tags as text: its areas, then its topics (lists in data/mentors.js).
     "short" for cards ("Business · Study abroad"), full names for the profile. */
  mentorTags: function (m, max, short) {
    function look(list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; }
    var out = (m.area || []).map(function (id) { var a = look(window.MENTOR_AREAS, id); return a && !a.topic && a.label; })
      .concat((m.help || []).map(function (id) { var t = look(window.MENTOR_TOPICS, id); return t && (short ? t.short : t.label); }))
      .filter(Boolean);
    return out.slice(0, max || 12).map(NS.esc).join(" \u00b7 ");
  },
  card: function (m, i) {
    var topics = NS.mentorTags(m, 3, true);
    return '<button class="mcard" type="button" data-i="' + i + '" aria-haspopup="dialog" aria-label="' + NS.esc(m.name) + ", " + NS.esc(m.school) + '. View profile">' +
      '<div class="mphoto">' + NS.photo(m, "", i < 8) + "</div>" +
      '<div class="mbody"><span class="mname">' + NS.esc(m.name) + "</span>" +
      '<span class="mnow">' + NS.esc(m.school) + "</span>" +
      (topics ? '<span class="mtopics">' + topics + "</span>" : "") +
      '<span class="mgo" aria-hidden="true">Connect</span>' +
      "</div></button>";
  },
  /* The profile's ✕: pinned to the top corner so it stays visible while the profile scrolls */
  closeBtn: function (label) {
    return '<div class="pbar"><button class="pclose" type="button" aria-label="' + label + '"><svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">' +
      '<path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button></div>';
  },
  /* While a pop-up is open, the page behind it must not scroll (phones scroll it otherwise) */
  lockScroll: function () {
    if (NS._lockY != null) return;
    var y = window.scrollY, b = document.body.style;
    NS._lockY = y;
    document.documentElement.style.overflow = "hidden";
    b.position = "fixed"; b.top = -y + "px"; b.left = "0"; b.right = "0"; b.width = "100%";
  },
  unlockScroll: function () {
    if (NS._lockY == null) return;
    var y = NS._lockY, h = document.documentElement.style, b = document.body.style;
    NS._lockY = null;
    h.overflow = ""; b.position = ""; b.top = ""; b.left = ""; b.right = ""; b.width = "";
    h.scrollBehavior = "auto"; window.scrollTo(0, y); h.scrollBehavior = "";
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
    d.addEventListener("close", NS.unlockScroll);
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
      NS.closeBtn("Close profile") +
      '<div class="pgrid"><div class="pphoto">' + NS.photo(m, "Photo of " + m.name) + "</div>" +
      '<div class="pbody"><h2 id="p-name">' + NS.esc(m.name) + "</h2>" +
      '<p class="pmeta">' + NS.esc(m.school) + (m.field ? " · " + NS.esc(m.field) : "") + "</p>" +
      (NS.mentorTags(m) ? '<p class="ptopics"><span>Helps with</span> ' + NS.mentorTags(m) + "</p>" : "") +
      (m.highlights && m.highlights.length
        ? '<h3 class="plabel">Highlights</h3><ul class="phl">' + m.highlights.map(function (h) { return "<li>" + NS.esc(h) + "</li>"; }).join("") + "</ul>"
        : "") +
      '<div class="pcontact"><a class="btn btn-gold" href="' + (form || S.mentorContact || mail) + '"' + (form || S.mentorContact ? ' target="_blank" rel="noopener"' : "") + '>Contact ' + NS.esc(first) + "</a>" + links + "</div>" +
      "</div></div>";
    d.querySelector(".pclose").addEventListener("click", function () { d.close(); });
    /* A Tally form opens right here in the profile box instead of a new tab */
    var embed = NS.formEmbed(form);
    if (embed) d.querySelector(".pcontact .btn-gold").addEventListener("click", function (e) {
      e.preventDefault();
      NS.openMentorForm(m, form, embed);
    });
    if (!d.open) { d.showModal(); NS.lockScroll(); }
    d.scrollTop = 0;
  },
  /* Tally link (tally.so/r/ID?...) -> its embeddable version; other forms return "" and open in a new tab */
  formEmbed: function (form) {
    if (!/^https:\/\/tally\.so\/r\//.test(form || "")) return "";
    return form.replace("/r/", "/embed/") + (form.indexOf("?") > -1 ? "&" : "?") +
      "hideTitle=1&transparentBackground=1&alignLeft=1&dynamicHeight=1";
  },
  /* Tally's own script grows the form box to the form's full height, so on
     phones only the pop-up scrolls, not a box inside it. If the script can't
     load, the box keeps its fixed height and still works. */
  tallyResize: function () {
    if (window.Tally && Tally.loadEmbeds) return Tally.loadEmbeds();
    if (NS._tallyScript) return;
    var s = NS._tallyScript = document.createElement("script");
    s.src = "https://tally.so/widgets/embed.js";
    s.async = true;
    s.onload = function () { if (window.Tally && Tally.loadEmbeds) Tally.loadEmbeds(); };
    document.head.appendChild(s);
  },
  openMentorForm: function (m, form, embed) {
    var S = window.SITE, d = document.getElementById("profile"), first = m.name.split(" ")[0];
    d.innerHTML =
      NS.closeBtn("Close") +
      '<div class="pform"><button class="pback" type="button">\u2039 Back to ' + NS.esc(first) + "\u2019s profile</button>" +
      '<h2 id="p-name">Connect with ' + NS.esc(first) + "</h2>" +
      '<div class="pframe"><p class="pload">Loading the form\u2026</p>' +
      '<iframe src="' + NS.esc(embed) + '" title="Connect with ' + NS.esc(m.name) + '"></iframe></div>' +
      '<p class="pnote">Form not loading? <a href="' + NS.esc(form) + '" target="_blank" rel="noopener">Open it in a new tab</a>.</p></div>';
    d.querySelector(".pclose").addEventListener("click", function () { d.close(); });
    d.querySelector(".pback").addEventListener("click", function () { NS.openProfile(m); });
    d.scrollTop = 0;
    NS.tallyResize();
    NS._formMentor = m;
    if (NS._formListening) return;
    NS._formListening = true;
    /* Tally tells the page when the form has loaded and when it is sent */
    window.addEventListener("message", function (e) {
      if (e.origin !== "https://tally.so") return;
      var msg = e.data;
      if (typeof msg === "string") { try { msg = JSON.parse(msg); } catch (x) { return; } }
      if (!msg || !msg.event) return;
      var box = document.getElementById("profile"), f = box && box.querySelector(".pframe iframe");
      if (!f || f.contentWindow !== e.source) return;
      var load = box.querySelector(".pload");
      if (load) load.remove();
      if (msg.event === "Tally.FormSubmitted") NS.formDone(NS._formMentor, msg.payload);
    });
  },
  /* The student's answers from the Tally form, found by question title, so
     the WhatsApp message can say who they are and what they asked. */
  formAnswers: function (payload) {
    var out = {};
    ((payload && payload.fields) || []).forEach(function (f) {
      var t = String(f.title || "").toLowerCase(), a = f.answer, v = a && typeof a === "object" ? a.value : a;
      if (typeof v !== "string" || !v.trim()) return;
      v = v.trim();
      if (!out.name && /name/.test(t)) out.name = v;
      else if (!out.school && /school/.test(t)) out.school = v;
      else if (!out.question && /ask|question/.test(t)) out.question = v;
    });
    return out;
  },
  formDone: function (m, payload) {
    var S = window.SITE, d = document.getElementById("profile"), first = m.name.split(" ")[0];
    var a = NS.formAnswers(payload), who = a.name ? "My name is " + a.name + (a.school ? " from " + a.school : "") + ". " : "";
    var own = String(m.whatsapp || "").replace(/\D/g, ""), team = String(S.teamWhatsApp || "").replace(/\D/g, "");
    var to = own.length >= 10 ? own : team.length >= 10 ? team : "", text;
    if (to === own) /* the mentor's own chat */
      text = "Hi " + first + "! " + who + "I found you on Next Step Guyana" +
        (a.question ? ". My question is: " + a.question : (a.name ? " and would love some advice." : " and just sent my question through the form."));
    else /* the team's chat, which introduces the student to the mentor */
      text = "Hi Next Step Guyana! " + who + "I'd like to connect with " + m.name + "." + (a.question ? " My question is: " + a.question : "");
    var link = to ? "https://wa.me/" + to + "?text=" + encodeURIComponent(text) : S.mentorContact;
    var label = to === own ? "Message " + NS.esc(first) + " on WhatsApp" : "Send on WhatsApp";
    var note = a.name
      ? "Your name" + (a.question ? " and question are" : " is") + " already in the message. Just press send." +
        (to !== own ? " We\u2019ll introduce you to " + NS.esc(first) + "." : "")
      : to === own ? "Send " + NS.esc(first) + " a message on WhatsApp so they know it\u2019s you." : "";
    d.innerHTML =
      NS.closeBtn("Close") +
      '<div class="pform pdone"><h2 id="p-name">You\u2019re almost done!</h2>' +
      (link
        ? (note ? "<p>" + note + "</p>" : "") +
          '<a class="btn btn-wa btn-lg" href="' + NS.esc(link) + '" target="_blank" rel="noopener">' + label + "</a>"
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
    /* Date and topic sit on one small line above the title; time and place share one line below it */
    var iso = dt.getFullYear() + "-" + ("0" + (dt.getMonth() + 1)).slice(-2) + "-" + ("0" + dt.getDate()).slice(-2);
    var place = [s.time ? NS.esc(s.time) : "", s.where ? NS.esc(s.where) : ""].filter(Boolean).join(" · ");
    return '<article class="session"' + (s.id ? ' id="' + NS.esc(s.id) + '"' : "") + ">" +
      '<div class="sbody"><p class="skicker"><time datetime="' + iso + '">' + wk + " " + dt.getDate() + " " + mon + " " + dt.getFullYear() + "</time>" +
        (s.theme ? '<span class="stheme">' + NS.esc(s.theme) + "</span>" : "") + "</p>" +
      "<h3>" + NS.esc(s.title) + "</h3>" +
      (place ? '<p class="smeta">' + place + "</p>" : "") +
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
      d.addEventListener("close", NS.unlockScroll);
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
    if (typeof d.showModal === "function") { d.showModal(); NS.lockScroll(); }
    else window.open(photos[start || 0].src + ".webp", "_blank");
  }
};
document.addEventListener("click", function (e) {
  var t = e.target.closest && e.target.closest(".sg-thumb");
  if (t) NS.openGallery(NS._galleries[+t.getAttribute("data-gal")], +t.getAttribute("data-i"));
});
