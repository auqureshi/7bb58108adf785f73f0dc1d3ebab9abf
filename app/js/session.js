/* The current session plus the program and progress snapshot.
   The coach rewrites this file for every new session (see CLAUDE.md, Workflow A). */
window.ATHLETES = [
  { id: 'ali', name: 'Ali' },
  { id: 'aamna', name: 'Aamna' }
];

window.SESSION = {
  id: '2026-12-11_W5S1',
  week: 5, num: 1,
  date: '2026-12-11', dateLabel: 'Fri 11 Dec 2026',
  title: 'Burn & Build',
  type: 'Together', template: 'Machines · full-body fat-loss circuit', phase: 'Restart · fat-loss focus',
  minutes: 55, rpe: '7',
  brief: 'New focus: lose weight and keep your muscle. In the gym that means full-body sessions on machines with short rests, so your heart rate stays up, and a hard cardio finish. Lifting keeps the muscle while you lose fat. Most of the fat loss itself comes from food and daily steps, so read the tips at the bottom.',
  jobs: ['Full body, short rests', 'Machine Day weights (or a bit less)', 'Bike intervals', 'Optional: 10-min incline walk'],
  note: 'Back after a break? If it’s been 2+ weeks since you last trained, take about 10% off your old weights and stop each set with 4 reps left. Otherwise stop with about 3 left.',
  warmup: {
    minutes: 5,
    cardio: '3 min easy bike or incline walk, side by side.',
    items: [
      { ex: 'band-pull-apart', dose: '× 15' },
      { ex: 'bodyweight-squat', dose: '× 10' },
      { ex: 'inchworm', dose: '× 4' }
    ]
  },
  blocks: [
    {
      id: 'A', format: 'Swap Stations', rounds: 3, minutes: 9, rest: 45,
      how: 'One of you on the leg press, the other on the lat pulldown, then swap straight away. Rest only 45 s after each round: short rests keep the calorie burn up.',
      items: [
        { code: 'A1', ex: 'leg-press', sets: 3, reps: '12–15', rpe: '7', unit: 'kg (plates or pin)',
          start: { ali: '45' }, past: { ali: 'Machine Day guess: 50 kg · Predrag days: 55 kg × 10' },
          tip: { aamna: 'Your Machine Day weight. After a break, go a little lighter for set 1' } },
        { code: 'A2', ex: 'lat-pulldown', sets: 3, reps: '12–15', rpe: '7', unit: 'kg',
          start: { ali: '35' }, past: { ali: 'Predrag days: 45 kg × 12 × 4' },
          tip: { aamna: 'Your Machine Day weight. Hold the bar at your chest for 1 s' } }
      ]
    },
    {
      id: 'B', format: 'Swap Stations', rounds: 3, minutes: 9, rest: 45,
      how: 'Chest press and seated row, swap straight away, then rest 45 s.',
      items: [
        { code: 'B1', ex: 'chest-press-machine', sets: 3, reps: '12–15', rpe: '7', unit: 'kg (pin)',
          tip: { ali: 'Machine Day pin, or one lighter after a break', aamna: 'Machine Day pin, or one lighter after a break' } },
        { code: 'B2', ex: 'cable-row', sets: 3, reps: '12–15', rpe: '7', unit: 'kg',
          start: { ali: '35' }, past: { ali: 'Predrag days: 45 kg × 12 × 3' },
          tip: { aamna: 'Machine Day weight. Chest tall, no rocking' } }
      ]
    },
    {
      id: 'C', format: 'Swap Stations', rounds: 3, minutes: 9, rest: 45,
      how: 'Leg curl and shoulder press, swap straight away, then rest 45 s.',
      items: [
        { code: 'C1', ex: 'leg-curl', sets: 3, reps: '12–15', rpe: '7', unit: 'kg (pin)',
          tip: { ali: 'Squeeze 1 s, lower slowly', aamna: 'Squeeze 1 s, lower slowly' } },
        { code: 'C2', ex: 'shoulder-press-machine', sets: 3, reps: '12–15', rpe: '7', unit: 'kg (pin)',
          tip: { ali: 'Back flat on the pad. Machine Day pin or one lighter', aamna: 'Back flat on the pad. Machine Day pin or one lighter' } }
      ]
    }
  ],
  finisher: {
    type: 'intervals', name: 'Fat-Burn Bike', ex: 'bike', rpe: '8',
    sets: 1, rounds: 8, setRest: 0,
    segments: [
      { label: 'Hard', secs: 30 },
      { label: 'Easy', secs: 30, rest: true }
    ],
    how: 'Two bikes side by side: 30 s hard, 30 s easy, 8 rounds. The app beeps at every switch.',
    pace: 'Hard means heavy resistance and fast legs, at a pace you can hold for the whole 30 s.',
    alt: 'Knees not happy? Use the cross-trainer or rower with the same timing.'
  },
  cooldown: {
    minutes: 4,
    items: [
      { ex: 'chest-stretch', dose: '30 s / side' },
      { ex: 'hip-flexor-stretch', dose: '30 s / side' },
      { ex: 'childs-pose', dose: '45 s' }
    ],
    extra: 'Optional extra: 10 min incline walk at chatting pace (treadmill 8–12% incline). It adds easy fat-burning time without making you sore.'
  },
  planB: 'Short on time (35 min): warm-up, Blocks A and B, then 5 rounds of the bike.',
  swaps: [
    ['Leg press', 'Hack squat or Smith machine squat'],
    ['Lat pulldown', 'Assisted pull-up machine'],
    ['Chest press machine', 'Pec deck or DB bench press'],
    ['Seated cable row', 'Chest-supported row machine'],
    ['Leg curl', 'Lying leg curl'],
    ['Shoulder press machine', 'Seated DB shoulder press'],
    ['Bike', 'Cross-trainer or rower, same timing']
  ],
  after: [
    'Fat loss is mostly food and steps. At every meal: 1–2 palm-sized portions of protein and half a plate of vegetables. Cut liquid calories (juice, soft drinks, sweet coffees and teas). Walk 8–10k steps a day.',
    'Weigh yourselves 2–3 mornings a week and track the weekly average, not single days. Measure your waist every 2 weeks.',
    'Send the coach your report from today, plus each of your current weight and height, for personal calorie and protein targets.'
  ],
  next: 'Aim for 3 sessions a week: two of these full-body circuits and one upper-body or lower-body machine day, plus daily walks.'
};

/* Earlier sessions, kept so an unsent report can still be built from logs saved on the phone. */
window.PAST_SESSIONS = [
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
  currentWeek: 5,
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
  updated: '2026-12-11',
  sessions: { ali: 2, aamna: 2, together: 2 },
  streakWeeks: { ali: 0, aamna: 0 },
  prs: { ali: 0, aamna: 0 },
  history: 'New priority from 11 Dec: lose weight and keep muscle. Full-body machine circuits, intervals, protein, steps.',
  nextMilestone: 'Send today\u2019s report plus your weight and height, so the coach can set calorie and protein targets and log your first PRs'
};
