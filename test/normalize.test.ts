import { expect, test } from "bun:test";
import { normalize } from "../src/normalize";

test("ordinals and street aliases", () => {
  expect(normalize("125th Street")).toEqual(["125", "st"]);
  expect(normalize("West 4th")).toEqual(["w", "4"]);
  expect(normalize("1st Avenue")).toEqual(["1", "av"]);
});

test("spelled-out ordinals, letter-number runs, and multi-token aliases", () => {
  expect(normalize("second avenue")).toEqual(["2", "av"]);
  expect(normalize("west fourth")).toEqual(["w", "4"]);
  expect(normalize("w4")).toEqual(["w", "4"]);
  expect(normalize("wtc")).toEqual(["world", "trade", "ctr"]);
  expect(normalize("World Trade Center")).toEqual(["world", "trade", "ctr"]);
  expect(normalize("Barclays Centre")).toEqual(["barclays", "ctr"]);
  expect(normalize("ft hamilton")).toEqual(["fort", "hamilton"]);
});

test("splits station names on hyphens and slashes", () => {
  expect(normalize("14 St-Union Sq")).toEqual(["14", "st", "union", "sq"]);
  expect(normalize("W 4 St-Wash Sq")).toEqual(["w", "4", "st", "wash", "sq"]);
  expect(normalize("Jay St-MetroTech")).toEqual(["jay", "st", "metrotech"]);
});

test("punctuation and ampersand", () => {
  expect(normalize("Hoyt & Schermerhorn Sts.")).toEqual(["hoyt", "and", "schermerhorn", "sts"]);
  expect(normalize("  Times   Square ")).toEqual(["times", "sq"]);
});
