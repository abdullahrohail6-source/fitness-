/* ============================
   FORGE – script.js (v2 – Rich Exercise Cards)
   ============================ */

'use strict';

// ──────────────────────────────────────────────
// EXERCISE DATABASE  (enriched)
// yt:    YouTube search query
// muscles: targeted muscles
// tips:  beginner form cues
// ──────────────────────────────────────────────
const DB = {
    chest: [
        {
            name: 'Push Ups',
            yt: 'push+ups+proper+form+for+beginners',
            muscles: 'Chest · Triceps · Shoulders',
            tips: ['Keep your body in a straight line', 'Lower chest to just above the floor', 'Exhale as you push up', 'Keep elbows at ~45° angle'],
        },
        {
            name: 'Bench Press',
            yt: 'bench+press+tutorial+proper+form',
            muscles: 'Chest · Triceps · Front Deltoids',
            tips: ['Plant feet flat on the floor', 'Retract shoulder blades before pressing', 'Lower bar to mid-chest', 'Press in a slight arc path'],
        },
        {
            name: 'Incline Dumbbell Press',
            yt: 'incline+dumbbell+press+tutorial',
            muscles: 'Upper Chest · Shoulders',
            tips: ['Set bench to 30–45°', 'Keep wrists stacked over elbows', 'Control the descent slowly', 'Squeeze chest at the top'],
        },
        {
            name: 'Chest Fly',
            yt: 'dumbbell+chest+fly+tutorial+form',
            muscles: 'Inner Chest · Front Deltoids',
            tips: ['Maintain a slight bend in elbows throughout', 'Open arms wide with control', 'Feel the stretch at the bottom', 'Bring hands together at top'],
        },
        {
            name: 'Cable Crossover',
            yt: 'cable+crossover+chest+tutorial',
            muscles: 'Inner Chest · Lower Chest',
            tips: ['Stand centered between cables', 'Lean slightly forward', 'Bring hands together in a hugging arc', 'Squeeze for 1 second at bottom'],
        },
        {
            name: 'Decline Push Ups',
            yt: 'decline+push+ups+tutorial',
            muscles: 'Upper Chest · Shoulders',
            tips: ['Elevate feet on a bench or chair', 'Keep core tight throughout', 'Lower slowly for 2–3 seconds', 'Press explosively back up'],
        },
        {
            name: 'Dumbbell Pullover',
            yt: 'dumbbell+pullover+tutorial+chest',
            muscles: 'Chest · Lats · Serratus',
            tips: ['Lie perpendicular on bench', 'Keep slight bend in elbows', 'Feel a deep stretch overhead', 'Pull weight back over chest'],
        },
    ],
    back: [
        {
            name: 'Pull Ups',
            yt: 'pull+ups+proper+form+beginners',
            muscles: 'Lats · Biceps · Rear Deltoids',
            tips: ['Grip slightly wider than shoulder-width', 'Start from a dead hang', 'Drive elbows down and back', 'Chin clears the bar at the top'],
        },
        {
            name: 'Lat Pulldown',
            yt: 'lat+pulldown+proper+form+tutorial',
            muscles: 'Lats · Biceps · Teres Major',
            tips: ['Lean back slightly (~15°)', 'Pull bar to upper chest', 'Squeeze shoulder blades at bottom', 'Control the weight back up'],
        },
        {
            name: 'Seated Row',
            yt: 'seated+cable+row+tutorial+form',
            muscles: 'Mid-Back · Rhomboids · Biceps',
            tips: ['Keep torso upright', 'Pull elbows straight back', 'Squeeze shoulder blades together', 'Do not swing your torso'],
        },
        {
            name: 'Deadlift',
            yt: 'deadlift+tutorial+beginners+proper+form',
            muscles: 'Entire Back · Glutes · Hamstrings',
            tips: ['Hinge at the hips, not waist', 'Bar stays close to your body', 'Keep chest up, back neutral', 'Drive through the floor to stand'],
        },
        {
            name: 'Bent-Over Barbell Row',
            yt: 'bent+over+row+tutorial+form',
            muscles: 'Upper Back · Lats · Biceps',
            tips: ['Hinge forward ~45°', 'Pull bar to lower rib cage', 'Lead with elbows, not hands', 'Keep core braced throughout'],
        },
        {
            name: 'Single-Arm Dumbbell Row',
            yt: 'dumbbell+row+single+arm+tutorial',
            muscles: 'Lats · Rhomboids · Rear Delts',
            tips: ['Support with same-side knee and hand', 'Pull elbow up past torso', 'Do not rotate your hips', 'Full stretch at the bottom'],
        },
        {
            name: 'Face Pulls',
            yt: 'face+pulls+tutorial+rear+delts',
            muscles: 'Rear Deltoids · Rhomboids · Rotator Cuff',
            tips: ['Set cable at eye level', 'Pull rope to your face', 'Externally rotate wrists at the end', 'Use light weight with full range'],
        },
    ],
    shoulders: [
        {
            name: 'Shoulder Press',
            yt: 'overhead+press+tutorial+beginners',
            muscles: 'Front & Side Deltoids · Triceps',
            tips: ['Stand or sit with core braced', 'Press straight up overhead', 'Avoid flaring elbows excessively', 'Lock out arms fully at top'],
        },
        {
            name: 'Lateral Raises',
            yt: 'lateral+raises+proper+form+tutorial',
            muscles: 'Side (Medial) Deltoids',
            tips: ['Slight bend in elbows', 'Raise arms to shoulder height', 'Lead with your elbows, not hands', 'Control the descent slowly'],
        },
        {
            name: 'Front Raises',
            yt: 'front+raises+dumbbell+tutorial',
            muscles: 'Front Deltoids · Upper Chest',
            tips: ['Keep arms nearly straight', 'Raise to eye level', 'Do not swing – use slow control', 'Alternate arms to reduce strain'],
        },
        {
            name: 'Arnold Press',
            yt: 'arnold+press+tutorial+form',
            muscles: 'All Three Deltoid Heads',
            tips: ['Start with palms facing you', 'Rotate outward as you press up', 'Full rotation hits all delt heads', 'Slow and controlled motion'],
        },
        {
            name: 'Upright Row',
            yt: 'upright+row+tutorial+form',
            muscles: 'Side Delts · Traps · Biceps',
            tips: ['Keep bar/dumbbells close to body', 'Lead elbows above wrists', 'Pull to chin level only', 'Wide grip is easier on wrists'],
        },
        {
            name: 'Rear Delt Fly',
            yt: 'rear+delt+fly+tutorial+form',
            muscles: 'Rear Deltoids · Rhomboids',
            tips: ['Hinge forward 45° or use incline bench', 'Keep slight elbow bend', 'Raise arms out to sides', 'Squeeze rear delts at top'],
        },
        {
            name: 'Cable Lateral Raise',
            yt: 'cable+lateral+raise+tutorial',
            muscles: 'Medial Deltoids',
            tips: ['Stand sideways to cable', 'Cross arm in front of body', 'Raise to shoulder height', 'Constant tension vs dumbbells'],
        },
    ],
    arms: [
        {
            name: 'Bicep Curl',
            yt: 'bicep+curl+proper+form+tutorial',
            muscles: 'Biceps · Brachialis',
            tips: ['Keep elbows pinned to sides', 'Full range – all the way up and down', 'Do not swing your back', 'Squeeze hard at the top'],
        },
        {
            name: 'Hammer Curl',
            yt: 'hammer+curl+tutorial+form',
            muscles: 'Brachialis · Brachioradialis',
            tips: ['Neutral grip (palms facing in)', 'Elbows stay fixed at sides', 'Curl to shoulder height', 'Great for forearm thickness too'],
        },
        {
            name: 'Tricep Dips',
            yt: 'tricep+dips+tutorial+beginners',
            muscles: 'Triceps · Chest · Front Delts',
            tips: ['Keep torso upright for triceps focus', 'Lower until elbows reach 90°', 'Press back up through palms', 'Bend knees to make it easier'],
        },
        {
            name: 'Overhead Tricep Extension',
            yt: 'overhead+tricep+extension+tutorial',
            muscles: 'Triceps (Long Head)',
            tips: ['Hold dumbbell with both hands', 'Keep upper arms by your ears', 'Lower weight behind your head', 'Extend fully at the top'],
        },
        {
            name: 'Concentration Curl',
            yt: 'concentration+curl+tutorial+form',
            muscles: 'Bicep Peak (Short Head)',
            tips: ['Sit with elbow braced on inner thigh', 'Curl slowly for maximum contraction', 'Twist wrist slightly outward at top', 'Do not rock your body'],
        },
        {
            name: 'Skull Crushers',
            yt: 'skull+crushers+tutorial+triceps',
            muscles: 'Triceps (All Three Heads)',
            tips: ['Lie flat on bench', 'Lower bar toward forehead', 'Keep upper arms perpendicular to floor', 'Press back using triceps only'],
        },
        {
            name: 'Cable Bicep Curl',
            yt: 'cable+bicep+curl+tutorial',
            muscles: 'Biceps · Brachialis',
            tips: ['Constant tension on the muscle', 'Keep elbows at sides', 'Curl with full range of motion', 'Use slow controlled reps'],
        },
        {
            name: 'Tricep Pushdown',
            yt: 'tricep+pushdown+cable+tutorial',
            muscles: 'Triceps · Anconeus',
            tips: ['Elbows pinned tight to sides', 'Push down until arms are straight', 'Squeeze at the bottom', 'Control the weight up slowly'],
        },
    ],
    legs: [
        {
            name: 'Squats',
            yt: 'squat+proper+form+tutorial+beginners',
            muscles: 'Quads · Glutes · Hamstrings · Core',
            tips: ['Feet shoulder-width apart, toes slightly out', 'Keep chest up and knees tracking toes', 'Break parallel with your hips', 'Drive through heels to stand'],
        },
        {
            name: 'Lunges',
            yt: 'lunges+proper+form+tutorial',
            muscles: 'Quads · Glutes · Hamstrings',
            tips: ['Take a long step forward', 'Back knee lowers toward floor', 'Front shin stays vertical', 'Push back off front foot'],
        },
        {
            name: 'Leg Press',
            yt: 'leg+press+tutorial+proper+form',
            muscles: 'Quads · Glutes · Hamstrings',
            tips: ['Feet shoulder-width on the platform', 'Lower sled until knees reach 90°', 'Do not lock knees at the top', 'Feet higher = more glutes/hams'],
        },
        {
            name: 'Calf Raises',
            yt: 'calf+raises+tutorial+form',
            muscles: 'Gastrocnemius · Soleus',
            tips: ['Full range – stretch at bottom', 'Rise high on your toes', 'Pause 1 second at top', 'Use a step for greater range'],
        },
        {
            name: 'Leg Extensions',
            yt: 'leg+extension+machine+tutorial',
            muscles: 'Quadriceps',
            tips: ['Adjust seat so knee aligns with pivot', 'Extend legs fully and squeeze', 'Control the descent', 'Do not swing or use momentum'],
        },
        {
            name: 'Romanian Deadlift',
            yt: 'romanian+deadlift+tutorial+form',
            muscles: 'Hamstrings · Glutes · Lower Back',
            tips: ['Soft bend in knees', 'Hinge at hips, keeping back flat', 'Push hips back as you lower', 'Feel deep hamstring stretch'],
        },
        {
            name: 'Goblet Squat',
            yt: 'goblet+squat+tutorial+beginners',
            muscles: 'Quads · Glutes · Core',
            tips: ['Hold dumbbell or kettlebell at chest', 'Great squat pattern for beginners', 'Keep elbows inside knees', 'Go as deep as flexibility allows'],
        },
        {
            name: 'Bulgarian Split Squat',
            yt: 'bulgarian+split+squat+tutorial',
            muscles: 'Quads · Glutes · Hip Flexors',
            tips: ['Rear foot elevated on bench', 'Front foot far enough forward', 'Lower back knee to floor', 'Keep torso upright'],
        },
    ],
    abs: [
        {
            name: 'Plank',
            yt: 'plank+proper+form+tutorial',
            muscles: 'Core · Transverse Abdominis · Obliques',
            tips: ['Forearms or hands on floor', 'Body in a straight line head to heel', 'Do not let hips sag or rise', 'Breathe steadily throughout'],
        },
        {
            name: 'Crunches',
            yt: 'crunches+proper+form+tutorial',
            muscles: 'Rectus Abdominis',
            tips: ['Hands lightly behind head', 'Curl shoulders off floor', 'Do not pull your neck', 'Exhale as you crunch up'],
        },
        {
            name: 'Leg Raises',
            yt: 'leg+raises+abs+tutorial',
            muscles: 'Lower Abs · Hip Flexors',
            tips: ['Lie flat, hands under lower back', 'Keep legs straight or slightly bent', 'Lower legs slowly without touching floor', 'Tilt pelvis to engage lower abs'],
        },
        {
            name: 'Russian Twists',
            yt: 'russian+twists+tutorial+form',
            muscles: 'Obliques · Rectus Abdominis',
            tips: ['Lean back at 45° angle', 'Lift feet off floor for more challenge', 'Rotate with your torso, not just arms', 'Add weight plate to increase difficulty'],
        },
        {
            name: 'Bicycle Crunches',
            yt: 'bicycle+crunches+proper+form',
            muscles: 'Obliques · Rectus Abdominis',
            tips: ['Alternate elbow to opposite knee', 'Extend the other leg straight out', 'Slow and controlled beats fast', 'Do not pull your neck forward'],
        },
        {
            name: 'Dead Bug',
            yt: 'dead+bug+exercise+tutorial+core',
            muscles: 'Deep Core · Transverse Abdominis',
            tips: ['Press lower back into floor', 'Opposite arm and leg lower together', 'Move slowly with control', 'Keep breathing throughout'],
        },
        {
            name: 'Mountain Climbers',
            yt: 'mountain+climbers+tutorial+form',
            muscles: 'Core · Hip Flexors · Shoulders',
            tips: ['Start in a high plank position', 'Drive knees toward chest alternately', 'Keep hips level – do not bounce', 'Move at a moderate pace'],
        },
        {
            name: 'Ab Wheel Rollout',
            yt: 'ab+wheel+rollout+tutorial+beginners',
            muscles: 'Entire Core · Lats · Shoulders',
            tips: ['Start from knees for beginners', 'Roll out slowly as far as comfortable', 'Engage core to pull back in', 'Keep hips from sagging'],
        },
    ],
    fullbody: [
        {
            name: 'Burpees',
            yt: 'burpees+proper+form+tutorial',
            muscles: 'Full Body · Cardio',
            tips: ['Start standing, drop into a squat', 'Jump feet back into plank', 'Do a push up (optional)', 'Jump up with arms overhead'],
        },
        {
            name: 'Kettlebell Swing',
            yt: 'kettlebell+swing+tutorial+beginners',
            muscles: 'Glutes · Hamstrings · Core · Shoulders',
            tips: ['Hinge at hips, not a squat', 'Drive hips forward to swing bell', 'Arms relaxed – legs do the work', 'Bell swings to shoulder height'],
        },
        {
            name: 'Box Jumps',
            yt: 'box+jumps+tutorial+form',
            muscles: 'Quads · Glutes · Calves · Core',
            tips: ['Stand close to the box', 'Use your arms for momentum', 'Land softly with bent knees', 'Step down – do not jump down'],
        },
        {
            name: 'Thrusters',
            yt: 'thrusters+exercise+tutorial',
            muscles: 'Quads · Shoulders · Core',
            tips: ['Start with bar at shoulder level', 'Squat down keeping chest up', 'Use squat momentum to press overhead', 'Lock arms fully at the top'],
        },
        {
            name: 'Clean and Press',
            yt: 'clean+and+press+tutorial+beginners',
            muscles: 'Full Body · Power',
            tips: ['Deadlift the bar first', 'Explosively pull bar to shoulders', 'Drop under into a front squat catch', 'Press overhead from shoulders'],
        },
        {
            name: 'Turkish Get-Up',
            yt: 'turkish+get+up+tutorial+kettlebell',
            muscles: 'Full Body · Stability · Core',
            tips: ['Keep eye on the weight at all times', 'Move slowly through each step', 'One rep = lying down to standing', 'Prioritize form over weight'],
        },
        {
            name: 'Battle Rope Slams',
            yt: 'battle+rope+slams+tutorial',
            muscles: 'Shoulders · Core · Cardio',
            tips: ['Hold one end of rope in each hand', 'Raise arms overhead', 'Slam ropes to floor with force', 'Alternate or slam both together'],
        },
        {
            name: 'Renegade Rows',
            yt: 'renegade+rows+tutorial+form',
            muscles: 'Back · Core · Triceps',
            tips: ['Start in push-up position with dumbbells', 'Row one dumbbell to hip', 'Keep hips square – do not rotate', 'Alternate arms each rep'],
        },
    ],
};

const WARMUPS = [
    { name: 'Jumping Jacks', duration: '2 min', tips: ['Full arm extension overhead', 'Feet wider than shoulder-width on landing', 'Keep a steady rhythm'] },
    { name: 'Arm Circles', duration: '1 min', tips: ['Start small circles, get larger', 'Do forward then reverse', 'Keep shoulders relaxed'] },
    { name: 'High Knees', duration: '1 min', tips: ['Drive knees above hip height', 'Pump arms in sync with legs', 'Stay on balls of your feet'] },
    { name: 'Hip Rotations', duration: '1 min', tips: ['Hands on hips, feet wide', 'Large slow circles both directions', 'Loosen up the hip joints'] },
    { name: 'Neck Rolls', duration: '45 sec', tips: ['Move slowly and gently', 'Both clockwise and counter-clockwise', 'Never force range of motion'] },
    { name: 'Torso Twists', duration: '1 min', tips: ['Arms extended out to sides', 'Rotate from the waist up', 'Feet and hips stay facing forward'] },
    { name: 'Shoulder Rolls', duration: '1 min', tips: ['Roll both forward and backward', 'Exaggerate the movement', 'Great for loosening upper back'] },
    { name: 'Leg Swings', duration: '1 min', tips: ['Hold a wall for balance', 'Swing each leg forward and back', 'Keep upper body still'] },
];

const COOLDOWNS = [
    { name: "Child's Pose", duration: '1 min 30 sec', tips: ['Sit back onto your heels', 'Reach arms long in front', 'Breathe deeply into your back'] },
    { name: 'Quad Stretch', duration: '1 min', tips: ['Stand on one leg, hold ankle', 'Keep knees together', 'Hold a wall for balance if needed'] },
    { name: 'Chest Opener Stretch', duration: '1 min', tips: ['Clasp hands behind your back', 'Squeeze shoulder blades together', 'Lift hands and open chest wide'] },
    { name: 'Hamstring Stretch', duration: '1 min', tips: ['Sit on floor, legs extended', 'Hinge from hips to reach forward', 'Keep back as flat as possible'] },
    { name: 'Pigeon Pose', duration: '1 min 30 sec', tips: ['From downward dog, bring one knee forward', 'Square hips toward floor', 'Deep hip flexor and glute stretch'] },
    { name: 'Spinal Twist', duration: '1 min', tips: ['Lie on back, hug one knee to chest', 'Drop knee across body to opposite side', 'Extend that arm out to the side'] },
    { name: 'Shoulder Cross Stretch', duration: '45 sec', tips: ['Pull one arm across your chest', 'Hold with opposite hand', 'Keep shoulder down away from ear'] },
];

// ──────────────────────────────────────────────
// LEVEL CONFIGS
// ──────────────────────────────────────────────
const LEVEL_CONFIG = {
    beginner: { sets: 3, reps: '10-12', rest: '90 sec', count: 5 },
    intermediate: { sets: 4, reps: '8-12', rest: '60 sec', count: 6 },
    advanced: { sets: 5, reps: '6-10', rest: '45 sec', count: 8 },
};

// ──────────────────────────────────────────────
// STATE
// ──────────────────────────────────────────────
let state = { generated: false };

function loadState() {
    try {
        const s = localStorage.getItem('forge_state');
        if (s) state = JSON.parse(s);
    } catch (e) { }
}
function saveState() {
    try { localStorage.setItem('forge_state', JSON.stringify(state)); } catch (e) { }
}

// ──────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────
function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}
function pick(arr, n) { return shuffle(arr).slice(0, n); }
function ytUrl(q) { return `https://www.youtube.com/results?search_query=${q}`; }

// ──────────────────────────────────────────────
// PROGRESS
// ──────────────────────────────────────────────
const CIRCUMFERENCE = 2 * Math.PI * 80;

function updateProgress() {
    const wChecks = document.querySelectorAll('#warmupExercises .ex-check');
    const mChecks = document.querySelectorAll('#mainExercises .ex-check');
    const cChecks = document.querySelectorAll('#cooldownExercises .ex-check');

    const doneW = [...wChecks].filter(c => c.checked).length;
    const doneM = [...mChecks].filter(c => c.checked).length;
    const doneC = [...cChecks].filter(c => c.checked).length;

    const total = wChecks.length + mChecks.length + cChecks.length;
    const done = doneW + doneM + doneC;
    const pct = total === 0 ? 0 : Math.round((done / total) * 100);

    const ring = document.getElementById('ringFill');
    if (ring) ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct / 100);

    document.getElementById('ringPct').textContent = pct + '%';
    document.getElementById('counterDone').textContent = done;
    document.getElementById('counterTotal').textContent = total;

    const bar = document.getElementById('counterBar');
    if (bar) bar.style.width = pct + '%';

    document.getElementById('warmupCount').textContent = `${doneW}/${wChecks.length}`;
    document.getElementById('mainCount').textContent = `${doneM}/${mChecks.length}`;
    document.getElementById('cooldownCount').textContent = `${doneC}/${cChecks.length}`;

    const msg = document.getElementById('motivateMsg');
    if (total === 0) {
        msg.textContent = 'Generate a workout to begin';
        msg.classList.remove('complete');
    } else if (pct === 100) {
        msg.textContent = '🏆 Workout Complete – Great Job!';
        msg.classList.add('complete');
    } else if (pct >= 75) {
        msg.textContent = '💪 Almost finished!';
        msg.classList.remove('complete');
    } else if (pct >= 50) {
        msg.textContent = '🔥 Halfway there!';
        msg.classList.remove('complete');
    } else if (pct >= 25) {
        msg.textContent = '👊 Nice start!';
        msg.classList.remove('complete');
    } else {
        msg.textContent = 'Keep pushing!';
        msg.classList.remove('complete');
    }

    saveCheckboxState();
}

function saveCheckboxState() {
    const cs = {};
    document.querySelectorAll('.ex-check').forEach(c => { if (c.dataset.id) cs[c.dataset.id] = c.checked; });
    try { localStorage.setItem('forge_checks', JSON.stringify(cs)); } catch (e) { }
}
function loadCheckboxState() {
    try { const s = localStorage.getItem('forge_checks'); return s ? JSON.parse(s) : {}; } catch (e) { return {}; }
}

// ──────────────────────────────────────────────
// TIPS HTML
// ──────────────────────────────────────────────
function buildTipsHtml(tips) {
    if (!tips || tips.length === 0) return '';
    return `<ul class="ex-tips">${tips.map(t => `<li>${t}</li>`).join('')}</ul>`;
}

// ──────────────────────────────────────────────
// SIMPLE CARD (warmup / cooldown)
// ──────────────────────────────────────────────
function buildSimpleCard(ex, idx, prefix, phaseClass, savedChecks) {
    const id = `${prefix}-${idx}`;
    const checked = savedChecks[id] || false;

    const card = document.createElement('div');
    card.className = `exercise-card ${phaseClass}${checked ? ' completed' : ''}`;
    card.style.animationDelay = `${idx * 0.07}s`;

    card.innerHTML = `
    <div class="ex-card-inner">
      <div class="ex-top-row">
        <input type="checkbox" class="ex-check" data-id="${id}" id="chk-${id}" ${checked ? 'checked' : ''}>
        <div class="ex-main-info">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-meta">
            <span class="ex-tag">⏱ ${ex.duration}</span>
            <span class="ex-tag muted-tag">${prefix === 'warmup' ? 'Warm-Up' : 'Cool-Down'}</span>
          </div>
        </div>
        <label class="done-pill-wrap" for="chk-${id}">
          <span class="done-pill ${checked ? 'done' : ''}">${checked ? '✓ Done' : 'Mark Done'}</span>
        </label>
      </div>
      ${ex.tips ? `
      <div class="ex-expand-row">
        <button class="tips-toggle" type="button">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          How to do it
          <svg class="tips-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
      </div>
      <div class="tips-body" style="display:none;">${buildTipsHtml(ex.tips)}</div>
      ` : ''}
    </div>`;

    wireCard(card, id, ex);
    return card;
}

// ──────────────────────────────────────────────
// MAIN EXERCISE CARD
// ──────────────────────────────────────────────
function buildMainCard(ex, idx, level, savedChecks) {
    const id = `main-${idx}`;
    const checked = savedChecks[id] || false;
    const cfg = LEVEL_CONFIG[level];

    const card = document.createElement('div');
    card.className = `exercise-card main-card${checked ? ' completed' : ''}`;
    card.style.animationDelay = `${idx * 0.07}s`;

    card.innerHTML = `
    <div class="ex-card-inner">
      <div class="ex-top-row">
        <input type="checkbox" class="ex-check" data-id="${id}" id="chk-${id}" ${checked ? 'checked' : ''}>
        <div class="ex-main-info">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-muscles">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            ${ex.muscles}
          </div>
          <div class="ex-meta">
            <span class="ex-tag sets-tag">📊 ${cfg.sets} Sets</span>
            <span class="ex-tag reps-tag">🔁 ${cfg.reps} Reps</span>
            <span class="ex-tag rest-tag">⏸ ${cfg.rest} rest</span>
          </div>
        </div>
        <label class="done-pill-wrap" for="chk-${id}">
          <span class="done-pill ${checked ? 'done' : ''}">${checked ? '✓ Done' : 'Mark Done'}</span>
        </label>
      </div>

      <div class="ex-expand-row">
        ${ex.tips ? `
        <button class="tips-toggle" type="button">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Form Guide
          <svg class="tips-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </button>` : ''}
        ${ex.yt ? `
        <a class="yt-btn" href="${ytUrl(ex.yt)}" target="_blank" rel="noopener noreferrer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.3-1.9-1.2-2.7c-1.1-1.2-2.4-1.2-3-1.3C16.4 3 12 3 12 3s-4.4 0-6.8.1c-.6.1-1.9.1-3 1.3C1.3 5.2 1 7 1 7S.7 9.1.7 11.2v2c0 2.1.3 4.2.3 4.2s.3 1.9 1.2 2.7c1.1 1.2 2.6 1.1 3.3 1.2C7.2 21.4 12 21.4 12 21.4s4.4 0 6.8-.2c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.7 1.2-2.7s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zM9.7 15.5V8.4l8.1 3.6-8.1 3.5z"/></svg>
          Watch Tutorial on YouTube
        </a>` : ''}
      </div>

      ${ex.tips ? `<div class="tips-body" style="display:none;">${buildTipsHtml(ex.tips)}</div>` : ''}
    </div>`;

    wireCard(card, id, ex);
    return card;
}

// ──────────────────────────────────────────────
// WIRE CARD INTERACTIONS
// ──────────────────────────────────────────────
function wireCard(card, id, ex) {
    const cb = card.querySelector('.ex-check');
    const pill = card.querySelector('.done-pill');

    cb.addEventListener('change', () => {
        card.classList.toggle('completed', cb.checked);
        pill.textContent = cb.checked ? '✓ Done' : 'Mark Done';
        pill.classList.toggle('done', cb.checked);
        updateProgress();
    });

    const toggle = card.querySelector('.tips-toggle');
    if (toggle) {
        const body = card.querySelector('.tips-body');
        const arrow = toggle.querySelector('.tips-arrow');
        toggle.addEventListener('click', () => {
            const open = body.style.display === 'none';
            body.style.display = open ? 'block' : 'none';
            arrow.style.transform = open ? 'rotate(180deg)' : '';
            toggle.classList.toggle('active', open);
        });
    }
}

// ──────────────────────────────────────────────
// GENERATE
// ──────────────────────────────────────────────
function generateWorkout(muscleGroup, level, duration) {
    const cfg = LEVEL_CONFIG[level];
    const exercises = pick(DB[muscleGroup], cfg.count);
    const warmupSet = pick(WARMUPS, 3);
    const cooldownSet = pick(COOLDOWNS, 2);

    try { localStorage.removeItem('forge_checks'); } catch (e) { }
    const savedChecks = {};

    const warmupEl = document.getElementById('warmupExercises');
    const mainEl = document.getElementById('mainExercises');
    const cooldownEl = document.getElementById('cooldownExercises');

    warmupEl.innerHTML = '';
    mainEl.innerHTML = '';
    cooldownEl.innerHTML = '';

    warmupSet.forEach((ex, i) => warmupEl.appendChild(buildSimpleCard(ex, i, 'warmup', 'warmup-card', savedChecks)));
    exercises.forEach((ex, i) => mainEl.appendChild(buildMainCard(ex, i, level, savedChecks)));
    cooldownSet.forEach((ex, i) => cooldownEl.appendChild(buildSimpleCard(ex, i, 'cooldown', 'cooldown-card', savedChecks)));

    const labels = { chest: 'Chest', back: 'Back', shoulders: 'Shoulders', arms: 'Arms', legs: 'Legs', abs: 'Abs', fullbody: 'Full Body' };
    document.getElementById('workoutTitle').textContent = `${labels[muscleGroup]} · ${level.charAt(0).toUpperCase() + level.slice(1)}`;
    document.getElementById('workoutMeta').textContent = `${exercises.length} exercises · ${cfg.sets} sets each · ${duration} min session`;

    document.getElementById('workoutOutput').style.display = 'block';
    state = { generated: true, muscleGroup, level, duration, exercises, warmupSet, cooldownSet };
    saveState();
    updateProgress();
}

// ──────────────────────────────────────────────
// RESTORE
// ──────────────────────────────────────────────
function restoreWorkout() {
    if (!state.generated || !state.exercises) return;
    const savedChecks = loadCheckboxState();

    const warmupEl = document.getElementById('warmupExercises');
    const mainEl = document.getElementById('mainExercises');
    const cooldownEl = document.getElementById('cooldownExercises');
    warmupEl.innerHTML = mainEl.innerHTML = cooldownEl.innerHTML = '';

    state.warmupSet.forEach((ex, i) => warmupEl.appendChild(buildSimpleCard(ex, i, 'warmup', 'warmup-card', savedChecks)));
    state.exercises.forEach((ex, i) => mainEl.appendChild(buildMainCard(ex, i, state.level, savedChecks)));
    state.cooldownSet.forEach((ex, i) => cooldownEl.appendChild(buildSimpleCard(ex, i, 'cooldown', 'cooldown-card', savedChecks)));

    const labels = { chest: 'Chest', back: 'Back', shoulders: 'Shoulders', arms: 'Arms', legs: 'Legs', abs: 'Abs', fullbody: 'Full Body' };
    document.getElementById('workoutTitle').textContent = `${labels[state.muscleGroup]} · ${state.level.charAt(0).toUpperCase() + state.level.slice(1)}`;
    document.getElementById('workoutMeta').textContent = `${state.exercises.length} exercises · ${LEVEL_CONFIG[state.level].sets} sets each · ${state.duration} min session`;

    document.getElementById('workoutOutput').style.display = 'block';
    document.getElementById('muscleGroup').value = state.muscleGroup;
    document.getElementById('expLevel').value = state.level;
    document.getElementById('duration').value = state.duration;

    updateProgress();
}

// ──────────────────────────────────────────────
// TIMER
// ──────────────────────────────────────────────
let timerInterval = null, timerSeconds = 0, timerRunning = false;

function formatTime(s) {
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function renderTimer() { document.getElementById('timerDisplay').textContent = formatTime(timerSeconds); }

function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    document.getElementById('timerDisplay').classList.add('running');
    timerInterval = setInterval(() => {
        timerSeconds++;
        renderTimer();
        try { localStorage.setItem('forge_timer', timerSeconds); } catch (e) { }
    }, 1000);
}
function pauseTimer() {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById('timerDisplay').classList.remove('running');
}
function resetTimer() {
    pauseTimer(); timerSeconds = 0; renderTimer();
    try { localStorage.removeItem('forge_timer'); } catch (e) { }
}

// ──────────────────────────────────────────────
// NAV
// ──────────────────────────────────────────────
function initNavScroll() {
    const nb = document.getElementById('navbar');
    window.addEventListener('scroll', () => nb.classList.toggle('scrolled', window.scrollY > 20));
}

// ──────────────────────────────────────────────
// INIT
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initNavScroll();

    try {
        const t = parseInt(localStorage.getItem('forge_timer') || '0');
        if (t > 0) { timerSeconds = t; renderTimer(); }
    } catch (e) { }

    restoreWorkout();

    document.getElementById('generateBtn').addEventListener('click', () => {
        const muscleGroup = document.getElementById('muscleGroup').value;
        if (!muscleGroup) {
            const sel = document.getElementById('muscleGroup');
            sel.focus(); sel.style.borderColor = '#ff6b35';
            setTimeout(() => sel.style.borderColor = '', 1500);
            return;
        }
        const level = document.getElementById('expLevel').value;
        const duration = document.getElementById('duration').value;
        const btnText = document.querySelector('.btn-text');
        const loader = document.getElementById('btnLoader');
        const btn = document.getElementById('generateBtn');

        btnText.style.opacity = '0';
        loader.classList.add('active');
        btn.disabled = true;

        setTimeout(() => {
            generateWorkout(muscleGroup, level, duration);
            btnText.style.opacity = '1';
            loader.classList.remove('active');
            btn.disabled = false;
            document.getElementById('workoutOutput').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1000);
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
        if (!confirm('Reset your current workout?')) return;
        document.getElementById('workoutOutput').style.display = 'none';
        ['warmupExercises', 'mainExercises', 'cooldownExercises'].forEach(id => {
            document.getElementById(id).innerHTML = '';
        });
        state = { generated: false };
        saveState();
        try { localStorage.removeItem('forge_checks'); } catch (e) { }
        updateProgress();
        resetTimer();
    });

    document.getElementById('startBtn').addEventListener('click', startTimer);
    document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
    document.getElementById('resetTimerBtn').addEventListener('click', resetTimer);
});