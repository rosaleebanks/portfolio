/* ==========================================================
   YOUR UPDATE FILE
   This is the file you edit to add news, publications, talks,
   media, and courses. Every page reads from it.

   To add something: copy an existing entry (everything from
   one { to its matching },), paste it at the TOP of the list,
   and change the words. Keep the quotes and commas.
   Newest items go first.

   Tip: use *asterisks* around words you want in italics,
   such as a book or journal title.
   ========================================================== */

const SITE = {

  /* ---------- Home page photos ----------
     Upload photos to the images folder, then add a line here:
     { src: "images/your-photo.jpg", caption: "a short caption" },
     The Snapshots section appears once there is at least one photo. */
  photos: [
  ],

  /* ---------- News (Home page shows the first 4) ---------- */
  news: [
    {
      when: "Spring 2027",
      text: "I will teach CJ 0852 Justice in America as instructor of record."
    },
    {
      when: "2026",
      text: "I received the Ralph B. Taylor Good Citizenship Award from Temple's Department of Criminal Justice."
    },
    {
      when: "In press",
      text: "My co-authored chapter on virtual ethnography will appear in *The Oxford Handbook on Open-Source Research in Criminology and Criminal Justice*."
    },
    {
      when: "Nov 2026",
      text: "Campus Philly featured me in its First-Gen Journal series."
    }
  ],

  /* ---------- Publications ---------- */
  publications: [
    {
      authors: "Windisch, S., Logan, M., & Banks, R.",
      year: "in press",
      title: "A virtual ethnographic approach to open-source data",
      venue: "In J. Freilich, E. Greene-Colozzi, & S. Chermak (Eds.), *The Oxford Handbook on Open-Source Research in Criminology and Criminal Justice*. Oxford University Press.",
      link: ""   /* paste a web address here when one exists */
    }
  ],

  /* ---------- Conference presentations and talks ---------- */
  talks: [
    {
      authors: "Banks, R.",
      date: "2025, November",
      title: "Patriotic masculinity as performance: Reinforcing authority, suppressing opposition, and shaping national identity",
      event: "American Society of Criminology Annual Meeting, Washington, DC.",
      link: ""
    },
    {
      authors: "Banks, R.",
      date: "2023, November",
      title: "Neo-Nazis: Analyzing the social function of white supremacist humor",
      event: "American Society of Criminology Annual Meeting, Philadelphia, PA.",
      link: ""
    }
  ],

  /* ---------- Media ---------- */
  media: [
    { outlet: "Campus Philly", date: "2026, November 9", title: "First-Gen Journal Entry: Rosalee Banks", link: "" },
    { outlet: "Campus Philly", date: "2026, January 29", title: "Community college, simplified: A quick guide for students", link: "" },
    { outlet: "The Temple News", date: "2022, February 22", title: "Temple University Parliament discusses their second semester resolutions", link: "" },
    { outlet: "The Temple News", date: "2021, October 12", title: "Temple Parliament adds members, works on new resolutions", link: "" }
  ],

  /* ---------- Courses I teach as instructor of record ---------- */
  courses: [
    {
      code: "CJ 0852",
      name: "Justice in America",
      term: "Spring 2027",
      format: "In person",
      text: "A general education course for about 40 undergraduate students. I developed all of my own course materials, including lectures, quizzes, a midterm, and a cumulative final exam."
    },
    {
      code: "CJ 2602",
      name: "Criminal Justice Statistics",
      term: "Summer II 2026",
      format: "Asynchronous online",
      text: "A six-week course taught in Stata. I developed all of my own materials, including lectures, labs, quizzes, a midterm, and a cumulative final exam. I also built a full 14-week semester version of the course, with a syllabus and Canvas site."
    }
  ],

  /* ---------- Courses I support as a teaching assistant ---------- */
  taCourses: [
    "CJ 0812 Criminal Behavior",
    "CJ 1002 Professional Development in Criminal Justice",
    "CJ 2401 Nature of Crime",
    "CJ 2501 Introduction to Criminal Law",
    "CJ 2602 Criminal Justice Statistics",
    "CJ 3201 The American Jury System",
    "CJ 3402 Street-Level Criminology"
  ]
};
