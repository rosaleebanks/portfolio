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

  /* ---------- My art (the secret "ceramics" bulletin board on the Home page) ----------
     Each project is one polaroid on the board, and clicking it opens its own page.
     The board follows this order.
     id:      a short name with no spaces. The page address is art.html?p=the-id
     cover:   the square photo on the polaroid (images/ceramics folder)
     made:    a short line about how or when it was made
     story:   your statement. Each "quoted part" is one paragraph.
     photos:  the pictures on the page. alt describes the photo, caption shows under it (optional).
              For a video, use video: "images/ceramics/name.mp4" and image for its still picture. */
  art: [
    {
      id: "coil-vase", title: "My Pièce de Résistance", made: "Hand-built coil pot",
      cover: "images/ceramics/coil-vase-cover.jpg",
      story: [
        "This is my favorite piece. I always say it's my pièce de résistance.",
        "It is a coil, hand-built pot. On this one, I kept the coil texture on the outside and incorporated this swirl effect.",
        "It's really big, and it is just so colorful and fun. But it's definitely one that I put away whenever there are dogs or children around."
      ],
      photos: [{ image: "images/ceramics/coil-vase.jpg", alt: "Large coil pot glazed in blues and greens, with pink clay spirals running down one side", caption: "" }]
    },
    {
      id: "unfinished-pot", title: "The Unfinished Pot", made: "Hand-built coil pot, spring 2020",
      cover: "images/ceramics/big-pot-cover.jpg",
      story: [
        "This was the project I was working on in my college ceramics course when COVID hit in the spring 2020 semester. Unfortunately, I never got to finish it. It was intended to be a gift for my mother-in-law.",
        "It is a coil-built pot, and it's a pretty large piece. I hand shaped it, trimmed it, and painted it with underglaze. The colors you see are a blue and a milky, almost clear color. I put that one on pretty thick, because I was hoping it was going to drip down through the engraving and down the sides of the pot.",
        "It did get bisque fired after I did the first round of engraving that you see here. I got to pick it up in that state, which means no glaze, about three or four months after everything went online.",
        "Now I use it in my house as a display piece. I still think it's beautiful without the glaze, but I hope to one day actually be able to glaze it and finish it. So, TBD on if this ever reaches the next stage."
      ],
      photos: [
        { image: "images/ceramics/big-pot-4.jpg", alt: "Large clay pot with dark and white bands and a carved ring of swirls, on a studio table", caption: "With the first round of engraving" },
        { image: "images/ceramics/big-pot-1.jpg", alt: "The bottom half of the pot, a wide round bowl shape in brown clay", caption: "Building up the bottom" },
        { image: "images/ceramics/big-pot-2.jpg", alt: "The pot built taller, with its shoulder curving in toward the neck", caption: "Shaping and trimming" },
        { video: "images/ceramics/big-pot-carving.mp4", image: "images/ceramics/big-pot-carving.jpg", alt: "Video of Rosalee carving swirls into the pot by hand", caption: "Carving the swirls by hand" },
        { image: "images/ceramics/big-pot-3.jpg", alt: "Close view of the first carved swirls in the painted band", caption: "The first swirls" }
      ]
    },
    {
      id: "sun-and-moon", title: "Sun and Moon", made: "Slab work in terracotta and white clay",
      cover: "images/ceramics/sun-moon-cover.jpg",
      story: [
        "This piece went through a lot, and I really, really love it.",
        "It is slab work, where I used two different kinds of clay, the terracotta and the white clay. I used a form for the sun to give it that domed effect. The lips, eyes, and nose are all hand sculpted.",
        "When it was fired, the moon face blew completely off in the kiln. I messed up. There was an air bubble that got trapped under that layer of white clay. But I still loved it after that. We had all of the pieces and they fit, so we glued them back on the moon. I used yellow paint and glaze in the cracks to make it seem like the sun was kind of shining through the moon.",
        "It has unfortunately sustained some damage in the years since, but I still have it, and I look forward to eventually hanging it properly in my home."
      ],
      photos: [
        { image: "images/ceramics/sun-moon-1.jpg", alt: "Terracotta sun with a sleeping face, half covered by a cracked white clay moon", caption: "Before the glaze" },
        { image: "images/ceramics/sun-moon-2.jpg", alt: "The finished piece with a yellow sun, blue rays, and yellow lines in the cracks of the moon", caption: "The sun shining through the cracks" }
      ]
    },
    {
      id: "yin-yang-set", title: "Yin-Yang Plate and Mug", made: "Wheel-thrown plate, slab-built mug",
      cover: "images/ceramics/yin-yang-cover.jpg",
      story: [
        "This is a plate and mug set. The plate was thrown on the wheel, and it is about 6 to 7 inches. All of the texture is from a lace that I used. The yin-yang sign was drawn on with colored slip, and so was the blue.",
        "The mug was created from a slab. The handle was sculpted, and so was the yin-yang relief. The back side has the same lace texture that I added to the plate, with some fun glaze on the inside and the outside."
      ],
      photos: [{ image: "images/ceramics/yin-yang.jpg", alt: "Blue and brown plate and mug, each with a yin-yang, on display with a card that says Rosalee Banks", caption: "" }]
    },
    {
      id: "galaxy-candlesticks", title: "Galaxy Candlesticks", made: "Wheel thrown and hand carved",
      cover: "images/ceramics/candlesticks-cover.jpg",
      story: [
        "These are candlesticks, and they're kind of galaxy themed. I was experimenting with glaze, underglaze, and slip, and all of the carving details you see are done by hand.",
        "These were thrown on the wheel, and I was pretty proud of them because the two are pretty close. I will say, I don't think I actually measured them to a candlestick, and they're a little narrow. But I can still use them in my home, which is awesome."
      ],
      photos: [{ image: "images/ceramics/candlesticks.jpg", alt: "Two round candlesticks seen from above, dark in the center with pale blue and yellow speckled rims", caption: "" }]
    },
    {
      id: "ocean-bowl", title: "Ocean Bowl", made: "Wheel thrown",
      cover: "images/ceramics/shell-bowl-cover.jpg",
      story: [
        "This is a bowl that I threw on the wheel that lost its center point and got a bit lopsided. But it kind of created this perfect blown-out wall that reminded me of an ocean. So I used a shell to put some texture in there.",
        "It also has a really fun glaze. I always love using the glazes that have those chunks that turn into bursts of color."
      ],
      photos: [{ image: "images/ceramics/shell-bowl.jpg", alt: "Dark blue bowl with a wavy wall, shell prints in the center, and bursts of blue and yellow glaze", caption: "" }]
    },
    {
      id: "valentine-heart", title: "Valentine's Heart", made: "Wheel thrown in mixed clays",
      cover: "images/ceramics/heart-cover.jpg",
      story: [
        "This was a Valentine's Day gift that I made for my high school boyfriend. I did end up getting it back after we broke up, which is great.",
        "I threw this on the wheel, and it got off center and created this heart, which looked great. So I kept that. It was also my first experimentation with really mixing clays and revealing the color underneath."
      ],
      photos: [
        { image: "images/ceramics/heart-1.jpg", alt: "Small clay cup held in one hand, with a heart-shaped opening and purple glaze inside", caption: "" },
        { image: "images/ceramics/heart-2.jpg", alt: "The outside of the cup, swirled with brown and white clay like marble", caption: "The mixed clays on the outside" }
      ]
    },
    {
      id: "pumpkin", title: "Pumpkin", made: "Hand built",
      cover: "images/ceramics/pumpkin-cover.jpg",
      story: ["This is a hand-built pumpkin."],
      photos: [{ image: "images/ceramics/pumpkin.jpg", alt: "Shiny orange ceramic pumpkin with a dark brown stem", caption: "" }]
    },
    {
      id: "paintings", title: "Paintings and Sketchbook", made: "Mostly from a college painting course",
      cover: "images/ceramics/paintings-cover.jpg",
      story: [
        "These are mostly from a painting course I took in college, where we worked on still life. Some are finished paintings, and some are from my sketchbook."
      ],
      photos: [
        { image: "images/ceramics/painting-vases.jpg", alt: "Painting of a dark red vase with yellow flowers beside a yellow pitcher, on green", caption: "I'm pretty proud of this one. I was using different colors and working with value scales to do a still life of two vases." },
        { image: "images/ceramics/painting-yellow.jpg", alt: "Painting of glass bottles and a green vase on bright yellow", caption: "This is a values expression in my sketchbook for that class. I really like how the colors play in this one." },
        { image: "images/ceramics/painting-gray.jpg", alt: "Black and white painting of a glass pitcher and a cup on its side", caption: "This one is a bit rough, and not my best or favorite at all. It's a still life in just black and white, which is really difficult. I could push my values way more in this." },
        { image: "images/ceramics/painting-abstract.jpg", alt: "Abstract painting in sections, with a red flower, gray brushstrokes, and a fan of colors", caption: "This is just something I did for fun. It was color exploration, using my extra paints and sectioning off the canvas. I actually don't hate this one. I think if I pushed a little harder on the midline, adding some interest there would be helpful." },
        { image: "images/ceramics/painting-blue.jpg", alt: "Quick painting of blue and pink bottles on sketchbook paper", caption: "This is a really rough sketch for that same course. It could use a lot of work, but I think it was a timed activity, so that's what I had." }
      ]
    },
    {
      id: "lombardi-trophy", title: "Rice Krispies Lombardi Trophy", made: "Sculpted out of Rice Krispies",
      cover: "images/ceramics/lombardi-cover.jpg",
      story: ["This is a Super Bowl Lombardi Trophy that I sculpted out of Rice Krispies for school."],
      photos: [{ image: "images/ceramics/lombardi.jpg", alt: "Silver Lombardi Trophy made of Rice Krispies, standing on a kitchen counter", caption: "" }]
    }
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
