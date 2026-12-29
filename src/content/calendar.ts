/** The church calendar. Ask Claude to add, change or remove anything here. */

/** Every Sunday. */
export const sundayItems = ["SS 9:30am", "Worship 11:00am"];

/** One-time dates, "YYYY-MM-DD". */
export const dated: Record<string, string[]> = {
  "2027-01-31": ["Special speaker/singer: Parker Estep"],
  "2027-04-18": ["Homecoming Service"],
  "2027-09-18": ["Annual Fish Fry"],
  "2027-11-03": ["(last meeting until next spring)"],
  "2027-11-28": ["Advent Service"],
};

/** Every year, "MM-DD". */
export const yearly: Record<string, string[]> = {
  "01-01": ["Happy New Year!"],
  "02-14": ["Happy Valentines Day!"],
};

export const birthdays: [string, string][] = [
  ["01-04", "Tim S"], ["01-07", "Jerry K"], ["01-07", "Ronnie F"], ["01-11", "Jenny H"],
  ["01-13", "Harold S"], ["01-29", "Josh L"], ["01-30", "Elisha F"],
  ["02-11", "Dianne A"], ["02-18", "Andrea H"], ["02-22", "Lisa L"], ["02-27", "Kaylee L"],
  ["03-05", "Helen K"], ["03-09", "Phyllis M"], ["03-12", "Timothy L"], ["03-27", "Jackson H"],
  ["04-05", "Melissa D"], ["04-08", "MaryKate L"], ["04-08", "Melinda C"], ["04-10", "Tarasen C"], ["04-25", "James C"],
  ["05-11", "Aidyn B"], ["05-22", "Jack H"], ["05-30", "Gary F"],
  ["06-01", "Becky F"], ["06-04", "Harold H"], ["06-06", "Chris D"], ["06-09", "Guy C"], ["06-10", "Roger A"], ["06-13", "Charlotte B"],
  ["07-08", "Tyler F"], ["07-10", "Paula H"], ["07-13", "Eric L"], ["07-14", "Wanda S"], ["07-15", "Maddalyn H"],
  ["08-04", "Debbie M"], ["08-31", "Jim M"],
  ["09-07", "Bannie B"], ["09-13", "Carla S"], ["09-14", "Phillip H"], ["09-14", "Stephanie S"], ["09-15", "Matthew L"], ["09-16", "Janet W"], ["09-26", "Amberly L"], ["09-27", "Anita C"],
  ["10-01", "Myla K"], ["10-01", "Stella K"], ["10-04", "Sue F"],
  ["11-24", "Tony H"], ["11-28", "Marlene S"], ["11-28", "Miranda B"],
  ["12-06", "Holli K"], ["12-09", "Teresa H"], ["12-16", "Karen P"], ["12-29", "J.L. R"],
];

export const anniversaries: [string, string][] = [
  ["01-14", "Holli & Jerry K"],
  ["01-14", "Matthew & Amberly L"],
  ["03-15", "Becky & Ronnie F"],
  ["04-15", "Jack & Jenny H"],
  ["05-21", "Eric & Lisa L"], ["05-28", "Harold & Marlene S"],
  ["06-01", "Bannie & Miranda B"], ["06-30", "Jim & Debbie M"],
  ["07-17", "Allen & Stephanie S"], ["07-20", "Tim & Carla S"],
  ["08-06", "Tony & Teresa H"], ["08-24", "Gary & Sue F"],
  ["09-12", "Chris & Melissa D"], ["09-13", "Tarasen & Guy C"], ["09-14", "Josh & Kaylee L"],
  ["11-15", "Phillip & Paula H"],
  ["12-07", "James & Anita C"], ["12-19", "Harold & Andrea H"], ["12-24", "Roger & Dianne A"],
];
