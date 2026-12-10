// Rhythm Ledger: suggested weekly timetable.
// Built around: 04:00 wake, 22:00 sleep, remote 9–5 window; Switch Hub work is concentrated 11:00–14:00.
// Priorities, in order:
//   1 Payments infrastructure: cross-border ops, compliance, backend & data engineering
//   2 ML/AI development, data & AI governance
//   3 Job search & interview prep (mid-size and tier-1 firms)
//   4 French
//   5 Financial services research: where the industry goes in the next 5–10 years
//   6 General knowledge: philosophy, economics, health, religion, politics
// Hardest thinking goes in the 05:00–07:00 block, before work, when focus is highest.
// Every study block ends with ~10 minutes of output (a note, a summary said aloud, a commit),
// because explaining what you learned is how you become articulate, not just informed.
// You can edit everything in the app's Plan tab; your edits sync and replace these defaults.
(function () {
  const W = (a, f, st) => ({ activity: a, focus: f || "", stream: st || "" });   // st = syllabus queue (syllabus.js)
  const SLEEP = W("Sleep", "Phone out of the bedroom");

  // Deep work comes in 2-hour blocks (one syllabus session each): 05–07, 09–11 and 15–17 on weekdays.
  // Each weekday covers three subjects in depth instead of six in a rush.
  // French and general knowledge stay at 1 hour: short daily practice suits them.
  const B = (a, st, f) => [W(a, f || "2-hour block: next session (details in the Daily Log)", st), W(a, "Same block, continued", st)];
  // Two themes a week, fewer switches a day:
  //   Mon–Wed: payments infrastructure + AI/ML (compliance, governance, fraud, risk)
  //   Thu–Sun: data engineering + backend engineering
  // Interview prep keeps three blocks; Thursday afternoon is a catch-up buffer.
  const blockA = { 1: B("Payments Infrastructure", "pay"), 2: B("Payments Infrastructure", "pay"), 3: B("Payments Infrastructure", "pay"), 4: B("Data Engineering", "data"), 5: B("Data Engineering", "data") };
  const blockB = { 1: B("AI/ML & Governance", "ai"), 2: B("AI/ML & Governance", "lab", "2-hour block: next ML lab session"), 3: B("AI/ML & Governance", "ai"), 4: B("Backend Engineering", "backend"), 5: B("Backend Engineering", "backend") };
  const blockC = {
    1: B("Job Search & Interview Prep", "interview"),
    2: B("Financial Services Research", "fs"),
    3: B("Job Search & Interview Prep", "interview"),
    4: [W("Rest", "Buffer: finish anything carried over this week, or rest. No new material"), W("Rest", "")],
    5: B("Job Search & Interview Prep", "interview")
  };
  const eve = {   // 19:00, 1 hour
    1: W("Job Search & Interview Prep", "Apply: one tailored application to a target posting (Scotiabank, TD, CIBC, EQ), using your requirements matrix; log it"),
    2: W("Rest", "Free time"),
    3: W("Job Search & Interview Prep", "Networking: message 2 people in the teams behind your target postings; follow up on open applications"),
    4: W("Rest", "Free time"),
    5: W("Social Interaction", "Friday evening with people")
  };

  // Switch Hub work is concentrated 11:00–14:00. When work runs over, swap it with a block and log what really happened.
  function weekday(d) {
    return [
      SLEEP, SLEEP, SLEEP, SLEEP,
      W("Prayer", "Prayer and scripture. Write today's top 3"),
      ...blockA[d],
      W("Exercise", "Workout. Podcast on economics, philosophy or health"),
      W("French", "Next French session, over breakfast", "french"),
      ...blockB[d],
      W("Switch Hub Ops", "Peak work window: the day's priority ops/reporting task first"),
      W("Switch Hub Ops", "Team check-ins, escalations, messages"),
      W("Switch Hub Ops", "Close out: handovers, tomorrow's priorities, inbox zero"),
      W("Meals", "Lunch away from the desk + 10-minute walk"),
      ...blockC[d],
      W("Rest", "Off screens: walk, decompress"),
      W("Meals", "Dinner with people; call family or a friend"),
      eve[d],
      W("Rest", "Free time: family, hobbies, nothing scheduled"),
      W("Bible Study", "Bible study, then 10 min: tap Review my day and set tomorrow's top 3"),
      SLEEP, SLEEP
    ];
  }

  const saturday = [
    SLEEP, SLEEP, SLEEP, SLEEP,
    W("Prayer", "Prayer and scripture"),
    ...B("Data Engineering", "data", "2-hour block: next Data engineering session"),
    W("Exercise", "Long workout or run"),
    W("Meals", "Breakfast"),
    W("French", "Next French session (catch-up if behind)", "french"),
    ...B("Backend Engineering", "backend", "2-hour block: next Backend session"),
    W("Meals", "Lunch"),
    W("Social Interaction", "Friends, family, community"),
    W("Social Interaction", ""),
    W("Rest", "Free afternoon"),
    W("Rest", ""),
    W("Rest", ""),
    W("Meals", "Dinner"),
    W("Rest", "Free time"),
    W("Rest", ""),
    W("Bible Study", "Bible study"),
    SLEEP, SLEEP
  ];

  const sunday = [
    SLEEP, SLEEP, SLEEP, SLEEP,
    W("Prayer", "Prayer"),
    W("Bible Study", "Devotional study"),
    W("Rest", "Slow morning"),
    W("Exercise", "Light: walk or stretch"),
    W("Meals", "Breakfast"),
    W("Church", "Worship service"),
    W("Church", ""),
    W("Church", ""),
    W("Meals", "Lunch"),
    W("Social Interaction", "Family and friends"),
    W("Rest", "Nap or genuine rest"),
    ...B("Data Engineering", "data", "2-hour block: next Data engineering session"),
    W("French", "Light immersion: a film, music or podcast in French"),
    W("Meals", "Dinner"),
    W("Job Search & Interview Prep", "Plan the week: applications, interviews, CV updates"),
    W("Weekly Review", "Review the week in the Plan and Dashboard tabs; set next week's top 3 goals"),
    W("Rest", "Wind down early"),
    SLEEP, SLEEP
  ];

  window.RL_PLAN_VERSION = 5;   // bump when the suggested timetable changes shape
  window.RL_DEFAULT_PLAN = {
    0: sunday,
    1: weekday(1), 2: weekday(2), 3: weekday(3), 4: weekday(4), 5: weekday(5),
    6: saturday
  };

  // New activities this plan uses, with their default category.
  window.RL_PLAN_ACTIVITIES = {
    "Payments Infrastructure": "Productive",
    "Data Engineering": "Productive",
    "AI/ML & Governance": "Productive",
    "Job Search & Interview Prep": "Productive",
    "Financial Services Research": "Productive",
    "General Knowledge": "Productive",
    "Exercise": "Productive",
    "Church": "Productive",
    "Weekly Review": "Productive"
  };

  // Which priority each activity counts towards (used for weekly targets and the day review).
  window.RL_PRIORITIES = [
    { key: "P1", name: "Payments & engineering", acts: ["Payments Infrastructure", "Backend Engineering", "Data Engineering"] },
    { key: "P2", name: "AI/ML & governance", acts: ["AI/ML & Governance", "Risk & AI Security"] },
    { key: "P3", name: "Job search & interviews", acts: ["Job Search & Interview Prep"] },
    { key: "P4", name: "French", acts: ["French"] },
    { key: "P5", name: "Financial services research", acts: ["Financial Services Research"] },
    { key: "P6", name: "General knowledge", acts: ["General Knowledge", "Self Improvement"] },
    { key: "W", name: "Work", acts: ["Switch Hub Ops", "Translink Ops"] },
    { key: "F", name: "Faith", acts: ["Prayer", "Bible Study", "Church"] },
    { key: "H", name: "Health & people", acts: ["Exercise", "Social Interaction"] }
  ];
})();
