// The timeline on the About and Quick view pages, newest first.
//
// kind:  "education" | "work" | "honour"
// start: a year or "mon yyyy". Leave "" if there is no start date to show.
// end:   a year, "mon yyyy" or "now". Leave "" to show no date at all.

export const experience = [
  {
    kind: "work",
    start: "", // TODO: add the month you started, for example "jun 2026"
    end: "now",
    title: "app development intern",
    org: "cresedence consultancies",
    note: "building and shipping mobile app features.", // TODO: say what you actually built
  },
  {
    kind: "education",
    start: "2025",
    end: "2029",
    title: "information technology", // TODO: add the degree name, for example "b.tech, information technology"
    org: "vishwakarma institute of technology, pune",
    note: "",
  },
  {
    kind: "honour",
    start: "",
    end: "2026",
    title: "top 8 of 400+ teams, codered ctf",
    org: "compsoc, ieee nitk student branch",
    note: "capture the flag competition. team arnav.link.git.",
  },
  {
    kind: "honour",
    start: "",
    end: "2026",
    title: "finalist, hacktoberfest hackbuilds",
    org: "hacktoberfest hackbuilds",
    note: "",
  },
  {
    kind: "honour",
    start: "",
    end: "2026",
    title: "top 75 teams, smart india hackathon",
    org: "team jeevan",
    note: "built the chatbot for the team's phone interface.",
  },
  {
    kind: "honour",
    start: "",
    end: "", // TODO: add the year
    title: "2nd place, webverse hackathon",
    org: "modern college",
    note: "",
  },
];
