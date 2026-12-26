/** The church calendar. Ask Claude to add, change or remove anything here. */

/** Every Sunday. */
export const sundayItems = ["Sunday School 9:30am", "Worship 11:00am"];

/** One-time dates, "YYYY-MM-DD". */
export const dated: Record<string, string[]> = {
  "2027-01-31": ["Special speaker/singer: Parker Estep preaching"],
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
];

export const anniversaries: [string, string][] = [
  ["01-14", "Holli & Jerry K"],
  ["01-14", "Matthew & Amberly L"],
];
