// Everything the site says about you lives here. Edit freely; no component changes needed.

export const profile = {
  name: "arnav agarwal",
  role: "software developer",
  disciplines: ["android", "web", "dsa in c"],
  location: "pune, india",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "gmt+5:30",

  // Plain-language summary, used on the About and Quick view pages and for search engines.
  bio: "I build Android apps and web experiences, and I have just completed a six-month internship on smart factory automation at Credence Consultants. Information Technology student at VIT Pune, class of 2029.",

  // Shown next to a green dot in the contact block. Set to "" to hide it.
  status: "open to internships",

  // Your live address, for example "https://arnav.vercel.app". Used for the share card and sitemap.
  // If left empty, the Vercel build fills in the project's production address on its own.
  siteUrl: "", // TODO: add once you have a domain

  // Leave a link empty ("") to hide it everywhere.
  links: {
    github: "https://github.com/Arnav-Code-hub",
    linkedin: "https://www.linkedin.com/in/arnav-agarwal-727323375",
    email: "arnav.link.git@gmail.com",
    resume: "", // TODO: put your PDF at public/resume.pdf, then set this to "/resume.pdf"
  },

  // The big rotated counter in the white act. `value` is only the fallback:
  // the real number comes from src/data/github.json, refreshed on every build.
  counter: { value: 288, label: "contributions / last 12 months" },

  loader: ["loading your regret", "best viewed on a desktop. or not at all."],

  // Two columns that stream past the avatar in the black act. The first line of each is shown in red.
  caseFile: {
    left: [
      "case file: the kid behind the commit",
      "he was not looking for bugs.",
      "the bugs were looking for him.",
      "subject: arnav agarwal.",
      "location: pune, india.",
      "status: information technology, vit. class of 2029.",
      "he builds android apps by day.",
      "web things by night.",
      "the order is negotiable.",
      "he once locked a safety vault in kotlin.",
      "android keystore. encrypted. sealed.",
      "he almost respected it.",
      "nobody asked for a 3d wardrobe.",
      "he built one anyway.",
      "it gives outfit advice.",
      "it has never seen him dressed.",
    ],
    right: [
      "exhibit b: the evidence",
      "a quiz app. 203 questions. two languages.",
      "it is live. he checks. often.",
      "a council of five ai reviewers.",
      "they critique student projects.",
      "they do not run your code. they have standards.",
      "a chatbot that reads pdfs and cites its pages.",
      "when it does not know, it says so.",
      "rare, in this business.",
      "eyewear that counts your blinks.",
      "the patent office published it.",
      "a civic portal for smart india hackathon.",
      "citizens report. students build.",
      "his team won the internal round.",
      "dsa in c. one problem at a time.",
      "the pointers know what they did.",
      "top 40 finalist team at hacktober hackdays.",
      "top 8 of 400+ teams at codered ctf.",
      "the flags never stood a chance.",
      "second place at webverse.",
      "he remembers who came first.",
      "he is not bitter. he is compiling.",
    ],
  },

  signal: { tag: "e/kernel: signal 11", alert: "segfault detected", note: "it works on my machine" },

  // Word lists that scroll inside the head in the white act.
  words: {
    a: ["debugger", "intern", "night owl", "runner-up", "pointer wrangler", "null-safe", "stubborn", "caffeinated", "off by one", "hot-reloaded", "shipped anyway", "compiled"],
    b: ["curious", "unfinished", "persistent", "self-taught", "over-committed", "under-slept", "type-safe", "memory-leaky", "hackathon-fed", "still learning", "git blamed", "unbothered"],
  },

  marquee: ["android", "web", "dsa in c", "kotlin", "next.js", "flutter", "python", "three.js"],

  statement: ["it works", "on my", "machine."],

  manifesto: [
    "so we are shipping my machine.",
    "a warning is an error that has not met production yet.",
    "free() what you malloc(). in code and in life.",
  ],

  footer: { headline: "don't contact me", sub: "unless you are hiring. then please do." },
};
