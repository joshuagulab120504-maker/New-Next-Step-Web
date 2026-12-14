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
