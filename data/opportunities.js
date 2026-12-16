/* =====================================================================
   OPPORTUNITIES: scholarships, competitions, awards, programmes and
   events for young people in Guyana.
   The next 4 show on the Resources page; all of them show on the
   Opportunities page (opportunities.html).

   WEEKLY UPDATE
   1. Change UPDATED below to today's date.
   2. Add new opportunities: copy a { ... } block and change it.
   3. That's it. Past deadlines hide themselves the day after, and the
      page sorts everything by date, so order doesn't matter.

   Each opportunity:
   date     The deadline (or the event date) as "YYYY-MM-DD", e.g. "2027-01-31".
            Only add it once the exact date is announced.
   title    Short name, e.g. "Commonwealth Youth Awards 2027"
   what     One line: what it is and who can apply
   type     One of: "Scholarship", "Competition", "Award", "Programme",
            "Event", "Study", "Exams"
   link     Where to apply or read the details: the official page if
            there is one (not a blog or news site)
   ===================================================================== */

window.OPPORTUNITIES_UPDATED = "2026-12-16";

window.OPPORTUNITIES = [

  {
    date: "2026-12-18",
    title: "China 2027/2028 Government Scholarships",
    what: "Bachelor's and Master's degrees in China, offered through the Government of Guyana.",
    type: "Scholarship",
    link: "https://mps.gov.gy/scholarships/gog/"
  },

  {
    date: "2026-12-22",
    title: "Scotiabank Creative Challenge",
    what: "Illustrators, animators and motion designers: create a Christmas and a New Year greeting. Prizes up to GYD $370,000. Entries close at noon.",
    type: "Competition",
    link: "https://gy.scotiabank.com/personal/the-creative-challenge.html"
  },

  {
    date: "2027-01-09",
    title: "University of Guyana: January intake applications close",
    what: "Apply online for selected programmes starting in Semester 2.",
    type: "Study",
    link: "https://www.uog.edu.gy/apply"
  },

  {
    date: "2027-01-15",
    title: "UNCCD Land Heroes 2027–2028",
    what: "UN recognition and a US$1,000 grant for young people aged 18 to 32 restoring land or fighting drought in their community.",
    type: "Award",
    link: "https://www.unccd.int/issuesland-and-youth/unccd-land-heroes"
  },

  {
    date: "2027-01-31",
    title: "Commonwealth Youth Awards 2027",
    what: "For ages 15 to 29 doing development work for at least a year. Apply yourself or nominate someone.",
    type: "Award",
    link: "https://thecommonwealth.org/news/nominations-2027-commonwealth-youth-awards-open"
  },

  {
    date: "2027-02-19",
    title: "Youth Forum 2027 at the Guyana Energy Conference",
    what: "Free forum in Georgetown for secondary, university and technical students to meet people working in energy and hear about careers.",
    type: "Event",
    link: "https://form.jotform.com/263085895145063"
  },

  {
    date: "2027-02-21",
    title: "Blue Ocean Student Entrepreneur Competition",
    what: "Free online pitch competition for high school students worldwide, alone or in a team of up to five. Cash prizes for each region.",
    type: "Competition",
    link: "https://blueoceancompetition.org/register/"
  },

  {
    date: "2027-03-01",
    title: "SPISE 2027 (Caribbean Science Foundation)",
    what: "Five-week summer science and engineering programme for Caribbean students aged 16 to 17, ending in Barbados. Needs a maths and a science teacher reference.",
    type: "Programme",
    link: "https://caribbeanscience.org/spise-2027/"
  },

  {
    date: "2027-03-11",
    title: "Technovation Challenge 2027: team registration closes",
    what: "Free global competition for students 18 and under: build an app or AI project that solves a problem in your community. Projects are due 5 May.",
    type: "Competition",
    link: "https://technovationchallenge.org/competition/"
  },

  {
    date: "2027-03-27",
    title: "CARIFTA Games 2027, hosted in Guyana",
    what: "The Caribbean's junior track and field championships come to Guyana for the first time, 27 to 29 March at the National Track and Field Centre, Leonora.",
    type: "Event",
    link: "https://nacacathletics.org/?p=9082"
  },

  {
    date: "2027-05-03",
    title: "CSEC and CAPE May–June exams begin",
    what: "The 2027 May–June sitting starts on 3 May. See CXC's timetable for your subjects.",
    type: "Exams",
    link: "https://www.cxc.org/wp-content/uploads/2018/11/Timetable-CSECMay-June2027-FINAL-29Sept2026.pdf"
  }

  // To add one, copy this, remove the // at the start of each line,
  // and put a comma after the block above it:
  // {
  //   date: "2027-02-15",
  //   title: "Name of the opportunity",
  //   what: "One line on what it is and who can apply.",
  //   type: "Scholarship",
  //   link: "https://official-page.example"
  // }

];
