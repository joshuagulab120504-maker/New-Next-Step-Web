/* =====================================================================
   SUBJECTS: the CSEC and CAPE subjects on the Subject Explorer page
   (subjects.html). Edit this file to add subjects, reviews and pass rates.

   Each subject is one { ... } block. Copy an existing block to add one.

   name       Subject name as students know it
   level      "CSEC" or "CAPE"
   streams    Which filter buttons it shows under. Use the names in
              STREAMS at the bottom of this file.
   about      One short sentence on what the subject covers
   careers    Careers or areas it helps with (shown as tags)
   pairs      Subjects students often take with it
   next       CSEC only: the CAPE subject it leads to ("" if none)
   passRate   Share of candidates who got Grades I to III, from CXC's
              published results, e.g. { pct: 62, year: 2025, region: "Regional" }.
              Use null until you have the real figure.
   reviews    One line per student review. The page works out every
              average (difficulty, hours, rating) from these, so you
              never type averages by hand.
                difficulty 1 (very easy) to 5 (very hard)
                hours      study hours per week outside class
                rating     1 to 5 stars, "would you recommend it?"
                text       optional advice (keep it kind; no teacher or
                           school names)
                by         optional, e.g. "Sat 2025 · Grade I · Region 4"

   SAMPLE DATA: anything marked  sample: true  is made-up placeholder
   data for testing and shows a "Sample" label on the page. Delete every
   sample: true review and pass rate before launch (search for "sample").
   ===================================================================== */

/* Review form. Paste the Tally link here with {subject} where the
   subject name should go, e.g. "https://tally.so/r/XXXX?subject={subject}".
   Leave it "" to hide the "Review this subject" button. */
window.SUBJECT_REVIEW_FORM = "";

window.SUBJECTS = [
  {
    name: "Mathematics",
    level: "CSEC",
    streams: ["Core"],
    about: "Number, algebra, geometry, statistics and more. A requirement for nearly every programme.",
    careers: ["Needed for almost every career and degree"],
    pairs: ["Additional Mathematics", "Physics"],
    next: "Pure Mathematics or Applied Mathematics",
    passRate: { pct: 46, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 4, hours: 6, rating: 5, text: "Past papers are everything. I did every paper I could find and walked in confident.", by: "Sat 2025 · Grade I", sample: true },
      { difficulty: 4, hours: 4, rating: 3, text: "Don't leave Paper 2 practice for last. The long questions need time management more than brains.", by: "Sat 2025 · Grade II", sample: true },
      { difficulty: 5, hours: 6, rating: 5, sample: true },
      { difficulty: 4, hours: 6, rating: 4, sample: true },
      { difficulty: 2, hours: 6, rating: 4, sample: true },
      { difficulty: 4, hours: 3, rating: 3, sample: true },
      { difficulty: 3, hours: 5, rating: 4, sample: true },
      { difficulty: 4, hours: 6, rating: 3, sample: true },
      { difficulty: 4, hours: 6, rating: 3, sample: true }
    ]
  },
  {
    name: "English A",
    level: "CSEC",
    streams: ["Core"],
    about: "Reading, writing and comprehension. A requirement for nearly every programme.",
    careers: ["Needed for almost every career and degree"],
    pairs: ["English B (Literature)", "Social Studies"],
    next: "Communication Studies",
    passRate: { pct: 68, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 4, hours: 4, rating: 4, text: "Read the question twice. Most people lose marks answering what they wished was asked.", by: "Sat 2025 · Grade I", sample: true },
      { difficulty: 2, hours: 3, rating: 4, sample: true },
      { difficulty: 3, hours: 4, rating: 4, sample: true },
      { difficulty: 3, hours: 2, rating: 4, sample: true },
      { difficulty: 4, hours: 3, rating: 4, sample: true },
      { difficulty: 3, hours: 2, rating: 4, sample: true },
      { difficulty: 4, hours: 1, rating: 4, sample: true },
      { difficulty: 3, hours: 3, rating: 4, sample: true }
    ]
  },
  {
    name: "English B (Literature)",
    level: "CSEC",
    streams: ["Arts"],
    about: "Poetry, prose and drama: reading closely and writing about it.",
    careers: ["Law", "Journalism", "Teaching", "Writing"],
    pairs: ["English A", "Caribbean History"],
    next: "Literatures in English",
    passRate: null,
    reviews: []
  },
  {
    name: "Additional Mathematics",
    level: "CSEC",
    streams: ["Science", "Business"],
    about: "Calculus, advanced algebra and more. Good preparation for CAPE Pure Maths.",
    careers: ["Engineering", "Actuarial Science", "Computer Science", "Economics"],
    pairs: ["Mathematics", "Physics"],
    next: "Pure Mathematics",
    passRate: { pct: 52, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 5, hours: 5, rating: 4, text: "Hardest CSEC I did, and the most worth it. CAPE Pure Maths felt familiar because of it.", by: "Sat 2024 · Grade I", sample: true },
      { difficulty: 5, hours: 8, rating: 3, text: "Only take it if you're comfortable with algebra. It punishes weak basics.", by: "Sat 2025 · Grade III", sample: true },
      { difficulty: 5, hours: 7, rating: 3, sample: true },
      { difficulty: 5, hours: 6, rating: 3, sample: true },
      { difficulty: 4, hours: 6, rating: 3, sample: true },
      { difficulty: 5, hours: 5, rating: 3, sample: true },
      { difficulty: 5, hours: 9, rating: 4, sample: true }
    ]
  },
  {
    name: "Physics",
    level: "CSEC",
    streams: ["Science"],
    about: "Forces, energy, electricity, waves and the physics of everyday things.",
    careers: ["Engineering", "Medicine", "Aviation", "Architecture"],
    pairs: ["Chemistry", "Additional Mathematics"],
    next: "Physics",
    passRate: { pct: 55, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 3, hours: 3, rating: 4, text: "The labs (SBAs) saved my grade. Take them seriously from term one.", by: "Sat 2025 · Grade II", sample: true },
      { difficulty: 4, hours: 5, rating: 4, sample: true },
      { difficulty: 5, hours: 6, rating: 4, sample: true },
      { difficulty: 5, hours: 8, rating: 4, sample: true },
      { difficulty: 5, hours: 7, rating: 3, sample: true },
      { difficulty: 5, hours: 7, rating: 4, sample: true },
      { difficulty: 3, hours: 5, rating: 4, sample: true }
    ]
  },
  {
    name: "Chemistry",
    level: "CSEC",
    streams: ["Science"],
    about: "Atoms, reactions, calculations and organic chemistry.",
    careers: ["Medicine", "Pharmacy", "Petroleum and Mining", "Forensic Science"],
    pairs: ["Biology", "Physics"],
    next: "Chemistry",
    passRate: { pct: 57, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 3, hours: 6, rating: 5, text: "Get mole calculations solid early. Everything else builds on them.", by: "Sat 2024 · Grade I", sample: true },
      { difficulty: 3, hours: 8, rating: 4, sample: true },
      { difficulty: 4, hours: 6, rating: 4, sample: true },
      { difficulty: 4, hours: 7, rating: 3, sample: true },
      { difficulty: 4, hours: 7, rating: 4, sample: true },
      { difficulty: 3, hours: 7, rating: 5, sample: true },
      { difficulty: 4, hours: 4, rating: 4, sample: true }
    ]
  },
  {
    name: "Biology",
    level: "CSEC",
    streams: ["Science"],
    about: "Living things: cells, the human body, plants and ecology.",
    careers: ["Medicine", "Nursing", "Environmental Science", "Agriculture"],
    pairs: ["Chemistry", "Human and Social Biology"],
    next: "Biology",
    passRate: { pct: 62, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 3, hours: 5, rating: 4, text: "It's a writing subject in disguise. Learn to answer in the mark scheme's language.", by: "Sat 2025 · Grade I", sample: true },
      { difficulty: 3, hours: 6, rating: 3, sample: true },
      { difficulty: 3, hours: 6, rating: 5, sample: true },
      { difficulty: 4, hours: 5, rating: 4, sample: true },
      { difficulty: 4, hours: 6, rating: 4, sample: true },
      { difficulty: 4, hours: 6, rating: 4, sample: true },
      { difficulty: 4, hours: 6, rating: 5, sample: true },
      { difficulty: 4, hours: 4, rating: 4, sample: true }
    ]
  },
  {
    name: "Human and Social Biology",
    level: "CSEC",
    streams: ["Science"],
    about: "The human body and health, and how they connect to society.",
    careers: ["Nursing", "Public Health", "Physiotherapy", "Teaching"],
    pairs: ["Biology", "Social Studies"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Integrated Science",
    level: "CSEC",
    streams: ["Science", "Technical"],
    about: "A mix of biology, chemistry and physics in one subject.",
    careers: ["Health and Nursing", "Agriculture", "Technical trades"],
    pairs: ["Agricultural Science", "Social Studies"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Agricultural Science",
    level: "CSEC",
    streams: ["Science", "Technical"],
    about: "Crops, livestock, soils and running a farm as a business.",
    careers: ["Agriculture", "Agribusiness", "Environmental Science", "Veterinary Science"],
    pairs: ["Biology", "Chemistry"],
    next: "Agricultural Science",
    passRate: null,
    reviews: []
  },
  {
    name: "Information Technology",
    level: "CSEC",
    streams: ["Science", "Business"],
    about: "Computers, problem-solving, spreadsheets, databases and programming.",
    careers: ["Software Development", "Data Analysis", "Networking", "Cybersecurity"],
    pairs: ["Mathematics", "Physics"],
    next: "Computer Science or Information Technology",
    passRate: { pct: 74, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 3, hours: 4, rating: 5, text: "Start the SBA the week it's assigned. The theory paper is the easy part.", by: "Sat 2025 · Grade I", sample: true },
      { difficulty: 3, hours: 5, rating: 3, sample: true },
      { difficulty: 2, hours: 3, rating: 5, sample: true },
      { difficulty: 3, hours: 3, rating: 5, sample: true },
      { difficulty: 3, hours: 3, rating: 5, sample: true },
      { difficulty: 3, hours: 3, rating: 4, sample: true },
      { difficulty: 2, hours: 3, rating: 2, sample: true }
    ]
  },
  {
    name: "Principles of Business",
    level: "CSEC",
    streams: ["Business"],
    about: "How businesses are started, run, marketed and financed.",
    careers: ["Entrepreneurship", "Banking", "Marketing", "Management"],
    pairs: ["Principles of Accounts", "Economics"],
    next: "Management of Business",
    passRate: { pct: 71, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 2, hours: 5, rating: 4, text: "Use real examples in every answer. Local businesses work well.", by: "Sat 2024 · Grade I", sample: true },
      { difficulty: 3, hours: 5, rating: 5, sample: true },
      { difficulty: 4, hours: 1, rating: 4, sample: true },
      { difficulty: 2, hours: 4, rating: 5, sample: true },
      { difficulty: 1, hours: 5, rating: 3, sample: true },
      { difficulty: 3, hours: 2, rating: 4, sample: true }
    ]
  },
  {
    name: "Principles of Accounts",
    level: "CSEC",
    streams: ["Business"],
    about: "Recording, summarising and reporting a business's money.",
    careers: ["Accounting", "Auditing", "Banking", "Finance"],
    pairs: ["Principles of Business", "Economics"],
    next: "Accounting",
    passRate: { pct: 60, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 4, hours: 4, rating: 4, text: "It's practice, not reading. Do ledgers until they're boring.", by: "Sat 2025 · Grade II", sample: true },
      { difficulty: 4, hours: 5, rating: 4, sample: true },
      { difficulty: 5, hours: 6, rating: 4, sample: true },
      { difficulty: 5, hours: 3, rating: 5, sample: true },
      { difficulty: 3, hours: 5, rating: 4, sample: true },
      { difficulty: 4, hours: 5, rating: 3, sample: true }
    ]
  },
  {
    name: "Economics",
    level: "CSEC",
    streams: ["Business", "Arts"],
    about: "How people, businesses and countries make choices about scarce resources.",
    careers: ["Economics", "Policy and Government", "Banking", "Oil and Gas"],
    pairs: ["Principles of Business", "Mathematics"],
    next: "Economics",
    passRate: { pct: 63, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 2, hours: 5, rating: 4, text: "Draw the diagram even when they don't ask. It organises your answer.", by: "Sat 2024 · Grade I", sample: true },
      { difficulty: 2, hours: 2, rating: 5, sample: true },
      { difficulty: 4, hours: 6, rating: 3, sample: true },
      { difficulty: 3, hours: 3, rating: 4, sample: true },
      { difficulty: 5, hours: 3, rating: 5, sample: true }
    ]
  },
  {
    name: "Office Administration",
    level: "CSEC",
    streams: ["Business"],
    about: "How offices run: records, communication, meetings and customer service.",
    careers: ["Administration", "Human Resources", "Customer Service"],
    pairs: ["Principles of Business", "EDPM"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "EDPM",
    level: "CSEC",
    streams: ["Business"],
    about: "Electronic Document Preparation and Management: producing professional documents.",
    careers: ["Administration", "Secretarial work", "Data Entry"],
    pairs: ["Office Administration", "Information Technology"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Social Studies",
    level: "CSEC",
    streams: ["Arts", "Business"],
    about: "Family, society, government and development in the Caribbean.",
    careers: ["Social Work", "Teaching", "Public Service", "Law"],
    pairs: ["Geography", "Caribbean History"],
    next: "Sociology",
    passRate: null,
    reviews: []
  },
  {
    name: "Geography",
    level: "CSEC",
    streams: ["Science", "Arts"],
    about: "Landscapes, climate, maps and how people use the land.",
    careers: ["Environmental Science", "Urban Planning", "Mining", "Tourism"],
    pairs: ["Biology", "Economics"],
    next: "Geography",
    passRate: { pct: 65, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 4, hours: 4, rating: 4, text: "Map work is free marks if you practise it. Most people don't.", by: "Sat 2025 · Grade II", sample: true },
      { difficulty: 4, hours: 4, rating: 3, sample: true },
      { difficulty: 3, hours: 4, rating: 5, sample: true },
      { difficulty: 2, hours: 5, rating: 5, sample: true },
      { difficulty: 4, hours: 4, rating: 3, sample: true }
    ]
  },
  {
    name: "Caribbean History",
    level: "CSEC",
    streams: ["Arts"],
    about: "The history of the Caribbean, from Indigenous peoples to independence.",
    careers: ["Law", "Journalism", "Teaching", "Diplomacy"],
    pairs: ["English B (Literature)", "Social Studies"],
    next: "History",
    passRate: null,
    reviews: []
  },
  {
    name: "Spanish",
    level: "CSEC",
    streams: ["Arts", "Business"],
    about: "Speaking, listening, reading and writing in Spanish.",
    careers: ["Diplomacy", "Translation", "Tourism", "Regional business"],
    pairs: ["English A", "French"],
    next: "Spanish",
    passRate: { pct: 58, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 4, hours: 5, rating: 4, text: "The oral exam is won months early. Find a practice partner, even on WhatsApp.", by: "Sat 2024 · Grade I", sample: true },
      { difficulty: 5, hours: 4, rating: 2, sample: true },
      { difficulty: 3, hours: 2, rating: 4, sample: true },
      { difficulty: 4, hours: 4, rating: 4, sample: true }
    ]
  },
  {
    name: "French",
    level: "CSEC",
    streams: ["Arts", "Business"],
    about: "Speaking, listening, reading and writing in French.",
    careers: ["Diplomacy", "Translation", "Tourism"],
    pairs: ["Spanish", "English A"],
    next: "French",
    passRate: null,
    reviews: []
  },
  {
    name: "Visual Arts",
    level: "CSEC",
    streams: ["Arts"],
    about: "Drawing, painting, design and a portfolio of your own work.",
    careers: ["Graphic Design", "Architecture", "Fashion", "Animation"],
    pairs: ["English B (Literature)", "Technical Drawing"],
    next: "Art and Design",
    passRate: null,
    reviews: []
  },
  {
    name: "Music",
    level: "CSEC",
    streams: ["Arts"],
    about: "Performing, composing and listening to music.",
    careers: ["Music", "Teaching", "Media Production"],
    pairs: ["Theatre Arts", "English B (Literature)"],
    next: "Performing Arts",
    passRate: null,
    reviews: []
  },
  {
    name: "Theatre Arts",
    level: "CSEC",
    streams: ["Arts"],
    about: "Acting, stagecraft and producing performances.",
    careers: ["Acting", "Media Production", "Teaching", "Events"],
    pairs: ["Music", "English B (Literature)"],
    next: "Performing Arts",
    passRate: null,
    reviews: []
  },
  {
    name: "Physical Education and Sport",
    level: "CSEC",
    streams: ["Arts", "Technical"],
    about: "Sport performance, fitness, anatomy and coaching, in theory and in practice.",
    careers: ["Sports Science", "Coaching", "Physiotherapy", "Teaching"],
    pairs: ["Biology", "Human and Social Biology"],
    next: "Physical Education and Sport",
    passRate: null,
    reviews: []
  },
  {
    name: "Technical Drawing",
    level: "CSEC",
    streams: ["Technical"],
    about: "Precise drawings of objects and buildings, by hand and on computer.",
    careers: ["Architecture", "Engineering", "Drafting", "Construction"],
    pairs: ["Mathematics", "Physics"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Industrial Technology",
    level: "CSEC",
    streams: ["Technical"],
    about: "Building, Electrical or Mechanical Engineering Technology.",
    careers: ["Building and Construction", "Electrical work", "Mechanical trades"],
    pairs: ["Technical Drawing", "Physics"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Food, Nutrition and Health",
    level: "CSEC",
    streams: ["Technical", "Science"],
    about: "Food science, nutrition, health and food preparation.",
    careers: ["Nutrition and Dietetics", "Culinary Arts", "Hospitality"],
    pairs: ["Biology", "Human and Social Biology"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Religious Education",
    level: "CSEC",
    streams: ["Arts"],
    about: "World religions and the questions they raise.",
    careers: ["Teaching", "Counselling", "Social Work"],
    pairs: ["Social Studies", "English B (Literature)"],
    next: "",
    passRate: null,
    reviews: []
  },
  {
    name: "Communication Studies",
    level: "CAPE",
    streams: ["Core"],
    about: "Language, communication and research. A single unit taken by most CAPE students.",
    careers: ["Needed for most UG and UWI degrees"],
    pairs: ["Caribbean Studies"],
    passRate: { pct: 78, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 3, hours: 3, rating: 5, text: "Your portfolio theme decides your year. Pick something you can research locally.", by: "Sat 2025 · Grade I", sample: true },
      { difficulty: 3, hours: 5, rating: 5, sample: true },
      { difficulty: 4, hours: 2, rating: 5, sample: true },
      { difficulty: 1, hours: 2, rating: 3, sample: true },
      { difficulty: 4, hours: 2, rating: 4, sample: true },
      { difficulty: 3, hours: 3, rating: 4, sample: true }
    ]
  },
  {
    name: "Caribbean Studies",
    level: "CAPE",
    streams: ["Core"],
    about: "Caribbean society, culture and development, with a research project.",
    careers: ["Needed for many UG and UWI degrees"],
    pairs: ["Communication Studies"],
    passRate: null,
    reviews: []
  },
  {
    name: "Pure Mathematics",
    level: "CAPE",
    streams: ["Science", "Business"],
    about: "Calculus, algebra and more, a big step up from CSEC.",
    careers: ["Engineering", "Computer Science", "Actuarial Science", "Economics"],
    pairs: ["Physics", "Applied Mathematics"],
    passRate: { pct: 49, year: 2025, region: "Regional", sample: true },
    reviews: [
      { difficulty: 5, hours: 10, rating: 3, text: "The jump from CSEC Maths is real. Add Maths students had a head start.", by: "Sat 2025 · Grade II", sample: true },
      { difficulty: 5, hours: 10, rating: 3, sample: true },
      { difficulty: 4, hours: 8, rating: 4, sample: true },
      { difficulty: 3, hours: 8, rating: 4, sample: true },
      { difficulty: 5, hours: 8, rating: 4, sample: true }
    ]
  },
  {
    name: "Applied Mathematics",
    level: "CAPE",
    streams: ["Science", "Business"],
    about: "Statistics, probability and mathematical modelling.",
    careers: ["Statistics", "Data Science", "Engineering", "Finance"],
    pairs: ["Pure Mathematics", "Economics"],
    passRate: null,
    reviews: []
  },
  {
    name: "Physics",
    level: "CAPE",
    streams: ["Science"],
    about: "Mechanics, waves, electricity and modern physics in depth.",
    careers: ["Engineering", "Medicine", "Aviation"],
    pairs: ["Pure Mathematics", "Chemistry"],
    passRate: null,
    reviews: []
  },
  {
    name: "Chemistry",
    level: "CAPE",
    streams: ["Science"],
    about: "Physical, organic and inorganic chemistry in depth.",
    careers: ["Medicine", "Pharmacy", "Petroleum Engineering", "Forensic Science"],
    pairs: ["Biology", "Physics"],
    passRate: null,
    reviews: []
  },
  {
    name: "Biology",
    level: "CAPE",
    streams: ["Science"],
    about: "Biochemistry, genetics, physiology and ecology in depth.",
    careers: ["Medicine", "Nursing", "Biotechnology", "Environmental Science"],
    pairs: ["Chemistry", "Environmental Science"],
    passRate: null,
    reviews: []
  },
  {
    name: "Environmental Science",
    level: "CAPE",
    streams: ["Science"],
    about: "Ecosystems, natural resources, pollution and sustainable development.",
    careers: ["Environmental Science", "Climate and Energy", "Agriculture"],
    pairs: ["Biology", "Geography"],
    passRate: null,
    reviews: []
  },
  {
    name: "Computer Science",
    level: "CAPE",
    streams: ["Science"],
    about: "Programming, algorithms, computer systems and software design.",
    careers: ["Software Development", "Cybersecurity", "Data Science"],
    pairs: ["Pure Mathematics", "Information Technology"],
    passRate: null,
    reviews: []
  },
  {
    name: "Information Technology",
    level: "CAPE",
    streams: ["Science", "Business"],
    about: "Information systems, IT in society and applying technology to problems.",
    careers: ["IT Support", "Networking", "Business Systems"],
    pairs: ["Computer Science", "Management of Business"],
    passRate: null,
    reviews: []
  },
  {
    name: "Digital Media",
    level: "CAPE",
    streams: ["Arts", "Technical"],
    about: "Creating digital content: graphics, video, audio and the web.",
    careers: ["Content Creation", "Marketing", "Film and Video", "Graphic Design"],
    pairs: ["Art and Design", "Information Technology"],
    passRate: null,
    reviews: []
  },
  {
    name: "Economics",
    level: "CAPE",
    streams: ["Business", "Arts"],
    about: "Micro and macroeconomics in depth, with Caribbean examples.",
    careers: ["Economics", "Policy and Government", "Banking", "Finance"],
    pairs: ["Management of Business", "Accounting"],
    passRate: null,
    reviews: []
  },
  {
    name: "Accounting",
    level: "CAPE",
    streams: ["Business"],
    about: "Financial and cost accounting, a strong start toward ACCA or an accounting degree.",
    careers: ["Accounting", "Auditing", "Finance"],
    pairs: ["Management of Business", "Economics"],
    passRate: null,
    reviews: []
  },
  {
    name: "Management of Business",
    level: "CAPE",
    streams: ["Business"],
    about: "Management, marketing, finance and operations of a business.",
    careers: ["Management", "Marketing", "Entrepreneurship", "Human Resources"],
    pairs: ["Accounting", "Economics"],
    passRate: null,
    reviews: []
  },
  {
    name: "Entrepreneurship",
    level: "CAPE",
    streams: ["Business"],
    about: "Starting and growing a venture, including a business project.",
    careers: ["Entrepreneurship", "Business Development"],
    pairs: ["Management of Business", "Digital Media"],
    passRate: null,
    reviews: []
  },
  {
    name: "Tourism",
    level: "CAPE",
    streams: ["Business"],
    about: "The tourism industry and how it develops in the Caribbean.",
    careers: ["Tourism", "Hospitality", "Events"],
    pairs: ["Geography", "Management of Business"],
    passRate: null,
    reviews: []
  },
  {
    name: "Sociology",
    level: "CAPE",
    streams: ["Arts"],
    about: "How society works: family, education, religion, inequality and research.",
    careers: ["Social Work", "Psychology", "Public Policy", "Law"],
    pairs: ["Law", "Caribbean Studies"],
    passRate: null,
    reviews: []
  },
  {
    name: "Law",
    level: "CAPE",
    streams: ["Arts"],
    about: "Caribbean legal systems, criminal law, contract and tort.",
    careers: ["Law", "Policing", "Public Service"],
    pairs: ["Sociology", "Literatures in English"],
    passRate: null,
    reviews: []
  },
  {
    name: "History",
    level: "CAPE",
    streams: ["Arts"],
    about: "Caribbean and Atlantic history in depth.",
    careers: ["Law", "Teaching", "Diplomacy", "Journalism"],
    pairs: ["Literatures in English", "Sociology"],
    passRate: null,
    reviews: []
  },
  {
    name: "Literatures in English",
    level: "CAPE",
    streams: ["Arts"],
    about: "Drama, poetry and prose, read and written about in depth.",
    careers: ["Law", "Journalism", "Teaching", "Writing"],
    pairs: ["History", "Communication Studies"],
    passRate: null,
    reviews: []
  },
  {
    name: "Geography",
    level: "CAPE",
    streams: ["Science", "Arts"],
    about: "Physical and human geography in depth, with fieldwork.",
    careers: ["Urban Planning", "Environmental Science", "Mining", "Disaster Management"],
    pairs: ["Environmental Science", "Economics"],
    passRate: null,
    reviews: []
  },
  {
    name: "Spanish",
    level: "CAPE",
    streams: ["Arts", "Business"],
    about: "Advanced Spanish, including literature and culture.",
    careers: ["Diplomacy", "Translation", "International Business"],
    pairs: ["French", "Literatures in English"],
    passRate: null,
    reviews: []
  },
  {
    name: "Art and Design",
    level: "CAPE",
    streams: ["Arts"],
    about: "Studio practice and art history, with a major portfolio.",
    careers: ["Graphic Design", "Architecture", "Fashion", "Animation"],
    pairs: ["Digital Media", "Literatures in English"],
    passRate: null,
    reviews: []
  },
  {
    name: "Physical Education and Sport",
    level: "CAPE",
    streams: ["Arts", "Technical"],
    about: "Sport science, coaching and the business of sport.",
    careers: ["Sports Science", "Coaching", "Physiotherapy"],
    pairs: ["Biology", "Sociology"],
    passRate: null,
    reviews: []
  }
];

/* Filter buttons on the page, in this order */
window.STREAMS = ["Core", "Science", "Business", "Arts", "Technical"];
