/* "Ask a question": pick a topic (and an area for some topics) -> mentors.html?help=..&area=..
   shows the matching mentors, shuffled, with a search of answered questions (data/questions.js). */
(function () {
  var HELP = [
    { id: "subjects", t: "CSEC/CAPE subjects & exams", d: "Choosing subjects, study tips, dealing with results and resits" },
    { id: "ug", t: "University in Guyana", d: "Entry requirements for UG and other local institutions" },
    { id: "abroad", t: "Studying abroad & scholarships", d: "Applying to universities abroad and paying for it" },
    { id: "career", t: "Choosing a career", d: "What can I do with my subjects? What jobs suit me?" },
    { id: "jobs", t: "Jobs, CVs & internships", d: "First jobs, interviews and work experience" },
    { id: "youth", t: "Youth programmes & leadership", d: "Competitions, volunteering and programmes" }
  ];
  var AREAS = [["medicine", "Medicine & health"], ["engineering", "Engineering & tech"], ["business", "Business"], ["law", "Law"],
    ["science", "Science"], ["arts", "Arts & media"], ["trades", "Trades & TVET"]];

  /* Topic and area tags, worked out from each mentor's topics, school and field in data/mentors.js */
  function tags(m) {
    var t = m.topics || [], f = (m.field || "") + " " + (m.school || ""), help = {}, area = {};
    if (t.indexOf("CSEC & CAPE") > -1) help.subjects = 1;
    if (/University of Guyana|School of Agriculture|Carnegie/.test(m.school)) help.ug = 1;
    if (t.indexOf("Study Abroad & Scholarships") > -1) help.abroad = 1;
    if (t.indexOf("Careers & Skills") > -1) { help.career = 1; help.jobs = 1; }
    if (t.indexOf("Youth Programs") > -1) help.youth = 1;
    if (/Medicine/.test(m.field || "")) area.medicine = 1;
    if (t.indexOf("Medicine & Science") > -1 && !area.medicine) area.science = 1;
    if (/Biomedical/.test(f)) area.medicine = 1;
    if (t.indexOf("Engineering & Tech") > -1) area.engineering = 1;
    if (t.indexOf("Business & Economics") > -1) area.business = 1;
    if (t.indexOf("Law & Humanities") > -1) area.law = 1;
    if (/Catering|Hospitality/.test(f)) area.trades = 1;
    if (Object.keys(area).length && !help.subjects) help.career = 1;
    return { help: help, area: area };
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function helpById(id) { return HELP.filter(function (h) { return h.id === id; })[0]; }
  function areaName(id) { var a = AREAS.filter(function (x) { return x[0] === id; })[0]; return a ? a[1] : ""; }
  /* Topics where an area doesn't help: go straight to the mentors */
  var NO_AREA = { subjects: 1, youth: 1 };
  window.ASK = { NO_AREA: NO_AREA, HELP: HELP, AREAS: AREAS, tags: tags, shuffle: shuffle, helpById: helpById, areaName: areaName };

  /* ---- The topic picker, in the site's pop-up ---- */
  function openAsk(presetHelp) {
    NS.setupDialog();
    var d = document.getElementById("profile"), M = window.MENTORS || [], chosen = presetHelp && !NO_AREA[presetHelp] ? presetHelp : null;
    var CHEV = '<svg class="chev" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function progress(n) { return '<div class="ask-progress" aria-label="Step ' + n + ' of 2"><span class="on"></span><span' + (n > 1 ? ' class="on"' : "") + '></span></div>'; }
    function step1() {
      d.innerHTML = NS.closeBtn("Close") +
        '<div class="ask-body">' + progress(1) + '<h2 id="p-name">What do you need help with?</h2>' +
        '<ul class="ask-list">' + HELP.map(function (h) {
          return '<li><button type="button" data-h="' + h.id + '"><span><b>' + h.t + "</b><small>" + h.d + "</small></span>" + CHEV + "</button></li>";
        }).join("") + "</ul>" +
        '<p class="ask-foot">Not sure? <a href="mentors.html">Browse all mentors</a></p></div>';
      bind();
      d.querySelectorAll(".ask-list button").forEach(function (b) { b.onclick = function () {
        chosen = b.getAttribute("data-h");
        if (NO_AREA[chosen]) location.href = "mentors.html?help=" + chosen; else step2();
      }; });
    }
    function step2() {
      var h = helpById(chosen);
      d.innerHTML = NS.closeBtn("Close") +
        '<div class="ask-body">' + progress(2) +
        '<button type="button" class="ask-back" id="ask-back"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' + h.t + "</button>" +
        '<h2 id="p-name">Any area in mind?</h2><p class="ask-sub">Optional. Picking one shows the closest mentors first.</p>' +
        '<ul class="ask-list">' + AREAS.filter(function (a) { /* only areas with a mentor in this topic */
          return M.some(function (m) { var t = tags(m); return t.help[chosen] && t.area[a[0]]; });
        }).map(function (a) {
          return '<li><a href="mentors.html?help=' + chosen + "&area=" + a[0] + '"><span><b>' + a[1] + "</b></span>" + CHEV + "</a></li>";
        }).join("") + "</ul>" +
        '<a class="btn btn-line ask-skip" href="mentors.html?help=' + chosen + '">Skip, show all mentors</a></div>';
      bind();
      document.getElementById("ask-back").onclick = step1;
    }
    function bind() { d.querySelector(".pclose").onclick = function () { d.close(); }; d.scrollTop = 0; }
    chosen ? step2() : step1();
    if (!d.open) { d.showModal(); NS.lockScroll(); }
  }
  window.ASK.open = openAsk;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-ask]");
    if (a) { e.preventDefault(); openAsk(); }
  });

  /* ---- Search of answered questions ---- */
  var STOP = "a an the i my me do does is are to of for in on and or can what how will with be it if at as from you your have need get want should know about there which that this into its just really also am was".split(" ");
  function words(s) { return (s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return (w.length > 2 || w === "ug" || w === "cv") && STOP.indexOf(w) < 0; }).map(function (w) { return w === "ug" ? "university" : w; }); }
  /* Strong matches only: key words must appear in the question itself (2 of them), or 1 in the question plus 1 in its answer */
  window.ASK.strong = function (Q, text, help, area) {
    /* a few words students use that the answers spell differently */
    var SYN = { ug: "university guyana", uog: "university guyana", cv: "cv", resume: "cv", maths: "mathematics", math: "mathematics", med: "medicine", doctor: "medicine", resit: "rewrite", scholarships: "scholarship", abroad: "abroad", sat: "sat" };
    var raw = (text || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/), mine = [];
    raw.forEach(function (w) { (SYN[w] || w).split(" ").forEach(function (x) { if ((x.length > 2 || SYN[w]) && STOP.indexOf(x) < 0 && mine.indexOf(x) < 0) mine.push(x); }); });
    if (!mine.length) return [];
    function has(list, w) { var st = w.slice(0, 4); return list.some(function (x) { return x === w || (w.length > 3 && x.slice(0, 4) === st); }); }
    return Q.map(function (q) {
      var qq = words(q.q + " " + (SYN_Q[q.id] || "")), qa = words(q.a), inQ = 0, inA = 0;
      mine.forEach(function (w) { if (has(qq, w)) inQ++; else if (has(qa, w)) inA++; });
      var s = inQ * 2 + inA + (help && q.help === help ? 1 : 0) + (area && q.area === area ? 1 : 0);
      return { q: q, s: s, ok: inQ >= 2 || (inQ >= 1 && (inA >= 1 || mine.length === 1)) };
    }).filter(function (x) { return x.ok && x.s >= 3; }).sort(function (a, b) { return b.s - a.s; })
      .filter(function (x, i, a) { return x.s >= a[0].s - 1; }).map(function (x) { return x.q; }); /* keep only near-best matches */
  };
  var SYN_Q = {};
  /* Answer text from the Sheet: blank lines = paragraphs, "\u2022" or "1." lines = lists */
  function body(a) {
    return a.split(/\n\n+/).map(function (blk) {
      var out = "", list = null;
      blk.split("\n").reduce(function (acc, l) { return acc.concat(/^\d+\.\s/.test(l) ? l.split(/\s+(?=\d+\.\s)/) : [l]); }, []).forEach(function (l) {
        var bl = /^\u2022\s*/.test(l), nl = /^\d+\.\s/.test(l);
        if (bl || nl) {
          var tag = bl ? "ul" : "ol";
          if (list !== tag) { if (list) out += "</" + list + ">"; out += "<" + tag + ">"; list = tag; }
          out += "<li>" + NS.esc(l.replace(/^(\u2022|\d+\.)\s*/, "")) + "</li>";
        } else {
          if (list) { out += "</" + list + ">"; list = null; }
          out += "<p>" + NS.esc(l) + "</p>";
        }
      });
      return out + (list ? "</" + list + ">" : "");
    }).join("");
  }
  window.ASK.qa = function (q, i, msg) {
    var h = helpById(q.help), tag = (h ? h.t : "") + (q.area ? " \u00b7 " + areaName(q.area) : "");
    var src = (q.src || []).map(function (x) { return '<a href="' + NS.esc(x.u) + '" target="_blank" rel="noopener">' + NS.esc(x.t) + "</a>"; }).join("");
    return '<details class="qa"' + (i === 0 ? " open" : "") + '><summary>' + NS.esc(q.q) + "<small>" + NS.esc(tag) + "</small></summary>" +
      '<div class="qa-a">' + body(q.a) + (src ? '<div class="qa-src"><span>Sources</span>' + src + "</div>" : "") +
      '<p class="qa-by">Answer from the Next Step team</p>' +
      '<div class="qa-more"><p>Didn\u2019t fully answer your question?</p>' +
      (msg ? '<button type="button" class="btn btn-navy qa-msg">Message a mentor <span aria-hidden="true">\u2193</span></button>' : '<a class="btn btn-navy qa-msg" href="mentors.html?help=' + q.help + '">Message a mentor <span aria-hidden="true">\u2192</span></a>') + "</div></div></details>";
  };

})();
