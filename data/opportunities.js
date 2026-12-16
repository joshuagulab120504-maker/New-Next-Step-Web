/* =====================================================================
   OPPORTUNITIES: scholarships, programmes, awards and events for young
   people, shown as a month-by-month list on the Resources page.

   Each opportunity is one { ... } block. Copy one to add another.

   date     The deadline or event date as "YYYY-MM-DD", e.g. "2027-01-31".
            If only the month is known yet, write "YYYY-MM" and add a
            note (see "tbc" below).
   title    Short name, e.g. "Commonwealth Youth Awards 2027"
   what     One line: what it is and who can apply
   type     One of: "Scholarship", "Programme", "Award", "Competition",
            "Event", "Study", "Exams"
   link     The official page (not a blog or news site)
   tbc      Optional. A short note when only the month is known, e.g.
            "2027 dates not announced yet. Last year's deadline was 2 March."

   Past dates disappear from the page on their own the day after, so
   there's no need to delete old entries (but you can).
   Order doesn't matter: the page sorts by date.
   ===================================================================== */

window.OPPORTUNITIES = [

  {
    date: "2026-12-18",
    title: "China 2027/2028 Government Scholarships",
    what: "Bachelor's and Master's degrees in China, offered through the Government of Guyana.",
    type: "Scholarship",
    link: "https://mps.gov.gy/scholarships/gog/"
  },

  {
    date: "2027-01-09",
    title: "University of Guyana: January intake applications close",
    what: "Online applications for programmes starting in Semester 2 (classes begin 25 January).",
    type: "Study",
    link: "https://uog.edu.gy/"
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
    date: "2027-02-16",
    title: "Guyana Future Innovators Challenge 2027 (finals)",
    what: "EY's STEM and AI innovation challenge for Grade 7 to CAPE students. Registration is open now; finals are at the Guyana Energy Conference, 16 to 19 February.",
    type: "Competition",
    link: "https://guyanaenergy.gy/publications"
  },

  {
    date: "2027-03",
    title: "CSEC School-Based Assessments (SBAs) due",
    what: "The Ministry of Education says all 2027 CSEC SBAs must be submitted in March. Ask your school for its exact dates.",
    type: "Exams",
    link: "https://guyanachronicle.com/2026/10/06/sbas-remain-mandatory-for-2027-csec-candidates-education-ministry/",
    tbc: "Your school sets the exact date."
  },

  {
    date: "2027-03",
    title: "SPISE 2027 (Caribbean Science Foundation)",
    what: "Five-week summer science and engineering programme for Caribbean high-school students aged 16 to 18.",
    type: "Programme",
    link: "https://caribbeanscience.org/spise/",
    tbc: "2027 dates not announced yet. Last year's deadline was 2 March."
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
    date: "2027-04",
    title: "Queen's Commonwealth Writing Competition 2027",
    what: "Free writing competition for Commonwealth students aged 18 and under.",
    type: "Competition",
    link: "https://royalcwsociety.org/essay-competition",
    tbc: "2027 dates not announced yet. Last year it ran 4 March to 30 April."
  },

  {
    date: "2027-04",
    title: "ICCR Scholarships to study in India (2027–2028)",
    what: "Government of India scholarships for undergraduate and postgraduate study, applied for online through the A2A portal.",
    type: "Scholarship",
    link: "https://a2ascholarships.iccr.gov.in/",
    tbc: "2027 dates not announced yet. Last year it ran 27 February to mid-April."
  },

  {
    date: "2027-05-03",
    title: "CSEC and CAPE May–June exams begin",
    what: "The 2027 May–June sitting starts on 3 May. See CXC's timetable for your subjects.",
    type: "Exams",
    link: "https://www.cxc.org/wp-content/uploads/2018/11/Timetable-CSECMay-June2027-FINAL-29Sept2026.pdf"
  }

  // {
  //   date: "2027-02-15",
  //   title: "Name of the opportunity",
  //   what: "One line on what it is and who can apply.",
  //   type: "Event",
  //   link: "https://official-website.example"
  // },

];
