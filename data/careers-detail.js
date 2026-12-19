/* Next Step Guyana: career guide, detailed edition (pilot batch).
   One entry per career id in data/navi.js. Each stop has:
     short  = one line shown when the stop is closed (overview)
     detail = full paragraph with links shown when it is open
   Only facts with a source go in. Checked dates are per career. */
window.NAVI_DETAIL = {
  meta: { edition: "2.0 pilot", checked: "19 December 2026",
    whatCredit: "Job descriptions are adapted from O*NET 30.3 by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), used under the CC BY 4.0 licence. Changes: shortened, and US-specific wording removed.",
    correctionForm: "https://forms.gle/9TUT36DHD6t8ngKa7" },
  general: [
    "UG tuition is free for Guyanese students from 1 January 2025, and free tuition also covers the government technical institutes. Source: <a href=\"https://uog.edu.gy/node/2194\" target=\"_blank\" rel=\"noopener\">University of Guyana</a>, <a href=\"https://guyanatimesgy.com/?p=372988\" target=\"_blank\" rel=\"noopener\">Guyana Times</a>.",
    "Most UG degrees start from five CSEC passes (Grades I–III) including English, plus the subjects the programme needs. Students still waiting on results are told to apply anyway. Source: <a href=\"https://registry.uog.edu.gy/node/24\" target=\"_blank\" rel=\"noopener\">UG general entry requirements</a>.",
    "If your school doesn't offer a CSEC subject you need, the Guyana Digital School takes Form 4 and Form 5 students online. Source: <a href=\"https://www.digitalschool.moe.edu.gy/courses\" target=\"_blank\" rel=\"noopener\">Guyana Digital School</a>."
  ],
  careers: {

    "career-nurse-midwife": {
      what: "Assess patient health problems and needs, develop and implement nursing care plans, and maintain medical records. Give nursing care to ill, injured, recovering or disabled patients. May advise patients on keeping healthy and preventing disease.",
      whatSrc: { onet: "29-1141.00", title: "Registered Nurses" },
      where: "Public hospitals and health centres across all regions (Ministry of Health and regional health authorities), private hospitals, and later teaching, public-health or specialist roles.",
      pay: "The government raised staff nurses' minimum salary to $169,438 a month in 2023, before the public-service raises of 2024–2026. Source: <a href=\"https://guyanachronicle.com/?p=547268\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>.",
      stops: {
        f13: { short: "Science, English, Maths and caring for people",
          detail: "Strengthen Mathematics, English and laboratory science. First aid, volunteering and helping with younger children or older relatives are good ways to find out whether you enjoy caring for people." },
        csec: { short: "5 passes: English A, Maths and at least one science",
          detail: "The Ministry of Health's professional nursing programme asks for five CSEC subjects at Grades I–III, including English A, Mathematics and at least one science (Biology, Physics, Chemistry, Integrated Science or Human and Social Biology). Biology and Chemistry are the safest choices if you may want UG health programmes later. There are other entry routes for people with GED, IDCE or foundation qualifications, or three years as a nursing assistant. Source: <a href=\"https://guyanachronicle.com/2026/08/30/applications-open-for-hybrid-professional-nursing-training-programme/\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle, Aug 2026</a>." },
        cape: { short: "Not required for the nursing programme", optional: true,
          detail: "CAPE is not part of the Ministry of Health's entry requirements. Biology and Chemistry are still the most useful pair if you stay on, especially for UG health degrees later." },
        train: { short: "3-year Ministry of Health programme, studied from your region",
          detail: "The Professional Nursing Training Programme runs for three years and takes applicants aged 18 to 40 from every region. Theory is online and practical sessions happen in your own region, so you don't have to move to Georgetown. It ends with a five-year contract to work for the Ministry. You apply through the <a href=\"https://hsetraining.health.gov.gy\" target=\"_blank\" rel=\"noopener\">Health Sciences Education portal</a>; you'll need an NIS card, TIN certificate, passport, bank account and police clearance. The 2026 intake closed on 30 September 2026, so watch for the next one. Source: <a href=\"https://guyanachronicle.com/2026/08/30/applications-open-for-hybrid-professional-nursing-training-programme/\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>. Before you can practise you must register with the <a href=\"https://health.gov.gy/nursing-and-midwife-council/\" target=\"_blank\" rel=\"noopener\">Nurses and Midwives Council</a>." },
        uni: { need: "stepup", short: "UG BSc Nursing, once you're a registered nurse",
          detail: "You don't need a degree to become a nurse: the Ministry of Health programme gets you registered. UG's Bachelor of Science in Nursing is the next step after that, because it is only open to nurses already registered with the Nursing Council. Source: <a href=\"https://uog.edu.gy/srms/departments/258/programmes/782/details\" target=\"_blank\" rel=\"noopener\">UG BSc Nursing</a>. <b>If you're in nursing school now:</b> you can't practise until you're registered, so apply to the <a href=\"https://health.gov.gy/nursing-and-midwife-council/\" target=\"_blank\" rel=\"noopener\">Nurses and Midwives Council</a> as soon as you qualify." },
        job: { short: "Staff nurse in a public hospital or health centre",
          detail: "Most new nurses start as staff nurses with the Ministry of Health; earlier hybrid intakes were promised a Ministry job on completion. Source: <a href=\"https://www.cbc.bb/news/caribbean-news/guyana-to-train-1000-registered-nurses-annually/\" target=\"_blank\" rel=\"noopener\">CBC</a>. Midwifery and other specialist courses also ask for registered nurses with experience. Source: <a href=\"https://health.gov.gy/?p=2572\" target=\"_blank\" rel=\"noopener\">Ministry of Health nursing programmes</a>." }
      }
    },

    "career-electrician-electrical-installation-technician": {
      what: "Install, maintain, and repair electrical wiring, equipment, and fixtures. Ensure that work is in accordance with relevant codes.",
      whatSrc: { onet: "47-2111.00", title: "Electricians" },
      where: "Electrical contractors, construction firms, GPL, hotels, factories, mining and oil-and-gas suppliers, or your own licensed business.",
      stops: {
        f13: { short: "Maths, drawing and tool safety",
          detail: "Develop numeracy, measurement, drawing, tool safety and supervised practical problem-solving. Keep photos of projects you finish; they help when you apply for training." },
        csec: { short: "English A, Maths, Industrial Technology, Physics or Technical Drawing",
          detail: "English A and Mathematics, plus the most relevant of Industrial Technology (Electrical), Technical Drawing, Physics, Information Technology or an available CVQ/SCCP subject. Physics or Chemistry matters if you may want an engineering degree later: UG's engineering programmes ask for five CSEC passes including English, Maths and Physics or Chemistry. Source: <a href=\"https://uog.edu.gy/srms/departments/73/programmes/859/details\" target=\"_blank\" rel=\"noopener\">UG engineering entry requirements</a>." },
        cape: { short: "CAPE is optional for most trade routes", optional: true,
          detail: "CAPE is optional for many direct trade routes. Physics and Mathematics help only if you're aiming at an engineering degree later." },
        train: { short: "BIT, a technical institute or an apprenticeship",
          detail: "The Board of Industrial Training runs free Electrical Installation courses in many regions, and trainees have received stipends and safety gear. Source: <a href=\"https://guyanachronicle.com/2026/09/24/bit-mahdia-trainees-receive-safety-gear-stipends/\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>. The technical institutes offer Level I and II Electrical Installation and electrical engineering technician courses. Source: <a href=\"https://tvet.gov.gy/programs?institution=74\" target=\"_blank\" rel=\"noopener\">TVET programmes</a>. A GTI technician certificate in Electrical Engineering is also an accepted route into UG engineering (see University)." },
        uni: { need: "stepup", short: "Associate or BSc Electrical Engineering at UG",
          detail: "A degree isn't needed to work as an electrician, but it's the route to electrical technologist or engineer. UG's Faculty of Engineering offers an Associate of Science and a Bachelor of Science in Electrical Engineering. Source: <a href=\"https://www.fot.uog.edu.gy/node/57\" target=\"_blank\" rel=\"noopener\">UG Electrical Engineering</a>. GTI's Diploma in Electrical Engineering, with a GPA of 2.0 or above and a year of industrial attachment, can admit you straight into Year 3 of the degree. Source: <a href=\"https://uog.edu.gy/srms/departments/72/programmes/755/details\" target=\"_blank\" rel=\"noopener\">UG BSc Electrical Engineering</a>. <b>If you're at GTI or UG now:</b> the industrial attachment counts toward entry to the degree, so take it seriously and keep your supervisor's report." },
        job: { short: "Electrical-installation assistant, then a licensed electrician",
          detail: "First jobs include electrical-installation assistant and maintenance electrician trainee. In Guyana only a person licensed by the Government Electrical Inspectorate may install, alter or repair electrical installations. Source: <a href=\"https://kaieteurnewsonline.com/2013/07/07/building-expo-2013gpl-gives-tips-to-homeowners-on-electrical-installations/\" target=\"_blank\" rel=\"noopener\">Kaieteur News</a>. BIT and the Inspectorate have an agreement to train and assess people who want an electrical contractor's licence. Source: <a href=\"https://guyanachronicle.com/?p=548192\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>." }
      }
    },

    "career-software-web-mobile-developer": {
      what: "Research, design, and develop computer and network software or specialized utility programs. Analyze user needs and develop software solutions, applying principles and techniques of computer science, engineering, and mathematical analysis. Update software or enhance existing software capabilities.",
      whatSrc: { onet: "15-1252.00", title: "Software Developers" },
      where: "Banks, telecoms, government agencies, local tech companies and startups, or remotely for companies overseas.",
      stops: {
        f13: { short: "Maths, logic and your first small coding projects",
          detail: "Build Mathematics, English, typing and logic, and start simple coding projects. The Office of the Prime Minister's Industry and Innovation Unit runs free tech camps for ages 12 to 19. Source: <a href=\"https://guyanachronicle.com/2026/08/21/opm-iiu-concludes-innovation-camp-in-linden/\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>. Girls aged 12 to 16 can also join the Guyanese Girls Code programme. Source: <a href=\"https://kaieteurnewsonline.com/2022/11/28/guyanese-girls-code-programme-concluded/\" target=\"_blank\" rel=\"noopener\">Kaieteur News</a>." },
        csec: { short: "English A, Maths and Information Technology",
          detail: "UG's computer science degrees start from five CSEC passes including English and Mathematics. Some programmes also require CSEC Information Technology, and students without IT or EDPM must take an extra computer literacy course. Sources: <a href=\"https://fns.uog.edu.gy/srms/departments/7/programmes/804/details\" target=\"_blank\" rel=\"noopener\">UG programme requiring IT</a>, <a href=\"https://uog.edu.gy/srms/departments/7/programmes/801/details\" target=\"_blank\" rel=\"noopener\">UG two-year computing programme</a>. Keep a portfolio of what you build on a code-hosting site." },
        cape: { short: "Helpful, not required: Computer Science and Maths", optional: true,
          detail: "Not required for UG's computer science entry. If you stay on, Computer Science, Information Technology, Pure or Applied Mathematics and Physics are the most useful." },
        train: { short: "UG Computer Science, or shorter certificates and online programmes",
          detail: "Shorter routes include UG certificates in Web Application Development and Mobile Application Development (see University for degrees). The government's One Guyana Digital Programme has offered online full-stack developer training from a Canadian university. Source: <a href=\"https://guyanachronicle.com/?p=626764\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>. Whatever route you take, employers look at what you have built." },
        uni: { need: "common", short: "UG computing programmes, but your portfolio matters as much",
          detail: "Many developers have a degree, but employers mostly hire on what you can build. UG's two-year computing programme takes five CSEC passes including English, Maths and Information Technology; students without IT or EDPM are admitted but must pass an extra computer literacy course. It also accepts GTI's Ordinary Diploma in Computer Science or Science with Credit. Source: <a href=\"https://uog.edu.gy/srms/departments/7/programmes/801/details\" target=\"_blank\" rel=\"noopener\">UG computing programme</a>. See all current UG programmes on the <a href=\"https://www.turkeyenonline.uog.edu.gy/srms/student/prospective/about_applying/offeredprogs.php\" target=\"_blank\" rel=\"noopener\">UG programme list</a>. <b>If you're at UG now:</b> this programme lists no internship, so find your own: contribute to real projects, freelance, and keep your code public." },
        job: { short: "Junior developer, web assistant or software-support trainee",
          detail: "First jobs include junior developer, web assistant, software-support trainee and freelance project work. A qualification alone is not a job guarantee: in 2026 some local tech workers warned that Guyana's IT job market is tightening and that AI is changing entry-level work. Source: <a href=\"https://villagevoicenews.com/2026/05/12/where-will-the-2000-developers-go-canada-funded-digital-skills-programme-faces-hard-questions-as-guyanas-it-market-tightens/\" target=\"_blank\" rel=\"noopener\">Village Voice</a>. A strong portfolio and real projects matter most." }
      }
    },

    "career-police-officer": {
      what: "Maintain order and protect life and property by enforcing laws. Duties include patrolling an area, directing traffic, investigating accidents, and arresting suspects.",
      whatSrc: { onet: "33-3051.00", title: "Police and Sheriff's Patrol Officers" },
      where: "The Guyana Police Force, in divisions across all regions, with later moves into areas such as criminal investigation, traffic or specialist units.",
      stops: {
        f13: { short: "Communication, fitness and service",
          detail: "Build communication, fitness, civic knowledge, teamwork and service through school, cadet or community activities." },
        csec: { short: "CSEC passes including Maths and English",
          detail: "The Force moved to a baseline of at least three CSEC passes (Grades I–III) in 2022. Source: <a href=\"https://kaieteurnewsonline.com/2022/05/20/three-cxc-subjects-now-needed-to-join-police-force/\" target=\"_blank\" rel=\"noopener\">Kaieteur News</a>. In December 2025 the government said Mathematics and English passes will be required before entry, and serving ranks have three years to get them. Sources: <a href=\"https://kaieteurnewsonline.com/2025/12/10/maths-and-english-now-a-must-for-junior-police-ranks/\" target=\"_blank\" rel=\"noopener\">Kaieteur News</a>, <a href=\"https://guyanachronicle.com/2025/12/16/free-csec-math-english-for-ranks\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>. Social Studies, Caribbean History, Information Technology and Physical Education are also useful." },
        cape: { short: "Not required to join", optional: true,
          detail: "CAPE isn't needed to join as a constable. If you stay on, Law, Sociology, Communication Studies or Caribbean Studies fit the work." },
        train: { short: "Entrance exam, then training at the Police Academy",
          detail: "Applicants sit the police entrance examination, plus medical, fitness and background checks, then train at the Guyana Police Force Academy, which has campuses in Georgetown, Essequibo and Berbice. Officer cadets must be 18 to 25 and pass a separate cadet assessment. Source: <a href=\"https://guyanapoliceforce.gy/wp-content/uploads/2024/04/GUYANA-POLICE-FORCE-ACADEMY-ADMISSION-POLICY-2.pdf\" target=\"_blank\" rel=\"noopener\">GPF Academy admission policy</a>. Exact age limits and dates are set in each recruitment notice." },
        uni: { need: "stepup", short: "Study while serving: policing and criminology at UG",
          detail: "You join the police without a degree; many officers study while they serve. UG's distance-education arm offers a one-year Certificate in General Policing, for applicants with three CSEC passes (Grades I–IV) including English, or serving sergeants and inspectors. Source: <a href=\"https://registry.uog.edu.gy/srms/departments/208/programmes/981/details\" target=\"_blank\" rel=\"noopener\">UG Certificate in General Policing</a>. UG also offers a Diploma in Crime and Criminology for applicants with five CSEC passes including English and Maths, or three years' work in law enforcement plus UG's English and Maths proficiency courses. Source: <a href=\"https://registry.uog.edu.gy/srms/departments/240/programmes/974/details\" target=\"_blank\" rel=\"noopener\">UG Diploma in Crime and Criminology</a>." },
        job: { short: "Constable",
          detail: "New recruits pass out as constables and are posted to a division. Hundreds of officers study further through the Guyana Online Academy of Learning (GOAL). Source: <a href=\"https://guyanachronicle.com/?p=714222\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>." }
      }
    },

    "career-teacher": {
      what: "Teach academic and social skills to students at primary level, or teach one or more subjects to students at secondary level.",
      whatSrc: { onet: "25-2021.00 / 25-2031.00", title: "Elementary and Secondary School Teachers" },
      where: "Nursery, primary and secondary schools across all regions, and later roles as a head of department, head teacher, education officer or lecturer.",
      pay: "The government gives these 2026 monthly salaries: untrained graduate teacher $248,574; trained graduate teacher $277,882. Source: <a href=\"https://dpi.gov.gy/by-2026-teachers-will-see-57-salary-increase-from-ppp-government\" target=\"_blank\" rel=\"noopener\">Department of Public Information</a>.",
      stops: {
        f13: { short: "Reading, explaining and helping others learn",
          detail: "Read widely, practise explaining ideas, tutor classmates and volunteer with younger children to test whether you enjoy teaching." },
        csec: { short: "5 passes including English and Maths, plus your teaching subjects",
          detail: "CPCE's published entry requirements ask for five CSEC subjects at Grades I–III, including Mathematics and English, with alternatives for people who hold other diplomas. Requirements can differ by specialisation, so check the programme you want. Get strong passes in the subjects you may teach later. Source: <a href=\"https://cpce.edu.gy/entry-requirements/\" target=\"_blank\" rel=\"noopener\">CPCE entry requirements</a>." },
        cape: { short: "Optional: useful for secondary subject teaching", optional: true,
          detail: "Not needed for CPCE's main route. Communication Studies, Caribbean Studies and the subjects you want to teach are useful if you stay on." },
        train: { short: "Cyril Potter College of Education, then UG",
          detail: "Most teachers train at the Cyril Potter College of Education (main campus at Turkeyen), either before they start teaching (pre-service) or while teaching (in-service). Source: <a href=\"https://cpce.edu.gy/programmes-and-departments/\" target=\"_blank\" rel=\"noopener\">CPCE programmes</a>. Check the bond and placement terms in your intake offer." },
        uni: { need: "stepup", short: "CPCE first, then UG's Certificate in Education and BEd",
          detail: "UG's education degrees build on teacher training: the Certificate in Education requires at least a Trained Teacher's Certificate, and the Bachelor of Education requires the Certificate in Education. Source: <a href=\"https://uog.edu.gy/node/116\" target=\"_blank\" rel=\"noopener\">UG admission requirements</a>. If you already have a degree in another subject, UG's Diploma in Education is the teaching qualification that goes with it. Source: <a href=\"https://www.uog.edu.gy/srms/departments/191/programmes/54/details\" target=\"_blank\" rel=\"noopener\">UG education programmes</a>. A CPCE Trained Teacher's Certificate is also accepted for some UG subject degrees, such as Physics. Source: <a href=\"https://fns.uog.edu.gy/srms/departments/39/programmes/889/details\" target=\"_blank\" rel=\"noopener\">UG Physics</a>." },
        job: { short: "Classroom teacher, trained or untrained",
          detail: "Graduates can start teaching before they finish teacher training (as untrained graduate teachers), but trained teachers are paid more (see Pay)." }
      }
    },

    "career-chef-culinary-professional": {
      what: "Direct and may participate in the preparation, seasoning, and cooking of salads, soups, fish, meats, vegetables, desserts, or other foods. May plan and price menu items, order supplies, and keep records and accounts.",
      whatSrc: { onet: "35-1011.00", title: "Chefs and Head Cooks" },
      where: "Restaurants, hotels and resorts, catering companies, tourism businesses, or your own food business.",
      stops: {
        f13: { short: "Food safety, measuring and cooking at home",
          detail: "Practise food safety, measuring, costing and supervised cooking. Write down recipes you've tried and how they went." },
        csec: { short: "English A, Maths, Food and Nutrition",
          detail: "English A, Mathematics and Food and Nutrition, with Principles of Business if you may run your own business. Carnegie's two-year diploma asks for a sound secondary education and counts four CXC subjects, including Food and Nutrition, as an asset. Source: <a href=\"https://carnegieguyana.com/?p=819\" target=\"_blank\" rel=\"noopener\">Carnegie Diploma in Catering and Hospitality</a>." },
        cape: { short: "CAPE is optional for culinary routes", optional: true,
          detail: "CAPE is optional for many direct culinary and TVET routes. Food and Nutrition, Entrepreneurship or Management of Business help if you stay on." },
        train: { short: "Carnegie School of Home Economics or a BIT course",
          detail: "Carnegie School of Home Economics offers a one-year Certificate in Commercial Food Preparation, for students who completed basic secondary school or SCCP. Source: <a href=\"https://carnegieguyana.com/programme/commercial-food-preparation/\" target=\"_blank\" rel=\"noopener\">Carnegie certificate</a>. It also offers a two-year Diploma in Catering and Hospitality with practical restaurant work. Source: <a href=\"https://carnegieguyana.com/programme/catering-and-hospitality/\" target=\"_blank\" rel=\"noopener\">Carnegie diploma</a>. The Board of Industrial Training runs four-month Commercial Food Preparation courses in some regions. Source: <a href=\"https://guyanachronicle.com/?p=694352\" target=\"_blank\" rel=\"noopener\">Guyana Chronicle</a>." },
        uni: { need: "rare", short: "Not usual for chefs; UG tourism degree for hotel management",
          detail: "Most chefs train at Carnegie or on the job, not at university. If you want to manage hotels, tourism or food businesses later, UG's four-year tourism degree takes five CSEC passes including English and Maths, and includes practicums in lodging, food and beverage, and tour operations. Source: <a href=\"https://sebi.uog.edu.gy/srms/departments/248/programmes/871/details\" target=\"_blank\" rel=\"noopener\">UG tourism degree</a>, <a href=\"https://uog.edu.gy/node/1296\" target=\"_blank\" rel=\"noopener\">UG Sustainable Tourism Management</a>." },
        job: { short: "Kitchen assistant or line cook",
          detail: "Most chefs start as kitchen assistants or line cooks and work up through the kitchen. Compare employers by training, hours and the chance to learn different stations." }
      }
    }
  }
};
