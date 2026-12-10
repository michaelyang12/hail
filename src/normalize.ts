// Station names abbreviate inconsistently ("Barclays Ctr", "Oakwood Heights",
// "Fort Hamilton"), so both sides map to one spelling. Values may be several tokens.
const ALIASES: Record<string, string> = {
  street: "st",
  saint: "st",
  avenue: "av",
  ave: "av",
  square: "sq",
  place: "pl",
  boulevard: "blvd",
  parkway: "pkwy",
  road: "rd",
  heights: "hts",
  junction: "jct",
  center: "ctr",
  centre: "ctr",
  mount: "mt",
  ft: "fort",
  west: "w",
  east: "e",
  wtc: "world trade ctr",
};

// Riders spell out the low-numbered avenues and streets ("second ave", "west fourth").
const ORDINALS = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];

function token(t: string): string[] {
  const n = ORDINALS.indexOf(t);
  if (n >= 0) return [String(n + 1)];
  // "w4" for W 4 St.
  const run = /^([nsew])(\d+)$/.exec(t);
  if (run) return [run[1]!, run[2]!];
  const bare = t.replace(/^(\d+)(st|nd|rd|th)$/, "$1");
  return (ALIASES[bare] ?? bare).split(" ");
}

// Shared by queries and station names so both sides tokenize identically.
export function normalize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[-/]/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .flatMap(token);
}
