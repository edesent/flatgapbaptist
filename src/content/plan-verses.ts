/**
 * The verse of the day for the "Read the Bible in a year" plan: one important verse from each day's
 * reading. The site gives each plan day the first verse here that falls inside that day's chapters,
 * so the order below is simply Bible order, one verse a day, and each line says which day it is for.
 *
 * Days with no verse here (and Leap Day) show a verse from the older general list instead.
 * Each line is "Book chapter:verse" or "Book chapter:first-last".
 *
 * Proposed month by month and approved by Pastor Eric before it goes live.
 */
export const planVerseList: string[] = [
  // ---------- January ----------
  "Genesis 1:1", // Jan 1: Genesis 1-3
  "Genesis 6:8", // Jan 2: Genesis 4-7
  "Genesis 8:22", // Jan 3: Genesis 8-11
  "Genesis 15:6", // Jan 4: Genesis 12-16
  "Genesis 18:14", // Jan 5: Genesis 17-19
  "Genesis 22:8", // Jan 6: Genesis 20-23
  "Genesis 24:27", // Jan 7: Genesis 24-25
  "Genesis 26:22", // Jan 8: Genesis 26-27
  "Genesis 28:15", // Jan 9: Genesis 28-30
  "Genesis 31:3", // Jan 10: Genesis 31-32
  "Genesis 35:3", // Jan 11: Genesis 33-35
  "Genesis 37:28", // Jan 12: Genesis 36-37
  "Genesis 39:9", // Jan 13: Genesis 38-40
  "Genesis 41:52", // Jan 14: Genesis 41-42
  "Genesis 43:23", // Jan 15: Genesis 43-44
  "Genesis 45:5", // Jan 16: Genesis 45-47
  "Genesis 50:20", // Jan 17: Genesis 48-50
  "Exodus 3:14", // Jan 18: Exodus 1-3
  "Exodus 4:12", // Jan 19: Exodus 4-6
  "Exodus 9:16", // Jan 20: Exodus 7-9
  "Exodus 12:13", // Jan 21: Exodus 10-12
  "Exodus 14:14", // Jan 22: Exodus 13-15
  "Exodus 16:4", // Jan 23: Exodus 16-18
  "Exodus 20:2-3", // Jan 24: Exodus 19-21
  "Exodus 24:7", // Jan 25: Exodus 22-24
  "Exodus 25:8", // Jan 26: Exodus 25-27
  "Exodus 29:45", // Jan 27: Exodus 28-29
  "Exodus 32:26", // Jan 28: Exodus 30-32
  "Exodus 33:14", // Jan 29: Exodus 33-35
  "Exodus 36:5", // Jan 30: Exodus 36-38
  "Exodus 40:34", // Jan 31: Exodus 39-40

  // ---------- February ----------
  "Leviticus 1:4", // Feb 1: Leviticus 1-4
  "Leviticus 6:13", // Feb 2: Leviticus 5-6
  "Leviticus 8:12", // Feb 3: Leviticus 7-8
  "Leviticus 11:44", // Feb 4: Leviticus 9-11
  "Leviticus 13:46", // Feb 5: Leviticus 12-13
  "Leviticus 14:20", // Feb 6: Leviticus 14-15
  "Leviticus 17:11", // Feb 7: Leviticus 16-18
  "Leviticus 19:18", // Feb 8: Leviticus 19-21
  "Leviticus 22:31", // Feb 9: Leviticus 22-23
  "Leviticus 25:10", // Feb 10: Leviticus 24-25
  "Leviticus 26:12", // Feb 11: Leviticus 26-27
  "Numbers 2:34", // Feb 12: Numbers 1-2
  "Numbers 4:49", // Feb 13: Numbers 3-4
  "Numbers 6:24-26", // Feb 14: Numbers 5-6
  "Numbers 7:89", // Feb 15: Numbers 7
  "Numbers 10:29", // Feb 16: Numbers 8-10
  "Numbers 13:30", // Feb 17: Numbers 11-13
  "Numbers 14:18", // Feb 18: Numbers 14-15
  "Numbers 18:20", // Feb 19: Numbers 16-18
  "Numbers 21:9", // Feb 20: Numbers 19-21
  "Numbers 23:19", // Feb 21: Numbers 22-24
  "Numbers 27:22", // Feb 22: Numbers 25-27
  "Numbers 30:2", // Feb 23: Numbers 28-30
  "Numbers 32:23", // Feb 24: Numbers 31-32
  "Numbers 35:34", // Feb 25: Numbers 33-36
  "Deuteronomy 2:7", // Feb 26: Deuteronomy 1-2
  "Deuteronomy 4:29", // Feb 27: Deuteronomy 3-4
  "Deuteronomy 6:4-5", // Feb 28: Deuteronomy 5-7

  // ---------- March ----------
  "Deuteronomy 8:3", // Mar 1: Deuteronomy 8-10
  "Deuteronomy 11:1", // Mar 2: Deuteronomy 11-13
  "Deuteronomy 15:11", // Mar 3: Deuteronomy 14-16
  "Deuteronomy 18:9", // Mar 4: Deuteronomy 17-20
  "Deuteronomy 23:5", // Mar 5: Deuteronomy 21-23
  "Deuteronomy 26:11", // Mar 6: Deuteronomy 24-27
  "Deuteronomy 28:2", // Mar 7: Deuteronomy 28
  "Deuteronomy 31:6", // Mar 8: Deuteronomy 29-31
  "Deuteronomy 32:4", // Mar 9: Deuteronomy 32-34
  "Joshua 1:9", // Mar 10: Joshua 1-3
  "Joshua 6:16", // Mar 11: Joshua 4-6
  "Joshua 8:1", // Mar 12: Joshua 7-8
  "Joshua 10:25", // Mar 13: Joshua 9-10
  "Joshua 11:23", // Mar 14: Joshua 11-14
  "Joshua 18:3", // Mar 15: Joshua 15-18
  "Joshua 21:45", // Mar 16: Joshua 19-21
  "Joshua 24:15", // Mar 17: Joshua 22-24
  "Judges 2:10", // Mar 18: Judges 1-2
  "Judges 5:31", // Mar 19: Judges 3-5
  "Judges 6:12", // Mar 20: Judges 6-7
  "Judges 8:23", // Mar 21: Judges 8-9
  "Judges 10:15", // Mar 22: Judges 10-11
  "Judges 13:5", // Mar 23: Judges 12-14
  "Judges 16:28", // Mar 24: Judges 15-17
  "Judges 19:30", // Mar 25: Judges 18-19
  "Judges 21:25", // Mar 26: Judges 20-21
  "Ruth 1:16-17", // Mar 27: Ruth 1-2
  "Ruth 4:14", // Mar 28: Ruth 3-4
  "1 Samuel 3:10", // Mar 29: 1 Samuel 1-3
  "1 Samuel 5:4", // Mar 30: 1 Samuel 4-6
  "1 Samuel 7:10", // Mar 31: 1 Samuel 7-9
];
