import React from 'react';

// Schematic movement illustration per exercise id. Pure inline SVG (no
// external assets) so it always renders. Grouped by movement pattern.
const PATTERN = {
  // Brust
  b1: 'press', b2: 'press', b3: 'press', b4: 'fly', b5: 'press', b6: 'fly',
  // Rücken
  r1: 'row', r2: 'pulldown', r3: 'cable', r4: 'row', r5: 'fly', r6: 'hinge',
  // Beine
  l1: 'squat', l2: 'legiso', l3: 'legiso', l4: 'calf', l5: 'hinge', l6: 'legiso',
  // Kettlebell
  k1: 'hinge', k2: 'squat', k3: 'overhead', k4: 'row', k5: 'hinge', k6: 'carry',
  // Cooldown stretches
  bs1: 'fly', bs2: 'fly', bs3: 'overhead', bs4: 'fly', bs5: 'pigeon', bs6: 'lunge',
  rs1: 'overhead', rs2: 'rotation', rs3: 'child', rs4: 'fly', rs5: 'rotation', rs6: 'pigeon', rs7: 'lunge',
  ls1: 'quad', ls2: 'hinge', ls3: 'calf', ls4: 'lunge', ls5: 'pigeon',
  ks1: 'lunge', ks2: 'hinge', ks3: 'rotation', ks4: 'fly', ks5: 'rotation', ks6: 'pigeon',
  // Warm-up activation
  lw1: 'bridge', lw2: 'clamshell', lw3: 'squat', kw1: 'bridge', kw2: 'rotation', kw3: 'squat',
  // Standalone mobility routine
  m_act1: 'bridge', m_act2: 'clamshell', m_act3: 'squat', m_act4: 'bridge', m_act5: 'rotation',
  m_str1: 'pigeon', m_str2: 'lunge', m_str3: 'rotation', m_str4: 'lunge', m_str5: 'child', m_str6: 'rotation',
};

export function patternFor(exId) { return PATTERN[exId] || 'press'; }

// Real exercise photos from the open free-exercise-db (jsDelivr CDN).
// Best-effort mapping; the info modal falls back to the SVG below if a
// photo 404s, so a wrong/missing id never shows a broken image.
const IMG = {
  b1: 'Barbell_Incline_Bench_Press_-_Medium_Grip',
  b2: 'Barbell_Bench_Press_-_Medium_Grip',
  b3: 'Incline_Dumbbell_Press',
  b4: 'Dumbbell_Flyes',
  b5: 'Leverage_Chest_Press',
  b6: 'Butterfly',
  r1: 'Seated_Cable_Rows',
  r2: 'Wide-Grip_Lat_Pulldown',
  r3: 'Face_Pull',
  r4: 'Bent_Over_One-Arm_Long_Bar_Row',
  r5: 'Reverse_Machine_Flyes',
  r6: 'Hyperextensions_Back_Extensions',
  l1: 'Leg_Press',
  l2: 'Leg_Extensions',
  l3: 'Seated_Leg_Curl',
  l4: 'Standing_Calf_Raises',
  l5: 'Barbell_Hip_Thrust',
  l6: 'Thigh_Abductor',
  l7: 'Thigh_Adductor',
  k1: 'One-Arm_Kettlebell_Swings',
  k2: 'Goblet_Squat',
  k3: 'Alternating_Kettlebell_Press',   // real kettlebell press (was a barbell clean&press)
  k4: 'Alternating_Kettlebell_Row',     // confirmed kettlebell row
  // Full-body day (best-effort free-exercise-db slugs; placeholder if unresolved)
  f1: 'Barbell_Bench_Press_-_Medium_Grip', f2: 'Incline_Dumbbell_Press', f3: 'Wide-Grip_Lat_Pulldown',
  f4: 'Seated_Cable_Rows', f5: 'Leg_Press', f6: 'Seated_Leg_Curl', f7: 'Barbell_Hip_Thrust',
  f8: 'Thigh_Abductor', f9: 'Thigh_Adductor', f10: 'Standing_Calf_Raises', f11: 'Side_Lateral_Raise',
  f12: 'Face_Pull', f13: 'Triceps_Pushdown', f14: 'Cable_Hammer_Curls_-_Rope_Attachment',
  // Full Body A / B (same exercises -> same slugs)
  fa1: 'Barbell_Bench_Press_-_Medium_Grip', fa2: 'Wide-Grip_Lat_Pulldown', fa3: 'Leg_Press', fa4: 'Barbell_Hip_Thrust', fa5: 'Side_Lateral_Raise', fa6: 'Triceps_Pushdown', fa7: 'Standing_Calf_Raises',
  fb1: 'Incline_Dumbbell_Press', fb2: 'Seated_Cable_Rows', fb3: 'Seated_Leg_Curl', fb4: 'Thigh_Abductor', fb5: 'Thigh_Adductor', fb6: 'Face_Pull', fb7: 'Cable_Hammer_Curls_-_Rope_Attachment', fb8: 'Triceps_Pushdown',
  fa8: 'Cable_Hammer_Curls_-_Rope_Attachment',
  // PPL — Push
  pu1: 'Barbell_Bench_Press_-_Medium_Grip', pu2: 'Incline_Dumbbell_Press', pu3: 'Dumbbell_Shoulder_Press', pu4: 'Cable_Crossover', pu5: 'Side_Lateral_Raise', pu6: 'Dips_-_Triceps_Version', pu7: 'Triceps_Pushdown',
  // PPL — Pull
  pl1: 'Wide-Grip_Lat_Pulldown', pl2: 'Seated_Cable_Rows', pl3: 'Pullups', pl4: 'Bent_Over_Two-Dumbbell_Row', pl5: 'Machine_Bicep_Curl', pl6: 'Hammer_Curls',
  // PPL — Legs
  lg1: 'Sled_Hack_Squat', lg2: 'Leg_Press', lg3: 'Seated_Leg_Curl', lg4: 'Leg_Extensions', lg5: 'Goblet_Squat', lg6: 'Seated_Calf_Raise',
  // Mobility day (KB + sandbag) — best-effort; sandbag moves fall back to placeholder
  mo2: 'Advanced_Kettlebell_Windmill', mo3: 'Cossack_Squat', mo4: 'Goblet_Squat', mo5: 'Good_Morning', mo7: 'Curtsy_Lunge',
  // Full Body Pairs day — best-effort; farmer's carry (x8) falls back to placeholder
  x1: 'Romanian_Deadlift', x2: 'Pullups', x3: 'Barbell_Bench_Press_-_Medium_Grip', x4: 'Barbell_Hip_Thrust', x5: 'Dumbbell_Shoulder_Press', x6: 'Leg_Press', x7: 'Face_Pull', x9: 'Plank',
  // Upper Body day
  u1: 'Barbell_Bench_Press_-_Medium_Grip', u2: 'Wide-Grip_Lat_Pulldown', u3: 'Dumbbell_Shoulder_Press', u4: 'Seated_Cable_Rows', u5: 'Dumbbell_Bicep_Curl', u6: 'Triceps_Pushdown', u7: 'Hyperextensions_Back_Extensions',
  // Schulter & Nacken day — best-effort; neck isometrics/Y-raise/external rotation fall back to placeholder
  sd1: 'Face_Pull', sd2: 'Reverse_Machine_Flyes', sd3: 'Standing_Low-Pulley_Deltoid_Raise', sd4: 'External_Rotation_with_Cable', sd6: 'Dumbbell_Shrug', sd7: 'Isometric_Neck_Exercise_-_Sides',
  // k5 (KB deadlift) and k6 (farmer's walk) have no correct photo in the
  // dataset -> intentionally fall back to the accurate SVG diagram.
  // Glute bridge / floor hip thrust (activation + warm-up)
  m_act1: 'Butt_Lift_(Bridge)', m_act4: 'Butt_Lift_(Bridge)', lw1: 'Butt_Lift_(Bridge)', l9: 'Pull_Through', l10: 'Hyperextensions_Back_Extensions', lw6: 'Dead_Bug', lw7: 'Recumbent_Bike', fw3: 'Face_Pull', faw2: 'Face_Pull', fbw1: 'Face_Pull', lw8: 'Front_Leg_Raises', lw9: 'Goblet_Squat', ls2: 'Standing_Hamstring_and_Calf_Stretch', ls3: 'Calf_Stretch_Hands_Against_Wall', ls4: 'Kneeling_Hip_Flexor', kw1: 'Butt_Lift_(Bridge)',
  // Other mobility/warm-up items have no reliable free photo -> SVG diagram.
};

// Full-URL overrides (Wikimedia Commons) for exercises the free-exercise-db
// lacks a correct photo for. Special:FilePath is a stable hotlinkable redirect.
const IMG_URL = {
  lw10: 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Kettlebell_Windmill/1.jpg',
  // Beine cooldown: image 1 shows the actual stretch position
  ls1: 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/On_Your_Side_Quad_Stretch/1.jpg',
  ls5: 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Ankle_On_The_Knee/1.jpg',
  // dumbbell RDL: image 1 shows the hinged position (image 0 is just standing)
  l8: 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Stiff-Legged_Dumbbell_Deadlift/1.jpg',
  // two-hand kettlebell hinge (back-swing) = the KB deadlift/RDL position
  k5: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kettlebell_swing_with_arms_extended_upon_back_swing.jpg?width=640',
  // real kettlebell farmer's walk (Commons only has a video, no still)
  k6: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kettlebell_Farmer_Walks.webm',
};

export function imageUrlFor(exId) {
  if (IMG_URL[exId]) return IMG_URL[exId];
  const id = IMG[exId];
  return id ? `https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/${id}/0.jpg` : null;
}

export default function ExerciseFigure({ exId, color = '#e5e7eb', size = 200 }) {
  const pattern = patternFor(exId);
  const body = '#cbd5e1';      // figure
  const bw = 3.4;              // body stroke
  const ac = color;            // equipment / accent

  const plate = (cx, cy) => <circle cx={cx} cy={cy} r={5.5} fill={ac} stroke="none" />;
  const head = (cx, cy) => <circle cx={cx} cy={cy} r={7} fill="none" stroke={body} strokeWidth={bw} />;

  const F = { fill: 'none', stroke: body, strokeWidth: bw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const A = { fill: 'none', stroke: ac, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' };

  let content;
  switch (pattern) {
    case 'press': // bench press
      content = (<>
        <line x1="18" y1="82" x2="102" y2="82" {...F} />
        <line x1="30" y1="82" x2="30" y2="94" {...F} /><line x1="90" y1="82" x2="90" y2="94" {...F} />
        {head(34, 70)}
        <line x1="41" y1="72" x2="78" y2="74" {...F} />
        <line x1="55" y1="73" x2="56" y2="46" {...F} /><line x1="66" y1="73" x2="60" y2="46" {...F} />
        <line x1="40" y1="48" x2="80" y2="48" {...A} />{plate(40, 48)}{plate(80, 48)}
        <path d="M60 40 v-9 m-4 4 4 -4 4 4" {...A} />
      </>);
      break;
    case 'fly': // dumbbell flyes / pec deck
      content = (<>
        {head(60, 26)}
        <line x1="60" y1="33" x2="60" y2="70" {...F} />
        <line x1="60" y1="44" x2="30" y2="52" {...F} /><line x1="60" y1="44" x2="90" y2="52" {...F} />
        {plate(28, 53)}{plate(92, 53)}
        <path d="M40 44 q20 -14 40 0" {...A} strokeDasharray="3 4" />
        <line x1="60" y1="70" x2="50" y2="92" {...F} /><line x1="60" y1="70" x2="70" y2="92" {...F} />
      </>);
      break;
    case 'row': // bent-over row
      content = (<>
        {head(30, 34)}
        <line x1="35" y1="38" x2="86" y2="52" {...F} />
        <line x1="70" y1="47" x2="70" y2="70" {...A} />{plate(70, 72)}
        <path d="M70 46 v-10 m-4 5 4 -5 4 5" {...A} />
        <line x1="86" y1="52" x2="88" y2="90" {...F} />
        <line x1="86" y1="52" x2="70" y2="90" {...F} />
      </>);
      break;
    case 'pulldown': // lat pulldown
      content = (<>
        <line x1="24" y1="18" x2="96" y2="18" {...A} />{plate(24, 18)}{plate(96, 18)}
        {head(60, 40)}
        <line x1="48" y1="30" x2="42" y2="20" {...F} /><line x1="72" y1="30" x2="78" y2="20" {...F} />
        <line x1="60" y1="47" x2="60" y2="74" {...F} />
        <path d="M60 22 v9 m-4 -4 4 4 4 -4" {...A} />
        <line x1="52" y1="74" x2="52" y2="92" {...F} /><line x1="68" y1="74" x2="68" y2="92" {...F} />
      </>);
      break;
    case 'cable': // face pull / cable
      content = (<>
        <line x1="96" y1="16" x2="96" y2="60" {...A} strokeDasharray="4 4" />
        {head(44, 36)}
        <line x1="44" y1="43" x2="46" y2="78" {...F} />
        <line x1="46" y1="50" x2="88" y2="40" {...A} />{plate(90, 39)}
        <line x1="44" y1="78" x2="36" y2="94" {...F} /><line x1="46" y1="78" x2="56" y2="94" {...F} />
      </>);
      break;
    case 'squat': // squat / leg press
      content = (<>
        {head(60, 24)}
        <line x1="40" y1="34" x2="80" y2="34" {...A} />{plate(40, 34)}{plate(80, 34)}
        <line x1="60" y1="31" x2="60" y2="60" {...F} />
        <path d="M60 60 l-14 12 l4 20" {...F} />
        <path d="M60 60 l14 12 l-4 20" {...F} />
      </>);
      break;
    case 'legiso': // seated machine (extension/curl/abductor)
      content = (<>
        <line x1="34" y1="44" x2="34" y2="86" {...F} />
        <line x1="34" y1="86" x2="60" y2="86" {...F} />
        {head(30, 36)}
        <line x1="60" y1="86" x2="92" y2="70" {...F} />
        <line x1="92" y1="70" x2="94" y2="52" {...A} strokeWidth={7} />
        <path d="M78 88 q10 -6 16 -16" {...A} strokeDasharray="3 4" />
      </>);
      break;
    case 'calf': // calf raise
      content = (<>
        {head(60, 24)}
        <line x1="60" y1="31" x2="60" y2="66" {...F} />
        <line x1="60" y1="44" x2="46" y2="52" {...F} /><line x1="60" y1="44" x2="74" y2="52" {...F} />
        {plate(44, 54)}{plate(76, 54)}
        <line x1="60" y1="66" x2="56" y2="86" {...F} /><line x1="60" y1="66" x2="64" y2="86" {...F} />
        <line x1="50" y1="90" x2="70" y2="90" {...A} strokeWidth={5} />
        <path d="M84 78 v-16 m-4 5 4 -5 4 5" {...A} />
      </>);
      break;
    case 'hinge': // deadlift / swing / hyperextension
      content = (<>
        {head(34, 32)}
        <line x1="39" y1="36" x2="82" y2="46" {...F} />
        <line x1="82" y1="46" x2="80" y2="88" {...F} />
        <line x1="60" y1="41" x2="60" y2="74" {...A} />
        <circle cx="60" cy="80" r={8} fill={ac} stroke="none" /><path d="M54 74 h12" {...A} />
      </>);
      break;
    case 'overhead': // clean & press
      content = (<>
        {head(60, 40)}
        <line x1="60" y1="47" x2="60" y2="78" {...F} />
        <line x1="60" y1="52" x2="50" y2="30" {...F} /><line x1="60" y1="52" x2="70" y2="30" {...F} />
        <line x1="40" y1="22" x2="80" y2="22" {...A} />{plate(40, 22)}{plate(80, 22)}
        <path d="M60 40 v-9 m-4 4 4 -4 4 4" {...A} />
        <line x1="60" y1="78" x2="52" y2="96" {...F} /><line x1="60" y1="78" x2="68" y2="96" {...F} />
      </>);
      break;
    case 'carry': // farmer's carry
      content = (<>
        {head(60, 26)}
        <line x1="60" y1="33" x2="60" y2="72" {...F} />
        <line x1="60" y1="40" x2="42" y2="48" {...F} /><line x1="60" y1="40" x2="78" y2="48" {...F} />
        <line x1="40" y1="48" x2="40" y2="66" {...A} /><circle cx="40" cy="70" r={7} fill={ac} stroke="none" />
        <line x1="80" y1="48" x2="80" y2="66" {...A} /><circle cx="80" cy="70" r={7} fill={ac} stroke="none" />
        <line x1="60" y1="72" x2="52" y2="94" {...F} /><line x1="60" y1="72" x2="68" y2="94" {...F} />
      </>);
      break;
    case 'bridge': // glute bridge / floor hip thrust
      content = (<>
        <line x1="16" y1="92" x2="104" y2="92" {...F} />
        {head(28, 80)}
        <path d="M35 84 L62 58 L86 86" {...F} />
        <line x1="35" y1="84" x2="28" y2="92" {...F} />
        <line x1="86" y1="86" x2="86" y2="92" {...F} />
        <path d="M54 50 q8 -5 16 0" {...A} strokeDasharray="3 4" />
      </>);
      break;
    case 'clamshell': // side-lying clamshell
      content = (<>
        {head(26, 46)}
        <line x1="32" y1="50" x2="84" y2="60" {...F} />
        <path d="M84 60 L68 76 L84 84" {...F} />
        <path d="M84 60 L72 66 L92 72" {...A} />
        <path d="M78 52 q10 -3 14 6" {...A} strokeDasharray="3 4" />
      </>);
      break;
    case 'pigeon': // figure-4 / piriformis
      content = (<>
        {head(60, 24)}
        <line x1="60" y1="31" x2="60" y2="60" {...F} />
        <line x1="60" y1="60" x2="42" y2="78" {...F} />
        <line x1="60" y1="60" x2="84" y2="76" {...F} />
        <line x1="46" y1="74" x2="74" y2="66" {...A} />
        <line x1="60" y1="44" x2="70" y2="62" {...F} />
      </>);
      break;
    case 'lunge': // hip flexor lunge / adductor
      content = (<>
        {head(48, 22)}
        <line x1="48" y1="29" x2="52" y2="58" {...F} />
        <line x1="52" y1="58" x2="44" y2="78" {...F} /><line x1="44" y1="78" x2="44" y2="94" {...F} />
        <line x1="52" y1="58" x2="88" y2="92" {...F} />
        <line x1="50" y1="42" x2="60" y2="54" {...F} />
        <line x1="30" y1="94" x2="94" y2="94" {...F} />
      </>);
      break;
    case 'rotation': // t-spine rotation / bird-dog / cat-cow / 90-90
      content = (<>
        <line x1="30" y1="66" x2="86" y2="66" {...F} />
        {head(24, 62)}
        <line x1="38" y1="66" x2="36" y2="90" {...F} />
        <line x1="80" y1="66" x2="82" y2="90" {...F} />
        <line x1="80" y1="66" x2="102" y2="56" {...F} />
        <path d="M50 60 q12 -12 24 -3" {...A} strokeDasharray="3 4" />
      </>);
      break;
    case 'child': // child's pose / thread the needle
      content = (<>
        <line x1="18" y1="92" x2="102" y2="92" {...F} />
        {head(30, 82)}
        <path d="M36 84 L74 84 L86 66" {...F} />
        <line x1="36" y1="84" x2="20" y2="88" {...F} />
        <line x1="86" y1="66" x2="88" y2="92" {...F} />
      </>);
      break;
    case 'quad': // standing quad stretch
      content = (<>
        {head(54, 22)}
        <line x1="54" y1="29" x2="56" y2="60" {...F} />
        <line x1="56" y1="60" x2="52" y2="94" {...F} />
        <path d="M56 60 C80 62 78 42 64 44" {...F} />
        <line x1="55" y1="44" x2="66" y2="46" {...F} />
      </>);
      break;
    default:
      content = head(60, 50);
  }

  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 120 104" role="img" aria-label="Übungs-Illustration" style={{ maxWidth: '100%' }}>
      {content}
    </svg>
  );
}
