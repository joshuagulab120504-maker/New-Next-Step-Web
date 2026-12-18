/* ==========================================================================
   Opportunities list (used on resources.html and opportunities.html)
   The entries themselves live in data/opportunities.js.

   NS.opportunities(box, options)
     limit    Show only this many (the soonest deadlines) and a "See all" button.
     more     Link for the "See all" button, e.g. "opportunities.html",
              or false for no button (the home page has its own link).
     filters  true to show the "Show" menu (Scholarships, Competitions, ...).
   ========================================================================== */
(function () {
  "use strict";
  var FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  /* Menu labels, in the order they appear */
  var LABELS = { Scholarship: "Scholarships", Competition: "Competitions", Award: "Awards", Programme: "Programmes", Event: "Events", Study: "Study", Exams: "Exams" };
  var ORDER = Object.keys(LABELS);

  /* "2027-01-31" -> { y: 2027, m: 0, d: 31 } (entries without a full date are skipped) */
  function parse(d) {
    var m = String(d || "").match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    return m ? { y: +m[1], m: +m[2] - 1, d: +m[3] } : null;
  }
  /* An entry stays on the page until the end of its deadline day */
  function lastDay(p) { return new Date(p.y, p.m, p.d); }

  /* Open entries, soonest deadline first */
  function openList() {
    var today = new Date(); today.setHours(0, 0, 0, 0);
    return (window.OPPORTUNITIES || [])
      .map(function (o) { return { o: o, p: parse(o.date) }; })
      .filter(function (x) { return x.p && lastDay(x.p) >= today; })
      .sort(function (a, b) { return lastDay(a.p) - lastDay(b.p); });
  }

  function item(x) {
    var o = x.o, p = x.p;
    return '<li class="opp">' +
      '<time class="opp-date" datetime="' + NS.esc(o.date) + '"><b>' + p.d + "</b><span>" + SHORT[p.m] + "</span></time>" +
      '<div class="opp-body"><a href="' + NS.esc(o.link) + '" target="_blank" rel="noopener">' + NS.esc(o.title) + "</a>" +
      "<p>" + NS.esc(o.what) + "</p>" +
      (o.type ? '<p class="opp-meta">' + NS.esc(o.type) + "</p>" : "") +
      "</div></li>";
  }

  /* Grouped under month headings */
  function byMonth(list) {
    var html = "", month = "";
    list.forEach(function (x) {
      var key = FULL[x.p.m] + " " + x.p.y;
      if (key !== month) { html += (month ? "</ul>" : "") + '<h3 class="opp-month">' + key + '</h3><ul class="opp-list">'; month = key; }
      html += item(x);
    });
    return html ? html + "</ul>" : "";
  }

  function empty() {
    return '<div class="empty-state"><div><h3>No open deadlines right now</h3>' +
      "<p>New scholarships and programmes are shared on our WhatsApp channel first.</p></div>" +
      '<a class="btn btn-navy" href="' + SITE.whatsapp + '" target="_blank" rel="noopener">Get notified on WhatsApp</a></div>';
  }

  /* "Last updated 16 December 2026" from OPPORTUNITIES_UPDATED in the data file */
  function updated() {
    var p = parse(window.OPPORTUNITIES_UPDATED);
    return '<p class="opp-updated">' + (p ? "Last updated " + p.d + " " + FULL[p.m] + " " + p.y + ". " : "") +
      "Always check the official page before you apply.</p>";
  }

  /* The "Show" menu: a button that opens a white list of types.
     Works with mouse, touch and keyboard (arrows, Enter, Esc, Home, End). */
  function menu(box, choices, onPick) {
    var btn = box.querySelector(".opp-select-btn"), listEl = box.querySelector(".opp-select-list");
    var items = [].slice.call(listEl.children), current = 0, active = 0;

    function label(i) { return NS.esc(choices[i].label); }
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
    function outside(e) { if (!box.querySelector(".opp-select").contains(e.target)) close(false); }
    function pick(i) {
      current = i;
      items.forEach(function (li, j) { li.setAttribute("aria-selected", j === i ? "true" : "false"); });
      btn.innerHTML = label(i);
      onPick(choices[i].value);
      close(true);
    }

    btn.innerHTML = label(0);
    items.forEach(function (li, j) {
      li.setAttribute("aria-selected", j === 0 ? "true" : "false");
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

  NS.opportunities = function (box, opts) {
    /* "Let us know on WhatsApp" goes to the team chat (same as Contact mentor) */
    [].forEach.call(document.querySelectorAll("a[data-whatsapp]"), function (a) { a.href = SITE.mentorContact || SITE.whatsapp; });
    if (!box) return;
    opts = opts || {};
    var list = openList();
    if (!list.length) { box.innerHTML = empty(); return; }

    /* Short version: the soonest few, then a button to the full list */
    if (opts.limit) {
      box.innerHTML = '<ul class="opp-list">' + list.slice(0, opts.limit).map(item).join("") + "</ul>" +
        (opts.more !== false && list.length > opts.limit
          ? '<div class="opp-more"><a class="btn btn-line" href="' + NS.esc(opts.more || "opportunities.html") + '">See all ' + list.length + " opportunities</a></div>"
          : "");
      return;
    }

    /* Count each type, in the order of LABELS */
    var counts = {};
    list.forEach(function (x) { if (x.o.type) counts[x.o.type] = (counts[x.o.type] || 0) + 1; });
    var types = Object.keys(counts).sort(function (a, b) {
      return (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99);
    });
    var showFilter = opts.filters && types.length > 1;

    var choices = [{ value: "", label: "All types", n: list.length }].concat(types.map(function (t) {
      return { value: t, label: LABELS[t] || t, n: counts[t] };
    }));

    box.innerHTML = (showFilter
        ? '<div class="opp-bar"><p class="opp-count" aria-live="polite"></p>' +
          '<div class="opp-filter"><span class="opp-filter-label" id="opp-type-label">Show</span>' +
          '<div class="opp-select">' +
            '<button type="button" class="opp-select-btn" id="opp-type" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="opp-type-label opp-type"></button>' +
            '<ul class="opp-select-list" role="listbox" tabindex="-1" aria-labelledby="opp-type-label" hidden>' +
              choices.map(function (c, i) {
                return '<li role="option" id="opp-opt-' + i + '" data-value="' + NS.esc(c.value) + '">' +
                  NS.esc(c.label) + ' <span class="opp-n">' + c.n + "</span></li>";
              }).join("") +
            "</ul></div></div></div>"
        : "") +
      '<div class="opp-results"></div>' + updated();
    var out = box.querySelector(".opp-results"), count = box.querySelector(".opp-count");

    function render(type) {
      var shown = type ? list.filter(function (x) { return x.o.type === type; }) : list;
      out.innerHTML = byMonth(shown);
      if (count) count.textContent = shown.length + (shown.length === 1 ? " open opportunity" : " open opportunities");
    }
    render("");
    if (showFilter) menu(box, choices, render);
  };
})();
