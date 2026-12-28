// The ledger. Add an achievement by adding one object to this array.
// The ledger rows, the small list in the black act, and the "[03] in total" count update on their own.
//
// Template:
//   { title: "event or organisation", tags: ["where", "what you did or won"], short: "1st" },
//
// title: the big text on the row
// tags:  one to three small boxes on the right
// short: a few characters for the compact list in the first act

export const achievements = [
  // Newest first.
  { title: "credence consultants", tags: ["intern", "smart factory automation"], short: "intern" }, // jun – dec 2026
  { title: "hacktober hackdays", tags: ["shebuilds", "top 40 finalist team"], short: "top 40" }, // oct 2026
  { title: "ocular burnout detector", tags: ["patent application published", "co-inventor"], short: "patent" }, // oct 2026
  { title: "webverse hackathon", tags: ["modern college", "2nd place", "580+ teams"], short: "2nd" }, // sep 2026
  { title: "internal smart india hackathon", tags: ["vit pune", "winners"], short: "winners" }, // sep 2026
  { title: "codered 2026 ctf", tags: ["ieee nitk", "top 8 of 400+ teams"], short: "top 8" }, // jul 2026
  { title: "first tech challenge india", tags: ["2022–23", "top 10"], short: "top 10" }, // 2023
  // TODO: add more achievements here, keeping the newest at the top
];

// Dashed placeholder rows shown after the real ones. Off now that the ledger is full:
// 7 rows is the most that fits on a short laptop screen. Add one back here, for example
//   { title: "your next win goes here", tags: ["slot reserved"] },
// only if you remove a row above.
export const reservedSlots = [];
