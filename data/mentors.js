/* =====================================================================
   MENTORS: edit this file to add, remove or update mentors.
   The team keeps the tags in the "Next Step mentor tags" Sheet; copy
   changes from there into this file.

   Each mentor is one { ... } block. Copy an existing block to add someone.

   name       Full name as it should appear
   school     School / university / workplace
   field      Their area (shown under the name)
   badge      Optional small gold tag on the photo, e.g. "Founder"
   help       Topics they help with, by id, from MENTOR_TOPICS at the bottom.
              Used by "Ask a question" and the Mentors page filter.
   area       Fields they can speak to, by id, from MENTOR_AREAS at the
              bottom. Can be empty: []. Mentors with the CSEC/CAPE topic
              also get "csec" and/or "cape" here, and study abroad mentors
              get where they studied: "usa", "canada", "uk", "caribbean".
   highlights Achievements, one per line, most impressive first
   photo      Path to their photo. Put the image in the /photos folder
              (square-ish, at least 400px wide, .jpg). Leave "" and the
              card shows their initials instead.
   email, instagram, linkedin   Optional.
   whatsapp   Optional. The mentor's own WhatsApp number with the country
              code, digits only, e.g. "5926001234" (+592) or "14165551234"
              (+1). Only add it if the mentor agreed: it is public.
   Every "Contact" button opens the mentor form set as mentorForm at the
   top of js/site.js. After the form, the button goes to the mentor's own
   WhatsApp if they have a number here, otherwise to the team's chat.
   ===================================================================== */

window.MENTORS = [
  {
    name: "Joshua Gulab",
    school: "Stanford University, USA",
    field: "Economics",
    badge: "Founder",
    help: ["subjects", "abroad", "youth"],
    area: ["business", "csec", "cape", "usa"],
    highlights: [
      "Guyana's Presidential Scholarship",
      "Queen's College Valedictorian 2023",
      "Caribbean's Second Most Outstanding Performer at CAPE Overall 2023",
      "US Youth Ambassadors Program 2022"
    ],
    photo: "photos/joshua-gulab.jpg",
    email: "", instagram: "", linkedin: "",
    whatsapp: "5926304768"
  },
  {
    name: "Aniyah Couchman",
    school: "Stanford University, USA",
    field: "Electrical Engineering",
    badge: "Co-founder",
    help: ["subjects", "abroad", "youth"],
    area: ["engineering", "csec", "cape", "usa"],
    highlights: [
      "Guyana's Presidential Scholarship",
      "Caribbean's Most Outstanding Performer at CAPE Overall 2024",
      "Caribbean's Top Natural Sciences Student 2024",
      "FIDE Chess Lead School Instructor & 3x National Chess Team Member"
    ],
    photo: "photos/aniyah-couchman.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Arav Arjoon",
    school: "Princeton University, USA",
    field: "Finance",
    help: ["abroad", "career", "jobs"],
    area: ["business", "usa"],
    highlights: [
      "Princeton Graduate, Magna Cum Laude",
      "Full-ride scholarship via QuestBridge",
      "Incoming investment banking analyst at a global finance firm",
      "Scored 1500+ on the SAT",
      "Experienced in networking and resume building"
    ],
    photo: "photos/arav-arjoon.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Alisande Jaiserrisingh",
    school: "Northwestern University, USA",
    field: "",
    help: ["subjects", "abroad", "youth"],
    area: ["business", "csec", "usa"],
    highlights: [
      "School of the Nations Guyana Valedictorian 2025",
      "Captain of Guyana's U17 Female National Basketball Team 2022–2023",
      "British High Commissioner for the Day 2023"
    ],
    photo: "photos/alisande-jaiserrisingh.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Dave Chowtie",
    school: "Queen's College",
    field: "CSEC",
    help: ["subjects"],
    area: ["csec", "cape"],
    highlights: [
      "Guyana's Presidential Scholar",
      "Caribbean's Most Outstanding Performer at CSEC Overall 2024",
      "Caribbean's Top Humanities Student 2024",
      "Founder of the MAPS summer program for STEM",
      "CSEC Mathematics Tutor"
    ],
    photo: "photos/dave-chowtie.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Arthur Roberts",
    school: "MIT, USA",
    field: "CAPE",
    help: ["subjects", "abroad", "youth"],
    area: ["engineering", "csec", "cape", "usa"],
    highlights: [
      "Queen's College Valedictorian 2025",
      "Students Program for Innovation in Science and Engineering (SPISE) 2024",
      "International Debater"
    ],
    photo: "photos/arthur-roberts.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Athea Allicock",
    school: "Oakwood University, USA",
    field: "CAPE",
    help: ["subjects", "abroad", "youth"],
    area: ["csec", "cape", "usa"],
    highlights: [
      "Mathematics International Olympiad",
      "Guyana's Youth Parliament Participant & Mentor",
      "CSEC Mathematics Tutor",
      "International Debater"
    ],
    photo: "photos/athea-allicock.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Reginald Brown",
    school: "University of Guyana",
    field: "",
    help: ["subjects", "ug", "youth"],
    area: ["law", "csec"],
    highlights: [
      "Guyana's Youth Parliament Mentor",
      "Guyana's Work-Study Programs",
      "Saint Stanislaus College Model United Nations",
      "Harvard National Model United Nations Delegate (Panama 2025)",
      "Founder of LevelUp Academy for CSEC online learning"
    ],
    photo: "photos/reginald-brown.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Anya Loaknauth",
    school: "Western University, Canada",
    field: "",
    help: ["subjects", "abroad"],
    area: ["csec", "canada"],
    highlights: [
      "Marian Academy",
      "GCC Field Hockey 2023–2025",
      "Mashramani 2024 Calypso Winner",
      "Volunteer for children with disabilities, Windsor Essex Catholic District School Board"
    ],
    photo: "photos/anya-loaknauth.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Riley Nurse",
    school: "University of Toronto, Canada",
    field: "Rotman Commerce (Finance & Economics)",
    help: ["subjects", "abroad", "jobs"],
    area: ["business", "csec", "cape", "canada"],
    highlights: [
      "UofT International Scholar Award",
      "UofT Dean's List Scholar",
      "A CAPE 2023 Top Performer"
    ],
    photo: "photos/riley-nurse.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Kayla Barrow",
    school: "Brooklyn College, USA",
    field: "Business Administration",
    help: ["abroad", "career"],
    area: ["business", "usa"],
    highlights: [
      "MLC Top 10 Graduate",
      "Spirit of Brooklyn Scholarship",
      "Brooklyn College Dean's List Scholar",
      "Peer Mentor"
    ],
    photo: "photos/kayla-barrow.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Sean Pemberton",
    school: "University of St Andrews, Scotland / University of Guyana",
    field: "Economics",
    help: ["ug", "abroad", "career", "jobs"],
    area: ["business", "uk"],
    highlights: [
      "Lecturer, Department of Economics, University of Guyana",
      "Valedictorian, University of Guyana & Faculty of Social Sciences 2022",
      "Professor Lloyd Blenman Prize for Academic Leadership & Excellence in Economics",
      "Rhodes Commonwealth Caribbean Finalist 2023"
    ],
    photo: "photos/sean-pemberton.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Trisha Heeralall",
    school: "University of Guyana",
    field: "Business",
    help: ["subjects", "ug", "career", "jobs"],
    area: ["business", "csec"],
    highlights: [
      "Business Development Executive, British Chamber of Commerce (BritCham) Guyana",
      "University of Guyana BSc Management (Distinction)",
      "Queen's College Best Business Student 2018",
      "CXC Regional Merit List 2018"
    ],
    photo: "photos/trisha-heeralall.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Delecia Charles",
    school: "Carnegie School of Home Economics",
    field: "Catering & Hospitality",
    help: ["ug", "career", "jobs"],
    area: ["trades"],
    highlights: [
      "Diploma in Catering and Hospitality",
      "Best Youth Culinary Talent (YOCUTA Guyana) Graduate 2024",
      "Pre Commis Chef Certificate, WorldChefs Academy",
      "Certificate in Sustainability Education for Culinary Professionals, WorldChefs Academy"
    ],
    photo: "photos/delecia-charles.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Jeremey Singh, MD",
    school: "St. George's University School of Medicine, Grenada",
    field: "Medicine",
    help: ["abroad", "career", "jobs"],
    area: ["medicine", "caribbean"],
    highlights: [
      "Resident Doctor in Internal Medicine (Queens, NY)",
      "St. George's University School of Medicine Class of 2025",
      "Member of the American College of Physicians (ACP)"
    ],
    photo: "photos/jeremey-singh.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Joshua Singh",
    school: "University of Guyana",
    field: "Medicine",
    help: ["subjects", "ug"],
    area: ["medicine", "csec", "cape"],
    highlights: [
      "Second-year medical student, University of Guyana",
      "Valedictorian, El Dorado East Secondary (Trinidad)",
      "The Bishops' High School, CAPE 2024",
      "CSEC Mathematics Tutor",
      "Benhab Foundation Volunteer 2024"
    ],
    photo: "photos/joshua-singh.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Vinaya Chatterdeo",
    school: "Stony Brook University, USA / University of Guyana",
    field: "Medical Sciences",
    help: ["subjects", "ug", "abroad"],
    area: ["medicine", "csec", "cape", "usa"],
    highlights: [
      "UG College of Medical Sciences Dean's List",
      "A CSEC 2021 Top Performer",
      "ABRSM-certified Pianist and Violinist"
    ],
    photo: "photos/vinaya-chatterdeo.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Shelby Williams",
    school: "Guyana School of Agriculture/ University of the West Indies",
    field: "Animal Health & Veterinary Public Health",
    help: ["ug", "abroad", "youth"],
    area: ["medicine", "caribbean"],
    highlights: [
      "Best Overall Student, Animal Health and Veterinary Public Health (GSA)",
      "Gold Medal Prize, GSA",
      "Best Student in Pharmacology, GSA",
      "Guyana's Youth Parliamentarian"
    ],
    photo: "photos/shelby-williams.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Korphiena Stephen",
    school: "Purdue University, USA",
    field: "Biomedical Engineering",
    help: ["subjects", "abroad"],
    area: ["engineering", "csec", "cape", "usa"],
    highlights: [
      "Valedictorian of The Bishops' High School 2022",
      "Best final-year CAPE student in Biology 2024",
      "Student Supervisor, Purdue University Culinary and Dining Services",
      "Recipient of the NBSE Fall Scholarship"
    ],
    photo: "photos/korphiena-stephen.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Rebekah Seepersaud",
    school: "University of Guyana",
    field: "Civil Engineering",
    help: ["subjects", "ug", "career"],
    area: ["engineering", "csec"],
    highlights: [
      "A.Sc. in Civil Engineering (2024)",
      "B.Sc. in Civil Engineering with Environmental Engineering (2026)",
      "Best Capstone Project, Associate of Science (Civil Engineering) 2023–2024",
      "Teacher at Student Hub"
    ],
    photo: "photos/rebekah-seepersaud.jpg",
    email: "", instagram: "", linkedin: "",
    whatsapp: "5926771183"
  },
  {
    name: "Rea Harris",
    school: "University of Guyana / Hugh Wooding Law School / University of Edinburgh",
    field: "Attorney-at-Law",
    help: ["ug", "abroad", "career", "jobs"],
    area: ["law", "uk", "caribbean"],
    highlights: [
      "Attorney-at-Law",
      "Valedictorian of the Hugh Wooding Law School 2023",
      "Best Graduating Law Student, University of Guyana 2021",
      "Master of Laws, University of Edinburgh (Merit)"
    ],
    photo: "photos/rea-harris.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Aaron St. Hill",
    school: "University of Guyana",
    field: "Law",
    help: ["subjects", "ug", "youth"],
    area: ["law", "csec", "cape"],
    highlights: [
      "University of Guyana Law",
      "The Bishops' High School Head Prefect and Student Council Founder",
      "Guyana's Youth Parliamentarian and Mentor",
      "Young Influencer, Ministry of Human Services and Social Security",
      "Member, Caribbean Foundation for Peace, Rights & Economic Progress"
    ],
    photo: "photos/aaron-st-hill.jpg",
    email: "", instagram: "", linkedin: "",
    whatsapp: "5926257531"
  },
  {
    name: "Akeriah Hinds",
    school: "University of Guyana",
    field: "Law",
    help: ["subjects", "ug", "youth"],
    area: ["law", "csec", "cape"],
    highlights: [
      "University of Guyana Law",
      "\"Girls, Assemble!\" Parliamentarian 2025",
      "Guyana's Youth Parliamentarian",
      "Youth Ambassador with the Breadfruit Collective",
      "Top 10, British High Commissioner for a Day"
    ],
    photo: "photos/akeriah-hinds.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Breanne Boucher",
    school: "Hugh Wooding Law School, Trinidad and Tobago",
    field: "Law",
    help: ["subjects", "ug"],
    area: ["law", "csec", "cape"],
    highlights: [
      "University of Guyana Law",
      "Queen's College 2023",
      "\"Girls, Assemble!\" Parliamentarian 2023"
    ],
    photo: "photos/breanne-boucher.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Theresa Nacimento",
    school: "Hugh Wooding Law School, Trinidad and Tobago",
    field: "Law",
    help: ["subjects", "ug"],
    area: ["law", "csec", "cape"],
    highlights: [
      "University of Guyana Law",
      "Queen's College 2023",
      "\"Girls, Assemble!\" Parliamentarian 2023",
      "Volunteer at the Benab Foundation 2023"
    ],
    photo: "photos/theresa-nacimento.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Akeelah Andrew",
    school: "University of Guyana",
    field: "Youth leadership & STEM",
    help: ["ug", "youth"],
    area: ["business"],
    highlights: [
      "United States Youth Ambassadors Program",
      "STEM Guyana"
    ],
    photo: "photos/akeelah-andrew.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Irshaad Ali",
    school: "University of Guyana",
    field: "Petroleum Engineering",
    help: ["ug", "career"],
    area: ["engineering"],
    highlights: [],
    photo: "",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Laurianne Lewis",
    school: "University of Guyana",
    field: "",
    help: ["ug", "career", "jobs"],
    area: ["medicine"],
    highlights: [],
    photo: "photos/laurianne-lewis.jpg",
    email: "", instagram: "", linkedin: ""
  },
  {
    name: "Shaniah Cantebury",
    school: "Johns Hopkins University, USA",
    field: "",
    help: ["abroad", "jobs"],
    area: ["medicine", "usa"],
    highlights: [],
    photo: "photos/shaniah-cantebury.jpg",
    email: "", instagram: "", linkedin: ""
  }
];

/* Topics: step 1 of "Ask a question" and the Mentors page filter.
   label = full name, short = how it shows on mentor cards. */
window.MENTOR_TOPICS = [
  { id: "subjects", label: "CSEC/CAPE subjects & exams", short: "CSEC & CAPE", desc: "Choosing subjects, study tips, dealing with results and resits", step2: "CSEC or CAPE?", areaWord: "Exam", splitFilter: true },
  { id: "ug", label: "University in Guyana", short: "UG & local", desc: "Entry requirements for UG and other local institutions" },
  { id: "abroad", label: "Studying abroad & scholarships", short: "Study abroad", desc: "Applying to universities abroad and paying for it", step2: "Where do you want to study?", areaWord: "Studying in" },
  { id: "career", label: "Choosing a career", short: "Careers", desc: "What can I do with my subjects? What jobs suit me?" },
  { id: "jobs", label: "Jobs, CVs & internships", short: "Jobs & CVs", desc: "First jobs, interviews and work experience" },
  { id: "youth", label: "Youth programmes & leadership", short: "Youth programmes", desc: "Competitions, volunteering and programmes" }
];

/* Areas: the optional step 2 of "Ask a question", and the Mentors page filter.
   An area with no mentor is hidden on the site. */
window.MENTOR_AREAS = [
  { id: "medicine", label: "Medicine & science" },
  { id: "engineering", label: "Engineering & tech" },
  { id: "business", label: "Business" },
  { id: "law", label: "Law" },
  { id: "arts", label: "Arts & media" },
  { id: "trades", label: "Trades & TVET" },
  /* Only for the CSEC/CAPE topic: its step 2 asks which exam */
  { id: "csec", label: "CSEC (5th form)", topic: "subjects" },
  { id: "cape", label: "CAPE (6th form)", topic: "subjects" },
  /* Only for the study abroad topic: its step 2 asks where */
  { id: "usa", label: "USA", topic: "abroad" },
  { id: "canada", label: "Canada", topic: "abroad" },
  { id: "uk", label: "UK", topic: "abroad" },
  { id: "caribbean", label: "Caribbean (UWI & more)", topic: "abroad" }
];
