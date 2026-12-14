/* =====================================================================
   Q&A EVENTS: edit this file to announce events.

   Copy the example block below, remove the "//" at the start of each
   line, and fill it in. Events sort themselves: anything with a date
   in the future shows as Upcoming; past ones move to Past sessions
   automatically.

   title     What the event is about
   theme     Short topic tag (e.g. "Study Abroad", "CAPE", "Law")
   date      "YYYY-MM-DD"  (e.g. "2026-11-14")
   time      As you want it shown, e.g. "6:30 PM (GY)"
   where     e.g. "Google Meet", "Instagram Live", "Zoom"
   mentors   Names of mentors on the panel (match the Mentors list)
   about     One or two sentences describing the event
   joinLink  Link students click to join or register (leave "" until you have it)
   button    Optional button text, e.g. "Register" (default "Join event")
   recording Link to the recording afterwards, e.g. a YouTube link
   done      Optional: true moves an event to Past right away. Otherwise it
             moves by itself once the finish time in "time" has passed.
   handout   Optional page or file to share (e.g. "brochure.html"). Shows a
             button before AND after the event, and replaces the join button.
   handoutButton  Text for that button (default "View handout")
   link2     Optional second link, e.g. a WhatsApp community group
   button2   Text for that button (default "Learn more")
   id        Optional short name so other pages can link to the event,
             e.g. "college-fair-2026" -> events.html#college-fair-2026
   photos    Optional gallery shown on the event card. Each photo is
             { src: "folder/01", alt: "what's in the photo" }. The folder
             needs 01.webp (large), 01-sm.webp and 01-sm.jpg (small).
             Ask Claude to prepare new photos; it sizes them for phones.
   showMentors  Set to true to list the mentors on the card (off by default;
             the description and posters usually say enough)
   photosLabel  Optional heading for the gallery (default "Photos from the day"),
             e.g. "Event posters"
   ===================================================================== */

window.SESSIONS = [

  {
    title: "Tech Talk #4: What can you build with AI?",
    theme: "AI & Tech",
    date: "2026-11-24",
    time: "6:00 PM to 7:30 PM",
    where: "Zoom · Free",
    mentors: ["Joshua Gulab (moderator)", "Amrita Naraine (Artellica AI)", "Eldon Marks (V75 Inc.)"],
    about: "With American Spaces: AI coding tools and how to start building with AI.",
    joinLink: "https://docs.google.com/forms/d/1xMbsiRO-RrWtbBj1Qua4PPNuRKhq7yFAJ1b2jyGB7dk/viewform",
    button: "Register",
    link2: "https://chat.whatsapp.com/Cu02m2fDsNOK7k3iFpnUOH",
    button2: "Join the Tech Talk community",
    recording: "",
    done: true,
    id: "tech-talk-4",
    photosLabel: "Event posters",
    photos: [
      { src: "assets/gallery/tech-talk-4/01", alt: "Tech Talk #4 poster: What can you build with AI? With moderator Joshua Gulab, Amrita Naraine of Artellica AI and Eldon Marks of V75 Inc., on Zoom on Tuesday, November 24, 2026, 6:00 to 7:30 PM" },
      { src: "assets/gallery/tech-talk-4/02", alt: "Speaker spotlight: Amrita Naraine, Creative Director at Artellica AI, Chevening Scholar and University of the Arts London alumna" },
      { src: "assets/gallery/tech-talk-4/03", alt: "Speaker spotlight: Eldon Marks, Founder and CEO of V75 Inc., Guyana's first AI company" }
    ]
  },

  {
    title: "EducationUSA Guyana College Fair",
    theme: "University fair",
    date: "2026-10-30",
    time: "9:30 AM to 6:00 PM",
    where: "Pegasus Exhibition Center, Georgetown",
    mentors: [],
    about: "A collaboration with the U.S. Embassy that allowed us to interact with students, have our mentors share advice, and introduce our new tool, Navi.",
    joinLink: "",
    button: "",
    handout: "brochure.html",
    handoutButton: "View our brochure",
    recording: "",
    id: "college-fair-2026",
    photos: [
      { src: "assets/gallery/college-fair-2026/01", alt: "A full room of students raising their hands during a session at the college fair" },
      { src: "assets/gallery/college-fair-2026/02", alt: "A Next Step mentor answering questions from a group of students at our table" },
      { src: "assets/gallery/college-fair-2026/03", alt: "A Next Step mentor going through brochures with three students" },
      { src: "assets/gallery/college-fair-2026/04", alt: "A Next Step mentor handing our brochure to a smiling student" },
      { src: "assets/gallery/college-fair-2026/05", alt: "Two Next Step Guyana team members at our table, with brochures and our banner" },
      { src: "assets/gallery/college-fair-2026/06", alt: "A Next Step mentor with a group of students at our booth, the website open on a laptop" },
      { src: "assets/gallery/college-fair-2026/07", alt: "Mentor Joshua Singh showing our brochure to a visitor" },
      { src: "assets/gallery/college-fair-2026/08", alt: "Three students in front of the Next Step Guyana banner" },
      { src: "assets/gallery/college-fair-2026/09", alt: "Our banner and the Next Step Guyana website on a laptop at the fair" }
    ]
  },

  {
    title: "CSEC & CAPE Results Guidance with Queen's College",
    theme: "CSEC & CAPE",
    date: "2026-08-20",
    time: "10:00 AM to 1:00 PM",
    where: "Queen's College + Zoom (hybrid)",
    mentors: ["Joshua Gulab", "Aniyah Couchman", "Arthur Roberts", "Dave Chowtie", "Alisande Jaiserrisingh", "Anya Loaknauth", "Breanne Boucher", "Theresa Nacimento", "Aaron St. Hill", "Akeriah Hinds", "Joshua Singh", "Ronaldo Rodrigues", "Reginald Brown", "Trisha Heeralall", "Laurianne Lewis", "David Sugrim", "Ashwini Sarran", "Aaliyah Hassan", "Irshaad Ali", "Sir Mahadeo Deokinandan"],
    about: "For Form 4 to 6 students: CAPE or not, bouncing back from results, choosing subjects, UG Law, Medicine, Technology and Engineering, studying abroad and getting career-ready.",
    recording: "",
    done: true,
    id: "qc-results-guidance-2026",
    photosLabel: "Event posters",
    photos: [
      { src: "assets/gallery/qc-results-guidance-2026/01", alt: "Next Step Guyana x Queen's College CSEC and CAPE Results Guidance poster, Thursday, August 20, 2026, 10 AM to 1 PM, at Queen's College and online, for Form 4 to 6 students" },
      { src: "assets/gallery/qc-results-guidance-2026/02", alt: "Poster with photos of the eighteen mentors for the Queen's College results guidance session, grouped by CAPE, CSEC and studying abroad, and by Law, Medicine, Business, Technology, Engineering, scholarships and careers" },
      { src: "assets/gallery/qc-results-guidance-2026/03", alt: "Session schedule for the Queen's College results guidance session, listing each topic, from Understanding CAPE to Study Abroad and Getting Career Ready, and its speakers" }
    ]
  },

  {
    title: "Tech Talk #3: Will AI take our jobs?",
    theme: "AI & Tech",
    date: "2026-08-08",
    time: "1:00 PM to 3:00 PM",
    where: "Zoom · Free",
    mentors: ["Joshua Gulab (moderator)", "Amrita Naraine (Artellica AI)", "Candace Nelson (Software Engineer)"],
    about: "A conversation on AI, the future of work and the skills we need to thrive.",
    recording: "",
    done: true,
    id: "tech-talk-3",
    photosLabel: "Event poster",
    photos: [
      { src: "assets/gallery/tech-talk-3/01", alt: "Tech Talk #3 poster: Will AI take our jobs? With moderator Joshua Gulab, Amrita Naraine of Artellica AI and software engineer Candace Nelson, on Zoom on August 8, 2026, 1:00 to 3:00 PM" }
    ]
  },

  {
    title: "Post-CXC Results Panel Q&A",
    theme: "CSEC & CAPE",
    date: "2025-08-17",
    time: "4:00 PM",
    where: "Zoom · Free",
    mentors: ["Joshua Gulab", "Aniyah Couchman", "Rebekah Seepersaud", "Arthur Roberts", "Theresa Nacimento", "Joshua Singh", "Harvey Sharma", "Trisha Heeralall", "Breanne Boucher", "Shelby Williams", "Riley Nurse", "Korphiena Stephen"],
    about: "After CXC results: CAPE or not, resits, bouncing back from disappointing grades, UG, studying overseas and getting career-ready.",
    recording: "",
    done: true,
    id: "post-cxc-panel-2025",
    photosLabel: "Event poster",
    photos: [
      { src: "assets/gallery/post-cxc-panel-2025/01", alt: "Post CXC Results Panel Q&A poster, Sunday, August 17, 2025 at 4:00 PM, free, with photos of the twelve Next Step Guyana speakers and the questions covered" }
    ]
  },

  {
    title: "Tech Talk #2: Unlocking AI in Academia",
    theme: "AI & Tech",
    date: "2026-03-07",
    time: "4:00 PM to 5:30 PM",
    where: "Zoom",
    mentors: ["Joshua Gulab (moderator)", "Ima Christian (STEM Guyana)", "Eldon Marks (V75 and Impera Tech)"],
    about: "With the U.S. Embassy Georgetown: how secondary school and university students can understand, use and responsibly apply AI in their studies. Part 1 of 2, followed by an in-person workshop on March 28.",
    recording: "",
    done: true,
    id: "tech-talk-2",
    photosLabel: "Event poster",
    photos: [
      { src: "assets/gallery/tech-talk-2/01", alt: "Tech Talk Unlocking AI in Academia poster: a Zoom workshop with the U.S. Embassy Georgetown on Saturday, March 7, 4:00 to 5:30 PM, with Ima Christian, Eldon Marks and Joshua Gulab" }
    ]
  },

  {
    title: "Tech Talk #1: Unlocking AI for Guyana",
    theme: "AI & Tech",
    date: "2025-10-04",
    time: "3:00 PM to 4:30 PM",
    where: "Zoom",
    mentors: ["Joshua Gulab (moderator)", "Eldon Marks (V75 and Impera Tech)", "Dr. Christopher Clarke (Accenture)", "Emilano Cuevas Rodriguez (Pulpoo)", "Usman Ahmed (Amazon)", "Vansh Gadhia (Ruya AI)"],
    about: "The first Tech Talk, with the U.S. Embassy Georgetown: local and international experts introduced Guyanese youth to the fundamentals of AI and the latest AI strategies.",
    recording: "",
    done: true,
    id: "tech-talk-1",
    photosLabel: "Event poster",
    photos: [
      { src: "assets/gallery/tech-talk-1/01", alt: "Tech Talk Unlocking AI for Guyana poster with the U.S. Embassy Georgetown, Saturday, October 4, 2025, 3:00 to 4:30 PM on Zoom, with moderator Joshua Gulab and speakers Eldon Marks, Dr. Christopher Clarke, Emilano Cuevas Rodriguez, Usman Ahmed and Vansh Gadhia" }
    ]
  },

  // {
  //   title: "Studying abroad: applications, essays and scholarships",
  //   theme: "Study Abroad",
  //   date: "2026-11-14",
  //   time: "6:30 PM (GY)",
  //   where: "Google Meet",
  //   mentors: ["Joshua Gulab", "Aniyah Couchman", "Arav Arjoon"],
  //   about: "How our mentors chose schools, wrote their essays and paid for it. Bring your questions.",
  //   joinLink: "",
  //   recording: ""
  // },

];
