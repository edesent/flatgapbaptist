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

  // ---------- April ----------
  "1 Samuel 12:24", // Apr 1: 1 Samuel 10-12
  "1 Samuel 13:13", // Apr 2: 1 Samuel 13-14
  "1 Samuel 16:7", // Apr 3: 1 Samuel 15-16
  "1 Samuel 17:47", // Apr 4: 1 Samuel 17-18
  "1 Samuel 20:42", // Apr 5: 1 Samuel 19-21
  "1 Samuel 23:16", // Apr 6: 1 Samuel 22-24
  "1 Samuel 26:23", // Apr 7: 1 Samuel 25-27
  "1 Samuel 30:6", // Apr 8: 1 Samuel 28-31
  "2 Samuel 1:27", // Apr 9: 2 Samuel 1-2
  "2 Samuel 5:10", // Apr 10: 2 Samuel 3-5
  "2 Samuel 7:22", // Apr 11: 2 Samuel 6-9
  "2 Samuel 12:13", // Apr 12: 2 Samuel 10-12
  "2 Samuel 13:21", // Apr 13: 2 Samuel 13-14
  "2 Samuel 16:12", // Apr 14: 2 Samuel 15-17
  "2 Samuel 18:33", // Apr 15: 2 Samuel 18-19
  "2 Samuel 22:2-3", // Apr 16: 2 Samuel 20-22
  "2 Samuel 23:2", // Apr 17: 2 Samuel 23-24
  "1 Kings 2:2-3", // Apr 18: 1 Kings 1-2
  "1 Kings 3:9", // Apr 19: 1 Kings 3-5
  "1 Kings 6:12-13", // Apr 20: 1 Kings 6-7
  "1 Kings 8:23", // Apr 21: 1 Kings 8
  "1 Kings 9:3", // Apr 22: 1 Kings 9-10
  "1 Kings 11:38", // Apr 23: 1 Kings 11-12
  "1 Kings 13:6", // Apr 24: 1 Kings 13-14
  "1 Kings 15:11-12", // Apr 25: 1 Kings 15-16
  "1 Kings 18:21", // Apr 26: 1 Kings 17-18
  "1 Kings 19:18", // Apr 27: 1 Kings 19-20
  "1 Kings 22:14", // Apr 28: 1 Kings 21-22
  "2 Kings 2:9", // Apr 29: 2 Kings 1-3
  "2 Kings 5:13", // Apr 30: 2 Kings 4-5

  // ---------- May ----------
  "2 Kings 6:16", // May 1: 2 Kings 6-8
  "2 Kings 10:31", // May 2: 2 Kings 9-10
  "2 Kings 13:23", // May 3: 2 Kings 11-13
  "2 Kings 14:26", // May 4: 2 Kings 14-16
  "2 Kings 18:5-6", // May 5: 2 Kings 17-18
  "2 Kings 20:5", // May 6: 2 Kings 19-21
  "2 Kings 22:2", // May 7: 2 Kings 22-23
  "2 Kings 24:3-4", // May 8: 2 Kings 24-25
  "1 Chronicles 4:10", // May 9: 1 Chronicles 1-4
  "1 Chronicles 5:20", // May 10: 1 Chronicles 5-6
  "1 Chronicles 9:1", // May 11: 1 Chronicles 7-9
  "1 Chronicles 10:13", // May 12: 1 Chronicles 10-12
  "1 Chronicles 16:34", // May 13: 1 Chronicles 13-16
  "1 Chronicles 19:13", // May 14: 1 Chronicles 17-20
  "1 Chronicles 22:13", // May 15: 1 Chronicles 21-23
  "1 Chronicles 27:1", // May 16: 1 Chronicles 24-27
  "1 Chronicles 28:9", // May 17: 1 Chronicles 28-29
  "2 Chronicles 2:5", // May 18: 2 Chronicles 1-4
  "2 Chronicles 7:14", // May 19: 2 Chronicles 5-7
  "2 Chronicles 9:7", // May 20: 2 Chronicles 8-11
  "2 Chronicles 15:2", // May 21: 2 Chronicles 12-15
  "2 Chronicles 16:9", // May 22: 2 Chronicles 16-18
  "2 Chronicles 20:15", // May 23: 2 Chronicles 19-21
  "2 Chronicles 24:20", // May 24: 2 Chronicles 22-24
  "2 Chronicles 25:9", // May 25: 2 Chronicles 25-27
  "2 Chronicles 29:11", // May 26: 2 Chronicles 28-29
  "2 Chronicles 32:7-8", // May 27: 2 Chronicles 30-32
  "2 Chronicles 33:12-13", // May 28: 2 Chronicles 33-34
  "2 Chronicles 36:23", // May 29: 2 Chronicles 35-36
  "Ezra 3:11", // May 30: Ezra 1-3
  "Ezra 6:22", // May 31: Ezra 4-6

  // June through November are still to come; those days show a verse from the older general list.

  // ---------- December ----------
  "2 Corinthians 4:16", // Dec 1: 2 Corinthians 1-4
  "2 Corinthians 5:17", // Dec 2: 2 Corinthians 5-9
  "2 Corinthians 12:9", // Dec 3: 2 Corinthians 10-13
  "Galatians 2:20", // Dec 4: Galatians 1-3
  "Galatians 5:22-23", // Dec 5: Galatians 4-6
  "Ephesians 2:8-9", // Dec 6: Ephesians 1-3
  "Ephesians 4:32", // Dec 7: Ephesians 4-6
  "Philippians 4:6-7", // Dec 8: Philippians 1-4
  "Colossians 3:17", // Dec 9: Colossians 1-4
  "1 Thessalonians 5:16-18", // Dec 10: 1 Thessalonians 1-5
  "2 Thessalonians 2:3", // Dec 11: 2 Thessalonians 1-3
  "1 Timothy 1:15", // Dec 12: 1 Timothy 1-6
  "2 Timothy 3:16-17", // Dec 13: 2 Timothy 1-4
  "Titus 2:13-14", // Dec 14: Titus 1-3
  "Philemon 1:21", // Dec 15: Philemon
  "Hebrews 4:16", // Dec 16: Hebrews 1-6
  "Hebrews 10:24-25", // Dec 17: Hebrews 7-10
  "Hebrews 11:1", // Dec 18: Hebrews 11-13
  "James 1:22", // Dec 19: James 1-5
  "1 Peter 2:9-10", // Dec 20: 1 Peter 1-2
  "1 Peter 5:7", // Dec 21: 1 Peter 3-5
  "2 Peter 3:9", // Dec 22: 2 Peter 1-3
  "1 John 1:9", // Dec 23: 1 John 1-3
  "1 John 4:9-10", // Dec 24: 1 John 4-5
  "2 John 1:7", // Dec 25: 2 John, 3 John, Jude
  "Revelation 3:20", // Dec 26: Revelation 1-3
  "Revelation 5:12", // Dec 27: Revelation 4-8
  "Revelation 11:15", // Dec 28: Revelation 9-12
  "Revelation 14:12", // Dec 29: Revelation 13-16
  "Revelation 19:6", // Dec 30: Revelation 17-19
  "Revelation 22:20-21", // Dec 31: Revelation 20-22
];
