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
  // Newest first. The internship is ongoing, so it leads.
  { title: "cresedence consultancies", tags: ["app dev intern"], short: "intern" }, // now
  { title: "hacktober hackdays", tags: ["shebuilds", "top 40 finalist team"], short: "top 40" }, // oct 2026
  { title: "ocular burnout detector", tags: ["patent application published", "co-inventor"], short: "patent" }, // oct 2026
  { title: "webverse hackathon", tags: ["modern college", "2nd place"], short: "2nd" }, // sep 2026
  { title: "internal smart india hackathon", tags: ["vit pune", "winners"], short: "winners" }, // sep 2026
  { title: "codered 2026 ctf", tags: ["ieee nitk", "top 8 of 400+ teams"], short: "top 8" }, // jul 2026
  // TODO: add more achievements here, keeping the newest at the top
];

// Dashed placeholder rows shown after the real ones. Remove entries as you fill the list above,
// or set this to [] to hide them.
export const reservedSlots = [
  { title: "your next win goes here", tags: ["slot reserved"] },
];
