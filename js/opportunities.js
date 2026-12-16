/* ==========================================================================
   Opportunities list (used on resources.html and opportunities.html)
   The entries themselves live in data/opportunities.js.

   NS.opportunities(box, options)
     limit    Show only this many (the soonest deadlines) and a "See all" button.
     more     Link for the "See all" button, e.g. "opportunities".
     filters  true to show the type buttons (Scholarships, Competitions, ...).
   ========================================================================== */
(function () {
  "use strict";
  var FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  /* Button labels, in the order the buttons appear */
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

  NS.opportunities = function (box, opts) {
    /* Keep the "let us know on WhatsApp" link in step with SITE.whatsapp */
    [].forEach.call(document.querySelectorAll("a[data-whatsapp]"), function (a) { a.href = SITE.whatsapp; });
    if (!box) return;
    opts = opts || {};
    var list = openList();
    if (!list.length) { box.innerHTML = empty(); return; }

    /* Short version: the soonest few, then a button to the full list */
    if (opts.limit) {
      box.innerHTML = '<ul class="opp-list">' + list.slice(0, opts.limit).map(item).join("") + "</ul>" +
        (list.length > opts.limit
          ? '<div class="opp-more"><a class="btn btn-line" href="' + NS.esc(opts.more || "opportunities.html") + '">See all ' + list.length + " opportunities</a></div>"
          : "");
      return;
    }

    var types = [];
    list.forEach(function (x) { if (x.o.type && types.indexOf(x.o.type) < 0) types.push(x.o.type); });
    types.sort(function (a, b) { return (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99); });
    var showFilters = opts.filters && types.length > 1;

    box.innerHTML = (showFilters ? '<div class="chips opp-chips" role="group" aria-label="Show only"></div>' : "") +
      '<div class="opp-results"></div>' + updated();
    var chipBox = box.querySelector(".opp-chips"), out = box.querySelector(".opp-results");

    function render(type) {
      out.innerHTML = byMonth(type === "All" ? list : list.filter(function (x) { return x.o.type === type; }));
      if (chipBox) [].forEach.call(chipBox.children, function (c) {
        c.setAttribute("aria-pressed", c.getAttribute("data-type") === type ? "true" : "false");
      });
    }
    if (chipBox) ["All"].concat(types).forEach(function (t) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "chip"; c.setAttribute("data-type", t);
      c.textContent = t === "All" ? "All" : (LABELS[t] || t);
      c.addEventListener("click", function () { render(t); });
      chipBox.appendChild(c);
    });
    render("All");
  };
})();
