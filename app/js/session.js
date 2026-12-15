/* The current session plus the program and progress snapshot.
   The coach rewrites this file for every new session (see CLAUDE.md, Workflow A). */
window.ATHLETES = [
  { id: 'ali', name: 'Ali' },
  { id: 'aamna', name: 'Aamna' }
];

window.SESSION = {
  id: '2026-12-15_W6S1_ali_push',
  week: 6, num: 1,
  date: '2026-12-15', dateLabel: 'Tue 15 Dec 2026',
  title: 'Push Day',
  athletes: ['ali'],
  type: 'Solo · Ali', template: 'Strength · push (chest, shoulders, triceps)', phase: 'Week 6 · strength',
  minutes: 50, rpe: '7', restSecs: 120,
  brief: 'Push only: chest, shoulders and triceps. Two heavy presses first, then a chest-and-shoulder superset, then a triceps superset. The fly machine and overhead triceps are both from your Predrag days. Everything is safe to do alone.',
  jobs: ['Heavy DB bench', 'Heavy shoulder press', 'Fly + side raises', 'Triceps superset'],
  note: 'Strength rules: before the first set of each exercise, do 2 lighter warm-up sets (about 50% × 10, then 75% × 5). Working sets stop with about 2–3 reps left. Rest 2 min on A and B: the rest button is set to 120 s.',
  warmup: {
    minutes: 7,
    cardio: '5 min easy bike or cross-trainer.',
    items: [
      { ex: 'band-pull-apart', dose: '× 20' },
      { ex: 'inchworm', dose: '× 4, add a push-up' },
      { ex: 'cat-cow', dose: '× 6' }
    ]
  },
  blocks: [
    {
      id: 'A', format: 'Heavy sets', rounds: 4, minutes: 12, rest: 120,
      how: '2 warm-up sets, then 4 working sets. Rest 2 min.',
      items: [
        { code: 'A1', ex: 'db-bench', sets: 4, reps: '6–8', rpe: '7', unit: 'kg (each DB)',
          start: { ali: '16' }, past: { ali: 'Predrag days: barbell bench 40 kg' },
          tip: { ali: 'If 8 reps leave more than 3 in the tank, go up a pair next set' } }
      ]
    },
    {
      id: 'B', format: 'Heavy sets', rounds: 4, minutes: 10, rest: 120,
      how: '1–2 warm-up sets, then 4 working sets. Rest 2 min.',
      items: [
        { code: 'B1', ex: 'shoulder-press-machine', sets: 4, reps: '6–8', rpe: '7', unit: 'kg (pin)',
          past: { ali: 'Predrag days: barbell press ~30 kg × 4 sets' },
          tip: { ali: 'Back flat on the pad. Press up without shrugging' } }
      ]
    },
    {
      id: 'C', format: 'Superset', rounds: 3, minutes: 10, rest: 75,
      how: 'Fly machine, straight into lateral raises, then rest 60–90 s.',
      items: [
        { code: 'C1', ex: 'pec-deck', sets: 3, reps: '12', rpe: '7', unit: 'kg (pin)',
          tip: { ali: 'Squeeze 1 s with the handles together, open slowly' } },
        { code: 'C2', ex: 'lateral-raise', sets: 3, reps: '12–15', rpe: '7', unit: 'kg (each DB)',
          start: { ali: '6' }, past: { ali: 'Predrag days: 4 kg × 15, elbows up' } }
      ]
    },
    {
      id: 'D', format: 'Superset', rounds: 3, minutes: 8, rest: 60,
      how: 'Pushdown, straight into the overhead extension, then rest 60 s.',
      items: [
        { code: 'D1', ex: 'triceps-pushdown', sets: 3, reps: '10–12', rpe: '7', unit: 'kg',
          past: { ali: 'Predrag days: pushdown 11 kg' },
          tip: { ali: 'Elbows pinned to your sides, squeeze at the bottom' } },
        { code: 'D2', ex: 'overhead-triceps', sets: 3, reps: '12', rpe: '7', unit: 'kg',
          tip: { ali: 'Elbows forward, close to your head' } }
      ]
    }
  ],
  finisher: null,
  cooldown: {
    minutes: 3,
    items: [
      { ex: 'chest-stretch', dose: '30 s / side' },
      { ex: 'childs-pose', dose: '45 s' }
    ],
    extra: 'Optional, for the fat-loss goal: 10 min incline walk at chatting pace.'
  },
  planB: 'Short on time (30 min): Blocks A and B, then 2 rounds of Block D.',
  swaps: [
    ['DB bench press', 'Chest press machine, or Smith bench with the safeties set'],
    ['Shoulder press machine', 'Seated DB shoulder press'],
    ['Pec deck', 'Cable fly (crossover)'],
    ['Lateral raise (DB)', 'Cable or machine lateral raise'],
    ['Triceps pushdown', 'Triceps dip machine'],
    ['Overhead triceps extension', 'Single DB overhead extension, held with both hands']
  ],
  after: [
    'Log every working set as weight × reps. Today’s top sets become your push baselines.',
    'Protein at every meal, and get your steps in.',
    'Send the coach the report (Build my report), and Saturday’s Pull Day report if you haven’t yet.'
  ],
  next: 'Next: a together session with Aamna (full-body fat-loss circuit) or a solo leg day.'
};

/* Earlier sessions, kept so an unsent report can still be built from logs saved on the phone. */
window.PAST_SESSIONS = [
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
  updated: '2026-12-15',
  sessions: { ali: 2, aamna: 2, together: 2 },
  streakWeeks: { ali: 0, aamna: 0 },
  prs: { ali: 0, aamna: 0 },
  history: 'New priority from 11 Dec: lose weight and keep muscle. Full-body machine circuits, intervals, protein, steps.',
  nextMilestone: 'Send today\u2019s report plus your weight and height, so the coach can set calorie and protein targets and log your first PRs'
};
