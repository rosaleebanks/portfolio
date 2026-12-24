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

  /* ---------- My art (the secret "ceramics" pop-up on the Home page) ----------
     Each line is one picture. Until a photo is added, the emoji shows instead.
     To add a photo: upload it to the images/ceramics folder, put its address
     in image, and describe it in alt:
     { emoji: "🏺", image: "images/ceramics/vase.jpg", alt: "Tall blue vase", caption: "Vase, 2019" },
     caption is optional. Add or remove lines to change how many pictures there are. */
  ceramics: [
    { emoji: "🏺", image: "", alt: "", caption: "" },
    { emoji: "🍵", image: "", alt: "", caption: "" },
    { emoji: "🗿", image: "", alt: "", caption: "" },
    { emoji: "🥣", image: "", alt: "", caption: "" },
    { emoji: "🐚", image: "", alt: "", caption: "" },
    { emoji: "🪴", image: "", alt: "", caption: "" },
    { emoji: "🎨", image: "", alt: "", caption: "" },
    { emoji: "🧵", image: "", alt: "", caption: "" }
  ],

  /* ---------- My shops (Home page "Style" section) ----------
     Paste your shop web address between the quotes.
     A button only shows when it has a link. */
  shops: [
    { name: "Depop", link: "https://www.depop.com/rosaleeshops/" },
    { name: "Mercari", link: "https://www.mercari.com/u/rosaleeshops/" }
  ],

  /* ---------- News carousel on the Home page ----------
     Each news item is a clickable picture card.
     image: a picture in the images folder, or a full web address
     link:  where the card goes (a page on this site, or a full web address)
     Newest first. */
  news: [
    {
      when: "December 2026",
      title: "Recipient of the 2026 Ralph B. Taylor Good Citizenship Award",
      image: "images/news/taylor-award.jpg",
      alt: "Rosalee Banks and Adrienne Brookstein holding their department award certificates",
      link: "award-taylor.html"
    },
    {
      when: "November 2026",
      title: "Featured in Campus Philly's First-Gen Journal",
      image: "https://campusphilly.org/wp-content/uploads/2026/11/IMG_8945.jpeg",
      alt: "Photo from Campus Philly's First-Gen Journal entry on Rosalee Banks",
      link: "https://campusphilly.org/2026/11/09/first-gen-journal-entry-rosalee-banks/"
    },
    {
      when: "In press",
      title: "Accepted for publication: Oxford Handbook chapter on virtual ethnography",
      image: "images/news/chapter-accepted.svg",
      alt: "Illustration of a book chapter with an Accepted stamp",
      link: "pub-oxford-handbook.html"
    },
    {
      when: "March 2026",
      title: "@templeuniv story takeover\nOwls on the Hill",
      image: "images/takeover/06-hooter.jpg",
      alt: "Hooter the Owl at the Pennsylvania Capitol in Harrisburg",
      link: "takeover.html"
    },
    {
      when: "January 2026",
      title: "Community college, simplified: my quick guide in Campus Philly",
      image: "images/news/graduation.jpg",
      alt: "Rosalee Banks at her 2021 community college graduation, holding her cap",
      link: "https://campusphilly.org/2026/01/29/community-college-simplified-a-quick-guide-for-students/"
    },
    {
      when: "May 2025",
      title: "Master's Graduation",
      image: "images/news/masters-graduation.jpg",
      alt: "Rosalee Banks smiling in her graduation gown as gold confetti falls",
      link: "grad-masters.html"
    },
    {
      when: "Spring 2023",
      title: "Undergraduate honors: LAURA Scholar and Criminal Justice Excellence Award",
      image: "images/news/undergrad-awards.jpg",
      alt: "Rosalee Banks holding her Criminal Justice Excellence Award certificate",
      link: "awards-2023.html"
    }
  ],

  /* ---------- Content I've made (Content Creation page) ----------
     Add a new piece at the top. link can be a reel, post, or page.
     Leave link empty ("") if there is nothing to link to yet. */
  creations: [
    {
      title: "Owls on the Hill story takeover",
      where: "@templeuniv, Temple University's official Instagram",
      year: "2026",
      type: "Instagram story takeover",
      text: "I took over Temple's official Instagram stories (130K+ followers) on March 24, 2026, as students advocated for state funding at the Pennsylvania Capitol in Harrisburg. Tap through the whole story here.",
      link: "takeover.html"
    },
    {
      title: "Halloween Bake Sale reel",
      where: "@temple_cj, Temple Criminal Justice",
      year: "2026",
      type: "Instagram reel",
      text: "A reel for the department's Instagram promoting the graduate student association's Halloween bake sale.",
      link: "https://www.instagram.com/temple_cj/reel/DfFWM67hOae/"
    },
    {
      title: "\"Day in My Life\" reel",
      where: "@tedxtempleuniversity",
      year: "2026",
      type: "Instagram reel",
      text: "A trend-based reel to build excitement for the TEDxTempleUniversity event.",
      link: "https://www.instagram.com/tedxtempleuniversity/"
    },
    {
      title: "Honor society reels",
      where: "@tucjhs, Temple Criminal Justice Honors Society",
      year: "2025 to present",
      type: "Instagram reels",
      text: "Ongoing reels for Temple's criminal justice honor society, from events to member spotlights.",
      link: "https://www.instagram.com/tucjhs/"
    },
    {
      title: "Division of Qualitative Research Newsletter",
      where: "American Society of Criminology",
      year: "Issues 1 and 2",
      type: "Newsletter",
      text: "I co-launched the newsletter and, as Lead Editor, led a team from four universities through its first two issues. Read both issues here.",
      link: "files/DQR_Newsletter_Issues_1_and_2.pdf"
    },
    {
      title: "\"Day in the Life\" reel",
      where: "@uslistudentprogram, USLI Student Program",
      year: "2023",
      type: "Instagram reel and posts",
      text: "A reel, story, and grid posts made as a member of the Student Ambassador Committee.",
      link: "https://www.instagram.com/uslistudentprogram/"
    },
    {
      title: "EmpowerOwls campaign strategy",
      where: "Temple Student Government executive campaign",
      year: "2023",
      type: "Campaign advisor",
      text: "As campaign advisor, I helped a team of undergraduates build a three-month campaign strategy. EmpowerOwls won with over 69% of the student vote.",
      link: "https://temple-news.com/empower-owls-win-2023-tsg-election/"
    },
    {
      title: "TempleUnited brand identity",
      where: "Temple Student Government executive campaign",
      year: "2022",
      type: "Communications director",
      text: "As communications director, I created and managed the full brand identity for the winning TempleUnited campaign. I made the videos, photos, and print materials that helped get out the vote.",
      link: "https://temple-news.com/tsg-announces-candidates-for-2022-23-elections/"
    }
  ],

  /* ---------- Publications ---------- */
  publications: [
    {
      authors: "Windisch, S., Logan, M., & Banks, R.",
      year: "in press",
      title: "A virtual ethnographic approach to open-source data",
      venue: "In J. Freilich, E. Greene-Colozzi, & S. Chermak (Eds.), *The Oxford Handbook on Open-Source Research in Criminology and Criminal Justice*. Oxford University Press.",
      link: "pub-oxford-handbook.html"   /* paste a web address here when one exists */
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
    { outlet: "Campus Philly", date: "2026, November 9", title: "First-Gen Journal Entry: Rosalee Banks", link: "https://campusphilly.org/2026/11/09/first-gen-journal-entry-rosalee-banks/" },
    { outlet: "Campus Philly", date: "2026, January 29", title: "Community college, simplified: A quick guide for students", link: "https://campusphilly.org/2026/01/29/community-college-simplified-a-quick-guide-for-students/" },
    { outlet: "Tycues Media", date: "2025", title: "Client testimonial: Rosalee, Class of 2025", link: "https://www.tycues.com/faqs" },
    { outlet: "The Temple News", date: "2022, February 22", title: "Temple University Parliament discusses their second semester resolutions", link: "https://temple-news.com/temple-university-parliament-discusses-their-second-semester-goals/" },
    { outlet: "The Temple News", date: "2021, October 12", title: "Temple Parliament adds members, works on new resolutions", link: "https://temple-news.com/temple-parliament-adds-members-works-on-new-resolution/" }
  ],

  /* ---------- Courses I teach as instructor of record ---------- */
  courses: [
    {
      code: "CJ 0852",
      name: "Justice in America",
      term: "Spring 2027",
      format: "In person",
      text: "A general education course for about 40 undergraduate students. I am developing all of my own course materials, including lectures, quizzes, a midterm, and a cumulative final exam."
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
    "CJ 3000 Special Topics: Psychology and the Courts",
    "CJ 3201 The American Jury System",
    "CJ 3402 Street-Level Criminology",
    "CJ 4097 Capstone: Psychology, Crime, and Rehabilitation"
  ]
};
