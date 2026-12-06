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

  const pay = {
    1: "Rails & messaging: SWIFT gpi, ISO 20022 (pain.001, pacs.008, camt.053), correspondent banking, nostro/vostro",
    2: "Domestic rails at each end: Canada (Interac e-Transfer, EFT, Lynx, RTR), Nigeria (NIBSS NIP, CBN rules), East Africa mobile money (M-Pesa, TZS wallets)",
    3: "Compliance from source documents: FINTRAC & PCMLTFA (LCTR, EFTR, STR, travel rule), sanctions screening, CBN AML rules",
    4: "FX, liquidity & settlement: prefunding, treasury, netting, FX spread vs fees, hedging, reconciliation breaks",
    5: "Case study: one company's model and unit economics (Wise, Remitly, Flutterwave, Thunes, LemFi, Stripe). Write one page"
  };
  const build = {
    1: W("Backend Engineering", "Next Backend session (details below the hour in the Daily Log)", "backend"),
    2: W("Data Engineering", "Next Data engineering session (details below the hour in the Daily Log)", "data"),
    3: W("Backend Engineering", "Next Backend session (details below the hour in the Daily Log)", "backend"),
    4: W("Data Engineering", "Next Data engineering session (details below the hour in the Daily Log)", "data"),
    5: W("Backend Engineering", "Next Backend session (details below the hour in the Daily Log)", "backend")
  };
  const ai = {
    1: "ML foundations: one concept in depth (e.g. gradient boosting, class imbalance, evaluation metrics) and implement it",
    2: "Applied ML in payments: fraud/anomaly detection on transaction data, built in a notebook",
    3: "LLMs & agents: RAG, evaluation, guardrails; where AI fits in ops and compliance workflows",
    4: "Data & AI governance: OSFI E-23 model risk, NIST AI RMF, EU AI Act, PIPEDA, data lineage and quality",
    5: "Portfolio project: build, then write up what you learned (post-ready)"
  };
  const mid = {   // 10:00: job search most days, hands-on AI/ML on Tue/Thu
    1: W("Job Search & Interview Prep", "Applications: 2–3 tailored applications from your target list (mid-size and tier-1); log each one"),
    2: W("AI/ML & Governance", "Next ML lab session", "lab"),
    3: W("Job Search & Interview Prep", "Next interview-prep session", "interview"),
    4: W("AI/ML & Governance", "Next ML lab session", "lab"),
    5: W("Job Search & Interview Prep", "Networking: message 2 people at target firms; follow up on open applications")
  };
  const fs = {    // 15:00 financial services research
    1: "Topic of the month (stablecoins & tokenised deposits, real-time payments, open banking in Canada, AI in banking): read primary sources",
    2: "Regulators & central banks: what's changing (Bank of Canada, FINTRAC, CBN, BIS, FATF)",
    3: "Market watch: new products, funding rounds and M&A in cross-border payments; who's winning and why",
    4: "Write 300 words: what changed this week and what it means 5–10 years out",
    5: "Publish: turn the week's notes into a LinkedIn post or short article"
  };
  const eve = {   // 19:00
    1: W("General Knowledge", "Next general-knowledge session", "gk"),
    2: W("General Knowledge", "Next general-knowledge session", "gk"),
    3: W("General Knowledge", "Next general-knowledge session", "gk"),
    4: W("General Knowledge", "Next general-knowledge session", "gk"),
    5: W("Social Interaction", "Friday evening with people")
  };

  // Switch Hub work is concentrated 11:00–14:00; the rest of the 9–5 window is study.
  // When work runs over, swap it with a study block and log what really happened.
  function weekday(d) {
    return [
      SLEEP, SLEEP, SLEEP, SLEEP,
      W("Prayer", "Prayer and scripture. Write today's top 3"),
      W("Payments Infrastructure", "Next Payments session", "pay"),
      build[d],
      W("Exercise", "Workout. Podcast on economics, philosophy or health"),
      W("French", "Next French session, over breakfast", "french"),
      W("AI/ML & Governance", "Next AI/ML & governance session", "ai"),
      mid[d],
      W("Switch Hub Ops", "Peak work window: the day's priority ops/reporting task first"),
      W("Switch Hub Ops", "Team check-ins, escalations, messages"),
      W("Switch Hub Ops", "Close out: handovers, tomorrow's priorities, inbox zero"),
      W("Meals", "Lunch away from the desk + 10-minute walk"),
      (d <= 3 ? W("Financial Services Research", "Next research session", "fs") : W("Financial Services Research", fs[d])),
      W("Payments Infrastructure", "Apply it: use this morning's topic at work (fix a process, write a query, report or doc) and note the result"),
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
    W("Payments Infrastructure", "Next Payments session (catch-up if you carried any over)", "pay"),
    W("Payments Infrastructure", "Write a one-page explainer as if teaching a new hire (articulation practice)"),
    W("Exercise", "Long workout or run"),
    W("Meals", "Breakfast"),
    W("French", "Next French session (catch-up if behind)", "french"),
    W("Job Search & Interview Prep", "Next interview-prep session", "interview"),
    W("Job Search & Interview Prep", "Networking: message 3 people at target firms; post one insight from the week on LinkedIn"),
    W("Meals", "Lunch"),
    W("AI/ML & Governance", "Next ML lab session", "lab"),
    W("AI/ML & Governance", "Next ML lab session", "lab"),
    W("Social Interaction", "Friends, family, community"),
    W("Social Interaction", ""),
    W("Financial Services Research", "Weekly synthesis memo: one page you could publish"),
    W("Meals", "Dinner"),
    W("General Knowledge", "Free reading: anything you enjoy"),
    W("Rest", "Free time"),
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
    W("Social Interaction", ""),
    W("Rest", "Nap or genuine rest: recovery is part of the plan"),
    W("General Knowledge", "Next general-knowledge session", "gk"),
    W("French", "Light immersion: a film, music or podcast in French"),
    W("Meals", "Dinner"),
    W("Job Search & Interview Prep", "Plan the week: applications, interviews, CV updates"),
    W("Weekly Review", "Review the week in the Plan and Dashboard tabs; set next week's top 3 goals and study topics"),
    W("Rest", "Wind down early"),
    SLEEP, SLEEP
  ];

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
