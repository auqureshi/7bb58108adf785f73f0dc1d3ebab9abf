/* The current session plus the program and progress snapshot.
   The coach rewrites this file for every new session (see CLAUDE.md, Workflow A). */
window.ATHLETES = [
  { id: 'ali', name: 'Ali' },
  { id: 'aamna', name: 'Aamna' }
];

window.SESSION = {
  id: '2026-12-19_W6S3_ali_pull2',
  week: 6, num: 3,
  date: '2026-12-19', dateLabel: 'Sat 19 Dec 2026',
  title: 'Pull Day II',
  athletes: ['ali'],
  type: 'Solo · Ali', template: 'Strength · pull (back, rear shoulders, biceps)', phase: 'Week 6 · strength',
  minutes: 55, rpe: '7–8', restSecs: 120,
  brief: 'Round two of the rotation. It\u2019s the same main lifts as last Saturday, so you can beat them: one more pull-up set, and the last set of each exercise stops with only 2 reps left. New today: the close-grip pulldown and the rear-delt fly machine from your Predrag back days.',
  jobs: ['5 sets of pull-ups', 'Beat last Saturday\u2019s row', 'Close-grip pulldown + rear-delt fly', 'Curl + hammer superset'],
  note: 'Progression: wherever last Saturday\u2019s top set reached the top of the rep range, add 2.5–5 kg (or one pin). Warm-up sets first, as always. Rest 2 min on A and B.',
  warmup: {
    minutes: 7,
    cardio: '5 min easy rower.',
    items: [
      { ex: 'band-pull-apart', dose: '× 20' },
      { ex: 'cat-cow', dose: '× 6' },
      { ex: 'inchworm', dose: '× 4' }
    ]
  },
  blocks: [
    {
      id: 'A', format: 'Heavy sets', rounds: 5, minutes: 12, rest: 120,
      how: '2 warm-up sets, then 5 working sets (one more than last time). Rest 2 min.',
      items: [
        { code: 'A1', ex: 'pull-up', sets: 5, reps: '4–6', rpe: '7–8', unit: 'kg assistance (blank = strict)',
          variants: ['Strict', 'Assisted machine', 'Band-assisted', 'Slow negatives (3–5 s down)'],
          past: { ali: 'Predrag days: 5 strict × 4 sets (Mar 2022)' },
          tip: { ali: 'Strict if you managed 4+ clean reps last week. If assisted, use about 5 kg less assistance than last time' } }
      ]
    },
    {
      id: 'B', format: 'Heavy sets', rounds: 4, minutes: 10, rest: 120,
      how: '2 warm-up sets, then 4 working sets. Rest 2 min.',
      items: [
        { code: 'B1', ex: 'cable-row', sets: 4, reps: '6–8', rpe: '7–8', unit: 'kg',
          start: { ali: '52.5' }, past: { ali: 'Last Saturday\u2019s start guess: 50 kg · Predrag days: 45 kg × 12 × 3' },
          tip: { ali: 'If 8 reps were easy last time, add 2.5–5 kg' } }
      ]
    },
    {
      id: 'C', format: 'Superset', rounds: 3, minutes: 12, rest: 90,
      how: 'Close-grip pulldown, straight into the rear-delt fly, then rest 90 s.',
      items: [
        { code: 'C1', ex: 'lat-pulldown', sets: 3, reps: '10', rpe: '7–8', unit: 'kg',
          variants: ['Close grip (V-handle)', 'Wide grip'],
          start: { ali: '42.5' }, past: { ali: 'Predrag days: close grip 45 kg × 12 × 4' },
          tip: { ali: 'Close grip: pull the handle to your upper chest, elbows tight to your sides, hold 1 s' } },
        { code: 'C2', ex: 'rear-delt-fly', sets: 3, reps: '12–15', rpe: '7–8', unit: 'kg (pin)',
          past: { ali: 'Predrag days: machine back fly 40 kg × 12 × 4' },
          tip: { ali: 'Squeeze your shoulder blades for 1 s, no shrugging' } }
      ]
    },
    {
      id: 'D', format: 'Superset', rounds: 3, minutes: 8, rest: 60,
      how: 'Cable curl, straight into hammer curl, then rest 60 s. Same as last week, so beat it by a rep or a little weight.',
      items: [
        { code: 'D1', ex: 'cable-curl', sets: 3, reps: '8–10', rpe: '7–8', unit: 'kg',
          tip: { ali: 'Last week\u2019s weight: aim for 10 reps on every set, or add a pin if you got 10 last time' } },
        { code: 'D2', ex: 'hammer-curl', sets: 3, reps: '10', rpe: '7–8', unit: 'kg (each DB)',
          start: { ali: '10' }, past: { ali: 'Predrag days: 8 kg × 15' } }
      ]
    }
  ],
  finisher: null,
  cooldown: {
    minutes: 3,
    items: [
      { ex: 'childs-pose', dose: '45 s, reach to each side' },
      { ex: 'chest-stretch', dose: '30 s / side' }
    ],
    extra: 'Optional, for the fat-loss goal: 10 min incline walk at chatting pace.'
  },
  planB: 'Short on time (30 min): Blocks A and B, then 2 rounds of Block D.',
  swaps: [
    ['Pull-up', 'Heavy lat pulldown 5 × 6'],
    ['Seated cable row', 'Chest-supported row machine'],
    ['Close-grip pulldown', '1-arm DB row 3 × 8 / side'],
    ['Rear-delt fly machine', 'Face pull 3 × 15'],
    ['Cable curl', 'DB or EZ-bar curl'],
    ['Hammer curl', 'Rope hammer curl on the cable']
  ],
  after: [
    'Log every working set as weight × reps, so next Saturday can beat it.',
    'Protein at every meal, and get your steps in.',
    'Send the coach your reports (cards at the top of the app), or just text your top set for each lift.'
  ],
  next: 'Next solo day: Push Day II (bench and shoulder press, beating Tuesday\u2019s numbers). Next together session: the fat-loss circuit with Aamna.'
};

/* Earlier sessions, kept so an unsent report can still be built from logs saved on the phone. */
window.PAST_SESSIONS = [
  {
    id: '2026-12-17_W6S2_ali_legs', week: 6, num: 2, type: 'Solo · Ali', athletes: ['ali'], dateLabel: 'Thu 17 Dec 2026', title: 'Leg Day',
    warmup: { items: [1, 2, 3] },
    cooldown: { items: [1, 2] },
    blocks: [
      { items: [{ code: 'A1', ex: 'leg-press', sets: 4, reps: '6–8', unit: 'kg (plates or pin)' }] },
      { items: [{ code: 'B1', ex: 'db-rdl', sets: 3, reps: '8', unit: 'kg (each DB)' }] },
      { items: [
        { code: 'C1', ex: 'leg-extension', sets: 3, reps: '12', unit: 'kg (pin)' },
        { code: 'C2', ex: 'leg-curl', sets: 3, reps: '12', unit: 'kg (pin)' }
      ] },
      { items: [{ code: 'D1', ex: 'calf-press', sets: 3, reps: '15', unit: 'kg' }] }
    ],
    finisher: null
  },
  {
    id: '2026-12-15_W6S1_ali_push', week: 6, num: 1, type: 'Solo · Ali', athletes: ['ali'], dateLabel: 'Tue 15 Dec 2026', title: 'Push Day',
    warmup: { items: [1, 2, 3] },
    cooldown: { items: [1, 2] },
    blocks: [
      { items: [{ code: 'A1', ex: 'db-bench', sets: 4, reps: '6–8', unit: 'kg (each DB)' }] },
      { items: [{ code: 'B1', ex: 'shoulder-press-machine', sets: 4, reps: '6–8', unit: 'kg (pin)' }] },
      { items: [
        { code: 'C1', ex: 'pec-deck', sets: 3, reps: '12', unit: 'kg (pin)' },
        { code: 'C2', ex: 'lateral-raise', sets: 3, reps: '12–15', unit: 'kg (each DB)' }
      ] },
      { items: [
        { code: 'D1', ex: 'triceps-pushdown', sets: 3, reps: '10–12', unit: 'kg' },
        { code: 'D2', ex: 'overhead-triceps', sets: 3, reps: '12', unit: 'kg' }
      ] }
    ],
    finisher: null
  },
  {
    id: '2026-12-12_W5S2_ali_pull', week: 5, num: 2, type: 'Solo · Ali', athletes: ['ali'], dateLabel: 'Sat 12 Dec 2026', title: 'Pull Day',
    warmup: { items: [1, 2, 3] },
    cooldown: { items: [1, 2] },
    blocks: [
      { items: [{ code: 'A1', ex: 'pull-up', sets: 4, reps: '4–6', unit: 'kg assistance (blank = strict)', variants: ['Strict', 'Assisted machine', 'Band-assisted', 'Slow negatives (3–5 s down)'] }] },
      { items: [{ code: 'B1', ex: 'cable-row', sets: 4, reps: '6–8', unit: 'kg' }] },
      { items: [
        { code: 'C1', ex: 'db-row', sets: 3, reps: '8 / side', unit: 'kg' },
        { code: 'C2', ex: 'face-pull', sets: 3, reps: '12–15', unit: 'kg' }
      ] },
      { items: [
        { code: 'D1', ex: 'cable-curl', sets: 3, reps: '8–10', unit: 'kg' },
        { code: 'D2', ex: 'hammer-curl', sets: 3, reps: '10', unit: 'kg (each DB)' }
      ] }
    ],
    finisher: null
  },
  {
    id: '2026-12-12_W5S2_ali', week: 5, num: 2, type: 'Solo · Ali', athletes: ['ali'], dateLabel: 'Sat 12 Dec 2026', title: 'Heavy Day (switched to Pull Day)',
    warmup: { items: [1, 2, 3] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [{ code: 'A1', ex: 'leg-press', sets: 4, reps: '6–8', unit: 'kg (plates or pin)' }] },
      { items: [
        { code: 'B1', ex: 'pull-up', sets: 4, reps: '4–6', unit: 'kg assistance (blank = strict)', variants: ['Strict', 'Assisted machine', 'Band-assisted', 'Slow negatives (3–5 s down)'] },
        { code: 'B2', ex: 'db-bench', sets: 4, reps: '6–8', unit: 'kg (each DB)' }
      ] },
      { items: [
        { code: 'C1', ex: 'cable-row', sets: 3, reps: '8', unit: 'kg' },
        { code: 'C2', ex: 'shoulder-press-machine', sets: 3, reps: '8', unit: 'kg (pin)' }
      ] }
    ],
    finisher: null
  },
  {
    id: '2026-12-11_W5S1', week: 5, num: 1, type: 'Together', dateLabel: 'Fri 11 Dec 2026', title: 'Burn & Build',
    warmup: { items: [1, 2, 3] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'leg-press', sets: 3, reps: '12–15', unit: 'kg (plates or pin)' },
        { code: 'A2', ex: 'lat-pulldown', sets: 3, reps: '12–15', unit: 'kg' }
      ] },
      { items: [
        { code: 'B1', ex: 'chest-press-machine', sets: 3, reps: '12–15', unit: 'kg (pin)' },
        { code: 'B2', ex: 'cable-row', sets: 3, reps: '12–15', unit: 'kg' }
      ] },
      { items: [
        { code: 'C1', ex: 'leg-curl', sets: 3, reps: '12–15', unit: 'kg (pin)' },
        { code: 'C2', ex: 'shoulder-press-machine', sets: 3, reps: '12–15', unit: 'kg (pin)' }
      ] }
    ],
    finisher: { type: 'intervals', name: 'Fat-Burn Bike', sets: 1, rounds: 8 }
  },
  {
    id: '2026-11-21_W2S1', week: 2, num: 1, type: 'Together', dateLabel: 'Sat 21 Nov 2026', title: 'Shoulders & Back',
    warmup: { items: [1, 2, 3, 4] },
    cooldown: { items: [1, 2] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'shoulder-press-machine', sets: 3, reps: '10', unit: 'kg (pin)' },
        { code: 'A2', ex: 'lat-pulldown', sets: 3, reps: '10', unit: 'kg' }
      ] },
      { items: [
        { code: 'B1', ex: 'cable-row', sets: 3, reps: '10', unit: 'kg' },
        { code: 'B2', ex: 'lateral-raise', sets: 3, reps: '12–15', unit: 'kg (each DB)' }
      ] },
      { items: [
        { code: 'C1', ex: 'face-pull', sets: 3, reps: '15', unit: 'kg' },
        { code: 'C2', ex: 'back-extension', sets: 3, reps: '12', unit: 'kg plate at chest (blank = bodyweight)' }
      ] }
    ],
    finisher: { type: 'intervals', name: 'Predrag Rounds', sets: 2, rounds: 3 }
  },
  {
    id: '2026-11-13_W1S4m', week: 1, num: 4, type: 'Together', dateLabel: 'Fri 13 Nov 2026', title: 'Machine Day',
    warmup: { items: [1, 2, 3, 4] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'leg-press', sets: 3, reps: '12', unit: 'kg (plates or pin)' },
        { code: 'A2', ex: 'lat-pulldown', sets: 3, reps: '12', unit: 'kg' }
      ] },
      { items: [
        { code: 'B1', ex: 'chest-press-machine', sets: 3, reps: '12', unit: 'kg (pin)' },
        { code: 'B2', ex: 'cable-row', sets: 3, reps: '12', unit: 'kg' }
      ] },
      { items: [
        { code: 'C1', ex: 'shoulder-press-machine', sets: 3, reps: '12', unit: 'kg (pin)' },
        { code: 'C2', ex: 'leg-curl', sets: 3, reps: '12', unit: 'kg (pin)' }
      ] },
      { items: [
        { code: 'D1', ex: 'cable-curl', sets: 2, reps: '15', unit: 'kg' },
        { code: 'D2', ex: 'triceps-pushdown', sets: 2, reps: '15', unit: 'kg' }
      ] }
    ],
    finisher: { type: 'intervals', name: 'Bike Finish', sets: 1, rounds: 6 }
  },
  {
    id: '2026-11-13_W1S4', week: 1, num: 4, type: 'Together', dateLabel: 'Fri 13 Nov 2026', title: 'Tag Team (switched to machines)',
    warmup: { items: [1, 2, 3, 4, 5, 6] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [{ code: 'A1', ex: 'med-ball-chest-pass', sets: 3, reps: '8 throws each', unit: 'kg ball' }] },
      { items: [
        { code: 'B1', ex: 'reverse-lunge', sets: 3, reps: '8 / side', unit: 'kg (each DB, blank = bodyweight)' },
        { code: 'B2', ex: 'push-up', sets: 3, reps: '8–12', unit: 'pick your version', noWeight: true, variants: ['Floor', 'Feet on a bench (harder)', 'Hands on a bench', 'Hands on a Smith bar', 'Knees'] }
      ] },
      { items: [
        { code: 'C1', ex: 'kb-swing', sets: 3, reps: '12', unit: 'kg' },
        { code: 'C2', ex: 'landmine-rotation', sets: 3, reps: '8 / side', unit: 'kg added (blank = bar only)' }
      ] }
    ],
    finisher: { type: 'relay', name: 'Tag Team Relay', legs: 10, leg: '1 round' }
  },
  {
    id: '2026-11-10_W1S3_aamna', week: 1, num: 3, type: 'Solo · Aamna', athletes: ['aamna'], dateLabel: 'Tue 10 Nov 2026', title: 'Solo Strong',
    warmup: { items: [1, 2, 3, 4, 5] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'goblet-squat', sets: 3, reps: '10', unit: 'kg' },
        { code: 'A2', ex: 'cable-row', sets: 3, reps: '12', unit: 'kg' }
      ] },
      { items: [
        { code: 'B1', ex: 'step-up', sets: 3, reps: '8 / side', unit: 'kg (each DB, blank = bodyweight)' },
        { code: 'B2', ex: 'push-up', sets: 3, reps: '8–10', unit: 'pick your height', noWeight: true, variants: ['Hands on a bench', 'Hands on a Smith bar (higher = easier)', 'Knees on the floor', 'Full push-up'] }
      ] },
      { items: [
        { code: 'C1', ex: 'pallof-press', sets: 2, reps: '10 / side', unit: 'kg' },
        { code: 'C2', ex: 'farmer-carry', sets: 2, reps: '30–40 m', unit: 'kg per hand' }
      ] }
    ],
    finisher: { type: 'intervals', name: 'Row Strong', sets: 1, rounds: 6 }
  },
  {
    id: '2026-11-08_W1S2', week: 1, num: 2, type: 'Together', dateLabel: 'Sun 8 Nov 2026', title: 'Round Two',
    warmup: { items: [1, 2, 3, 4, 5, 6] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'back-extension', sets: 3, reps: '12', unit: 'kg plate at chest (blank = bodyweight)' },
        { code: 'A2', ex: 'pull-up', sets: 3, reps: '5–6', unit: 'kg assistance (blank = strict)', variants: ['Assisted machine', 'Band-assisted', 'Strict', 'Slow negatives (3–5 s down)'] }
      ] },
      { items: [
        { code: 'B1', ex: 'half-kneeling-press', sets: 3, reps: '8 / side', unit: 'kg' },
        { code: 'B2', ex: 'face-pull', sets: 3, reps: '15', unit: 'kg' }
      ] },
      { items: [
        { code: 'C1', ex: 'landmine-rotation', sets: 2, reps: '8 / side', unit: 'kg added (blank = bar only)' },
        { code: 'C2', ex: 'farmer-carry', sets: 2, reps: '30 m / side', unit: 'kg', variants: ['Suitcase (one hand)', 'Farmer (two hands)'] },
        { code: 'C3', ex: 'side-plank', sets: 2, reps: '20–30 s / side', unit: 'hold', noWeight: true }
      ] }
    ],
    finisher: { type: 'intervals', name: 'Predrag Rounds', sets: 2, rounds: 3 }
  },
  {
    id: '2026-11-07_W1S1', week: 1, num: 1, type: 'Together', dateLabel: 'Sat 7 Nov 2026', title: 'We’re Back',
    warmup: { items: [1, 2, 3, 4, 5, 6, 7] },
    cooldown: { items: [1, 2, 3] },
    blocks: [
      { items: [
        { code: 'A1', ex: 'goblet-squat', sets: 3, reps: '10', unit: 'kg' },
        { code: 'A2', ex: 'db-row', sets: 3, reps: '10 / side', unit: 'kg' }
      ] },
      { items: [
        { code: 'B1', ex: 'db-rdl', sets: 3, reps: '10', unit: 'kg (each DB)' },
        { code: 'B2', ex: 'db-bench', sets: 3, reps: '10', unit: 'kg (each DB)', variants: ['DB bench', 'Incline push-up', 'Push-up'] }
      ] },
      { items: [
        { code: 'C1', ex: 'lat-pulldown', sets: 2, reps: '12', unit: 'kg' },
        { code: 'C2', ex: 'reverse-lunge', sets: 2, reps: '6 / side', unit: 'kg (blank = bodyweight)' },
        { code: 'C3', ex: 'farmer-carry', sets: 2, reps: '30–40 m', unit: 'kg per hand' }
      ] }
    ],
    finisher: { type: 'relay', name: 'Comeback Relay', legs: 8, leg: '250 m' }
  }
];

window.PLAN = {
  currentWeek: 6,
  weeks: [
    { w: 1, dates: '7–15 Nov', phase: 'reentry', note: 'Kickoff · RPE 6' },
    { w: 2, dates: '16–22 Nov', phase: 'reentry', note: 'RPE 7 · benchmarks' },
    { w: 3, dates: '23–29 Nov', phase: 'reentry', note: 'RPE 7–8 · barbells back' },
    { w: 4, dates: '30 Nov–6 Dec', phase: 'build' },
    { w: 5, dates: '7–13 Dec', phase: 'build' },
    { w: 6, dates: '14–20 Dec', phase: 'build' },
    { w: 7, dates: '21–27 Dec', phase: 'build', note: 'Re-test' },
    { w: 8, dates: '28 Dec–3 Jan', phase: 'deload', note: 'New Year' },
    { w: 9, dates: '4–10 Jan', phase: 'power' },
    { w: 10, dates: '11–17 Jan', phase: 'power' },
    { w: 11, dates: '18–24 Jan', phase: 'power', note: 'Heavier' },
    { w: 12, dates: '25–31 Jan', phase: 'power' },
    { w: 13, dates: '1–7 Feb', phase: 'test', note: 'Final tests' }
  ],
  phases: {
    reentry: { name: 'Re-Entry', weeks: '1–3', feel: 'Easier than you want. Technique, baselines, rebuilding your joints’ tolerance.', rx: '3 × 8–10 at RPE 6 → 7 → 7–8. No failure.' },
    build: { name: 'Build', weeks: '4–7', feel: 'Weights go up every week. Barbells are back. Intervals get spicy.', rx: '4 × 6–8 at RPE 7–8, adding load.' },
    deload: { name: 'Deload', weeks: '8', feel: 'Half the volume over New Year. Recharge and come back hungry.', rx: 'Half the sets, ~90% of the load.' },
    power: { name: 'Strength & Power', weeks: '9–12', feel: 'Heavy 5 × 5s, jumps, throws and partner workouts.', rx: '5 × 5 → 5 × 3–5 at RPE 8.' },
    test: { name: 'Test & Celebrate', weeks: '13', feel: 'Benchmarks against Week 2, photos, then we plan the next block.', rx: 'Tests plus an easy week.' }
  },
  targets: { ali: '3–4 sessions / week', aamna: '2–3 sessions / week', min: 'Minimum 2 each, every week' }
};

window.PROGRESS = {
  updated: '2026-12-19',
  sessions: { ali: 2, aamna: 2, together: 2 },
  streakWeeks: { ali: 0, aamna: 0 },
  prs: { ali: 0, aamna: 0 },
  history: 'New priority from 11 Dec: lose weight and keep muscle. Full-body machine circuits, intervals, protein, steps.',
  nextMilestone: 'Send today\u2019s report plus your weight and height, so the coach can set calorie and protein targets and log your first PRs'
};
