export type GuideSource = { title: string; url: string; publisher: string }
export type GuideFaq = { question: string; answer: string }
export type Guide = {
  slug: string
  title: string
  category: string
  heroSummary: string
  metaTitle: string
  metaDescription: string
  readTimeMinutes: number
  lastUpdated: string
  keyTakeaways: string[]
  contentMarkdown: string
  faqs?: GuideFaq[]
  sources: GuideSource[]
}

export const guideCategories: Record<string, string> = {
  "Getting started": "Start your learner journey: Ls application, licence steps, and the path to Ps.",
  "Parent & supervisor coaching": "How to supervise properly, keep it calm, and build safe habits.",
  "Logbook & hours": "How to plan, record, and complete supervised hours efficiently and safely.",
  "Hazard perception": "HPT preparation and real-world hazard scanning skills.",
  "CBT&A competencies": "The 23 competencies explained with practical drills and coaching cues.",
  "Test day & assessments": "Practical test preparation and common mistakes to avoid.",
  "Confidence & mindset": "Building confidence and managing driving anxiety.",
}

export const guides: Guide[] = [
  {
    slug: "act-learner-to-ps-roadmap",
    title: "ACT Learner to Ps Roadmap: a step-by-step checklist (Canberra)",
    category: "Getting started",
    heroSummary:
      "Everything you need to go from pre-learner course to your Ps in the ACT, in a clean order you can follow.",
    metaTitle: "ACT learner to Ps roadmap (Canberra): steps, hours, HPT, logbook",
    metaDescription:
      "A practical step-by-step guide to getting your ACT Ps: learner licence steps, supervised hours, night driving, HPT, CBT&A vs government assessment, and what to bring to Access Canberra.",
    readTimeMinutes: 12,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Do the pre-learner course + pass the ACT Road Rules test before you apply for your Ls.",
      "Plan your supervised hours early: requirements depend on your age (including night hours).",
      "Complete the Hazard Perception Test after 3 months on your Ls, then finish hours and assessment.",
      "Choose your assessment path: CBT&A (logbook method) or a one-off government practical driving assessment.",
    ],
    contentMarkdown: `# The full path, in order

This is the **ACT process** in the order that avoids rework, missed requirements, and last‑minute stress.

## Step 1: Pre-learner course and Road Rules test

To apply for an ACT learner licence, you need to:

- Be **at least 15 years and 9 months old**
- Complete a **pre-learner licence course**
- Pass the **ACT Road Rules test** via an ACT training provider
- Then visit an Access Canberra Service Centre to apply

(See the official learner licence steps for the current process and provider list.)  
Sources: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-learner-driver-licence

## Step 2: Apply for your learner licence (your Ls)

At the Service Centre you will:

- Do an eyesight check
- Provide proof of identity and residency
- Bring your Road Rules test certificate
- Pay the fee

You will be issued a logbook and L plates, and your licence card is mailed.  
If your learner licence was issued after **1 January 2020**, it is valid for **5 years** and the Road Rules test certificate is valid for **2 years**.  
Sources: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-learner-driver-licence

## Step 3: Hold your learner licence for the minimum period

To upgrade to your Ps, you need to hold an active learner licence for:

- **12 months**, or
- **6 months** if you were **25 or older** when you got your learner licence

Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

## Step 4: Do the Hazard Perception Test (HPT)

After **3 months** of having your Ls, complete the **online HPT**.

- It is required for learner licence holders issued or renewed since **1 January 2020**
- It’s online and includes a practice test and the real test

Sources: https://safeplatestesting.act.gov.au/c/spt, https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

## Step 5: Do your supervised driving hours (and your night hours)

The number of hours required depends on your age:

- Learner licence issued before you turned 25: **100 supervised hours**, including **10 hours at night**
- Age 25 or older: **50 supervised hours**, including **5 hours at night**

You must have a fully licenced Australian driver in the passenger seat (family/friend) or an ACT Accredited Driving Instructor.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

### Credited hours (how to finish faster without cutting corners)

You can receive **3 hours credit** for each hour supervised by an ACT Accredited Driving Instructor (up to **10 hours** of instructor time).  
That means 10 hours of lessons can credit 30 hours towards your total.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

There are also optional road safety courses that can provide credit (check the current list and credits in the official guidance).  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

## Step 6: Get assessed (two pathways)

You can complete either:

- **CBT&A** (logbook method) with an ACT Accredited Driving Instructor, or
- A **one‑off practical driving assessment** with an ACT Government Licence Examiner

If you choose CBT&A, your instructor assesses you across **23 competencies** over lessons (there is a minimum number of lessons, but most learners need more).  
Sources: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence, https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf

## Step 7: Visit Access Canberra to be issued your Ps

Bring:

- Your logbook with hours recorded and competencies signed off (if doing CBT&A)
- Certificates for any credited courses you’re claiming
- Proof of identity
- Payment method

After you’re issued, your physical card is mailed, and you get a temporary licence to use in the meantime.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

# Practical planning that makes this easier

## A realistic timeline (for most families)

- Weeks 1–4: car control + quiet streets + short trips
- Weeks 5–8: intersections + roundabouts + higher speeds
- Weeks 9–12: parking + merging + Canberra parkways + busier areas
- Then: repeat, expand, and deliberately add night, rain, peak traffic and “unknown routes”

## The “minimums” are not the goal

Treat the required hours as the floor, not the finish line. Your real target is:
- hazard scanning that actually happens automatically,
- calm decision-making under pressure,
- and being predictable to other road users.

# Related guides on this site

- Parent Supervisor Playbook
- Your 100-hour plan
- Hazard Perception Test training plan
- CBT&A competency roadmap
- Logbook audit-proofing checklist
`,
    faqs: [
      {
        question: "How many supervised hours do I need in the ACT?",
        answer:
          "It depends on your age. Under 25: 100 hours including 10 night. 25+: 50 including 5 night (official guidance).",
      },
      {
        question: "When can I do the Hazard Perception Test?",
        answer:
          "After you have held your ACT learner licence for 3 months. Use the practice test first to check your device.",
      },
      {
        question: "Do I have to do CBT&A?",
        answer:
          "No. You can do CBT&A with an accredited instructor, or you can do a one-off practical driving assessment with a government examiner.",
      },
    ],
    sources: [
      {
        title: "Get your learner driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-learner-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "Safe Plates Testing (HPT & Knowledge Trainer)",
        url: "https://safeplatestesting.act.gov.au/c/spt",
        publisher: "ACT Government (Safe Plates Testing)",
      },
      {
        title: "Hazard Perception Test (HPT) information & FAQ",
        url: "https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421",
        publisher: "ACT Government (Safe Plates Testing)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "parent-supervisor-playbook",
    title: "Parent Supervisor Playbook: coach a learner driver without starting a family feud",
    category: "Parent & supervisor coaching",
    heroSummary:
      "A practical coaching system for parents and supervisors: what to say, what to practise, and how to build skill without stress.",
    metaTitle: "Parent supervisor playbook (ACT learners): coaching scripts, lesson plans, calm drives",
    metaDescription:
      "A practical coaching system for ACT learner drivers and parents: lesson structure, scripts, safety rules, feedback that works, and a progressive practice plan.",
    readTimeMinutes: 14,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Use a repeatable lesson structure: plan → brief → drive → debrief → logbook.",
      "Speak in short, pre-agreed scripts. Avoid “random yelling” feedback.",
      "Train one skill at a time, then deliberately add complexity (traffic, speed, night, rain).",
      "Make safety non-negotiable: calm pull-over protocol, no shame, quick reset.",
    ],
    contentMarkdown: `# The problem: most learner driving fails in the passenger seat, not the driver's seat

The car is fine. The learner is (mostly) fine. The passenger seat coaching is the chaos generator.

This playbook gives you a system that is:

- predictable for the learner,
- safe for everyone,
- and efficient for building skill.

## The 5-part lesson structure (use every time)

### Plan (2 minutes)
Pick **one main skill** and **one “keep alive” skill**.

- Main skill: today’s focus (example: roundabout approach speed)
- Keep alive skill: always practise (example: mirror checks)

Define the route. Define the “pull over” locations.

### Brief (60 seconds)
Set expectations:
- What success looks like
- What you will say (scripts)
- What the learner should do if overloaded (“pause button”)

### Drive (20–60 minutes)
Coach with short cues, not speeches.

### Debrief (3 minutes)
Ask:
- What felt easier today?
- What felt harder today?
- What will we repeat next time?

### Logbook (2 minutes)
Record hours immediately. Don’t leave it for “later”, because later is a fantasy.

## Coaching rules that stop fights

### Rule 1: Tell early, not late
Late instructions cause panic. Aim for **early cues**, with time to think.

Bad:
- “Turn here!” (at the turn)

Better:
- “Next set of lights: left turn. We’re setting up now.”

### Rule 2: One sentence only
If you need two sentences, you needed a pull-over.

### Rule 3: Separate safety from learning
You can be *safe* without being *perfect*.

Say:
- “Safe choice. Now let’s make it smoother.”

Not:
- “That was awful.”

### Rule 4: Use the same words every time
Your learner is building automatic responses. Random phrasing slows learning.

Pick a consistent set of cues (examples below) and stick with them.

## The “pull over” protocol (non-negotiable)

If either person is overloaded:

1. Signal.
2. Pull over somewhere legal and safe.
3. Do a 20-second reset: breathe, shoulders down, unclench jaw.
4. Decide: continue, swap drivers, or end session.

No blame. No post-mortem in the moment. Just reset and move on.

## Scripts you can steal (short, calm, repeatable)

### Speed and space
- “Ease off. Create space.”
- “Match the limit. Hold steady.”
- “Three-second gap.”

### Intersections and scanning
- “Mirrors.”
- “Check left–right–left.”
- “What’s the biggest risk here?”

### Lane changes
- “Mirror, signal, head check, go.”
- “Make space first.”

### Roundabouts
- “Slow early.”
- “Pick a gap, commit.”
- “Exit signal if practical.”

### Parking
- “Slow hands.”
- “Stop. Reset. Try again.”

## The progression ladder (how to add difficulty without chaos)

Learners improve fastest when you add difficulty **one variable at a time**:

- Start: quiet streets, low speed, familiar route
- Add: busier streets *or* higher speed *or* new route (not all at once)
- Add: complex intersections, multi-lane roads, merging
- Add: night, rain, peak traffic, unfamiliar destinations

If a drive goes badly, don’t “push through”. Drop one variable next time.

## Games that build skill without making it childish

- **Hazard hunt**: “Name three potential hazards in the next 10 seconds.”
- **Gap calling**: “Would you go in that gap? Why?”
- **Sign scout**: “What’s the next speed sign likely to be?”
- **Mirror checks**: “Tell me what’s behind us in one sentence.”

## What to practise first (the highest ROI skills)

1. **Scanning** (mirrors, head checks, “what’s coming next?”)
2. **Speed choice** (smooth acceleration/braking, set early)
3. **Space** (following distance, buffer from hazards)
4. **Positioning** (lane position, turning position)
5. **Communication** (signals, predictable behaviour)

If you get these right, everything else becomes easier.

## Instructional scripting (what to say, not what to hope)

Most supervisors “know what they mean” but the learner doesn’t. That’s the classic *curse of knowledge* problem.

Use a simple script format:

- **I will** (your job)
- **You will** (their job)
- **Success looks like** (one measurable outcome)

Examples:

### Approach a roundabout
- **I will** tell you the lane early and remind you to slow early.
- **You will** choose the lane, slow before the line, and look right for a safe gap.
- **Success looks like**: one smooth approach with a calm gap choice.

### Lane change
- **I will** say “mirror–signal–head check” early.
- **You will** create space, check blind spot, then move across smoothly.
- **Success looks like**: lane change with no abrupt steering and no surprise to other drivers.

### Parking reset
- **I will** keep the voice calm and call “stop” if needed.
- **You will** stop, breathe, and restart the routine.
- **Success looks like**: two calm attempts, not one perfect attempt.

## Tell → Show → Do (the fastest way to teach a new skill)

When introducing a new skill:

- **Tell**: explain the routine in one minute (max).
- **Show**: demonstrate once (or use a quick walk-through in the carpark).
- **Do**: learner repeats in a tight loop 6–10 times.

If the learner can’t repeat it, you either:
- simplified it too little, or
- added too many variables at once.

## “Passenger mode” training (before the learner drive gets hard)

On days when driving is too much, you can still train hazard skills.

Do a short drive where the learner sits in the passenger seat and answers:

- “What’s the biggest risk right now?”
- “What will that car do next?”
- “Where’s the escape space?”

This builds scanning and prediction without the extra load of steering and braking.

# Related guides

- Your 100-hour plan
- Night driving made simple
- Logbook audit-proofing
- CBT&A competency roadmap
`,
    faqs: [
      {
        question: "How long should a learner practice drive be?",
        answer: "Aim for 20–60 minutes. Stop while performance is still good. Quality beats endurance.",
      },
      {
        question: "What if we keep arguing in the car?",
        answer:
          "Stop coaching live. Use the pull-over protocol, shorten drives, and consider using an instructor to reset habits and reduce family friction.",
      },
      {
        question: "Should I teach everything or let an instructor do it?",
        answer:
          "A mix works best. Use an instructor for structured skill building and tough areas, and use home practice for repetition and real-world variety.",
      },
    ],
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "your-100-hour-plan",
    title: "Your 100-hour plan: how to build skill (not just logbook numbers)",
    category: "Logbook & hours",
    heroSummary:
      "A realistic plan for hitting your supervised hours while deliberately training the skills that make the Ps assessment easy.",
    metaTitle: "ACT 100-hour plan: schedule, night hours, skill progression, logbook",
    metaDescription:
      "A structured plan for supervised driving hours in the ACT: weekly targets, night driving strategy, skill progression, and a practical logbook workflow.",
    readTimeMinutes: 11,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Work backwards from your target date and set weekly hour targets.",
      "Treat night hours as a training block, not a box to tick.",
      "Repeat the same route until smooth, then add new routes and conditions.",
      "Log hours immediately and keep proof habits clean.",
    ],
    contentMarkdown: `# Step 1: Know your target hours

In the ACT, the required supervised hours depend on age:

- Under 25: **100 hours**, including **10 night**
- 25 or older: **50 hours**, including **5 night**

Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

# Step 2: Pick a target date and work backwards

Example (under 25):

- 100 hours over 12 months = ~2 hours/week
- 100 hours over 6 months = ~4 hours/week
- 100 hours over 12 weeks = ~8–9 hours/week (ambitious and usually stressful)

Most families do best with **2–5 hours/week** plus occasional longer blocks.

# Step 3: Use a “variety checklist” so your hours actually matter

If you only drive the same calm route, you can hit 100 hours and still be unprepared.

Aim to tick all of these across your learner period:

## Conditions
- Dry daylight
- Light rain
- Heavy rain (if safe)
- Dusk and night
- Peak traffic and off-peak

## Roads
- Quiet local streets
- 60–70 km/h arterials
- Multi-lane roads
- Roundabouts (small + multi-lane)
- Canberra parkways / higher speed roads (where appropriate)
- Car parks (busy and empty)

## Tasks
- Parallel park
- Reverse park
- Three-point turn
- Lane changes
- Merging
- School zone awareness

# Step 4: Night hours: make them easy

Night driving is easiest to collect when it is planned and predictable.

- Start with familiar routes at dusk
- Add short “loops” near home
- Progress to busier streets and rain only once calm
- Keep sessions shorter (fatigue matters more at night)

# Step 5: Build a weekly cadence

A simple week plan:

- 1 short skills session (20–30 min): one focus skill
- 1 normal session (45–60 min): mixed route
- Optional bonus: errands, sport drop-offs, groceries

Errands are great because they teach:
- planning,
- parking,
- and dealing with real traffic.

# Step 6: Logbook workflow that avoids pain

- Log immediately after the drive
- Make one person responsible (not “everyone”)
- Do a weekly 2-minute review: totals, night hours, gaps in variety

# Related guides

- Logbook audit-proofing
- Night driving made simple
- Using instructor credited hours
- Lesson reflection system
`,
    faqs: [
      {
        question: "How many hours per week should we aim for?",
        answer:
          "As a baseline: 2–5 hours/week is sustainable for most families. More is fine if it stays calm and consistent.",
      },
      {
        question: "How do we get night hours without stress?",
        answer:
          "Start at dusk on familiar routes, keep it short, and gradually add complexity only after the learner is calm and smooth.",
      },
      {
        question: "Do errands count?",
        answer:
          "Yes, if they’re supervised and recorded correctly. Errands are actually high-value practice because they are real-world.",
      },
    ],
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "hazard-perception-training",
    title: "Hazard Perception Test (HPT): what it is, how it works, and how to train for it",
    category: "Hazard perception",
    heroSummary:
      "A practical training plan for the ACT online HPT, plus the real-world driving habits that make the test easier.",
    metaTitle: "ACT Hazard Perception Test: how it works + training plan (practice to pass)",
    metaDescription:
      "Understand the ACT Hazard Perception Test (HPT), when to take it, what it measures, and how to train scanning and decision-making so you pass confidently.",
    readTimeMinutes: 12,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Train what the HPT measures: early hazard detection and appropriate response timing.",
      "Use the practice tests to learn the interface, then train real-world scanning on every drive.",
      "Build habits: slow early, create space, scan intersections, watch for hidden hazards.",
    ],
    contentMarkdown: `# What the HPT is (and why it matters)

The HPT is an online test that measures your ability to detect and respond to potentially dangerous situations.  
Source: https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

## Who must do it (ACT)
The HPT must be successfully completed by learner licence holders issued or renewed since **1 January 2020** before upgrading to a provisional licence.  
Sources: https://safeplatestesting.act.gov.au/c/spt, https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

## When you can do it
You must have held your learner licence for **at least 3 months** before attempting it.  
Source: https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

# How the test works (mechanics)

On the HPT site, you’ll watch video clips and respond when you see hazards develop.  
The test includes **25 videos** and typically takes **20–30 minutes**.  
Source: https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

# The core skill: seeing hazards early (not reacting late)

Most learners fail HPT practice because they:

- focus on the obvious thing (car in front),
- miss the “edge of scene” risks (pedestrians, bikes, side streets),
- and react late.

Your job is to build a **predictive scan**:
- What could move into my path?
- What will this driver do next?
- Where is the hidden risk?

# A 2-week training plan (simple and effective)

## Days 1–2: Learn the interface
- Do the practice test to make sure your device works.
- Learn how the click timing feels.

## Days 3–7: Train scanning on real drives (10 minutes per drive)
On every supervised drive, do a “hazard call-out” block:

- The driver says: “Potential hazard: ____”
- The supervisor asks: “What’s your plan?”

Examples:
- “Car creeping at side street: I’m easing off.”
- “Pedestrian near crossing: I’m covering the brake.”
- “Bike lane ending: I’m checking mirrors and giving space.”

## Days 8–12: Combine scanning with speed control
Your scan is only useful if you adjust speed and space early.

Repeat:
- slow early,
- widen your buffer,
- commit smoothly when safe.

## Days 13–14: Practice test again, then sit the real test
Do one last practice run, then sit the real test when you’re alert and uninterrupted.

# Three habits that raise your HPT score (and your real safety)

1. **Slow early at intersections**: speed is time.
2. **Create space**: a buffer gives you options.
3. **Look for “hidden hazards”**: behind parked cars, near driveways, at crossings, around buses.

# If you fail (reset strategy)

If you fail, don’t keep clicking harder. Do this:

- Take 24 hours off
- Do two supervised drives with deliberate scanning
- Do the practice test again
- Then reattempt

(Official waiting periods and fees are listed on the HPT page.)  
Source: https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421

# Related guides

- Parent supervisor playbook
- Roundabout masterclass
- Canberra parkways and merging
`,
    faqs: [
      {
        question: "How soon can I do the HPT after getting my Ls?",
        answer: "After 3 months. The official HPT page explains eligibility and provides practice tests.",
      },
      {
        question: "Is the HPT hard?",
        answer:
          "It’s very passable if you train scanning and decision timing. Most failures come from late hazard recognition and inconsistent responses.",
      },
      {
        question: "Should I practise on mobile?",
        answer:
          "A larger screen can be easier to see hazards. Use the practice test to check what works best on your device.",
      },
    ],
    sources: [
      {
        title: "Safe Plates Testing (HPT & Knowledge Trainer)",
        url: "https://safeplatestesting.act.gov.au/c/spt",
        publisher: "ACT Government (Safe Plates Testing)",
      },
      {
        title: "Hazard Perception Test (HPT) information & FAQ",
        url: "https://safeplatestesting.act.gov.au/c/spt?a=da&did=2001421",
        publisher: "ACT Government (Safe Plates Testing)",
      },
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "cbta-competency-roadmap",
    title: "CBT&A in the ACT: how the 23 competencies work and how to practise them",
    category: "CBT&A competencies",
    heroSummary:
      "A clear explanation of CBT&A (logbook method) and how to train toward the 23 competencies efficiently.",
    metaTitle: "CBT&A ACT: 23 competencies explained + practice plan (logbook method)",
    metaDescription:
      "Understand CBT&A in the ACT: what instructors assess across 23 competencies, how lessons are structured, and how to practise efficiently at home.",
    readTimeMinutes: 13,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "CBT&A is assessed across 23 competencies over lessons with an accredited instructor.",
      "Train at home to accelerate lesson progress: repetition builds automatic skills.",
      "Use a skills ladder: controls → low traffic → intersections → complex traffic → independent planning.",
    ],
    contentMarkdown: `# What CBT&A is

CBT&A (Competency Based Training and Assessment) is an assessment pathway where an ACT Accredited Driving Instructor trains and assesses you across **23 competencies** over the course of lessons.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

The competencies are published in the ACT Driver Competencies document.  
Source: https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf

# Why CBT&A can be faster (when done properly)

Because you’re being assessed across competencies during lessons, you’re not “cramming” for a single test day. But it only works if you practice between lessons.

# The competence ladder (how to progress efficiently)

## Phase 1: Control and routine (competencies 1–6 in spirit)
- cabin drill
- starting, moving off, steering
- smooth stopping and low-speed control

## Phase 2: Core traffic skills
- turns, roundabouts, lane discipline
- speed control and following distance
- gap selection

## Phase 3: Complexity and independence
- higher speed roads and merging
- complex intersections
- hazard management under pressure
- planning routes and self-correcting

# How to practise at home so lessons actually move forward

Home practice is where skills become automatic.

Use this pattern:

1. **Instructor lesson** = learn the correct method
2. **Home repetition** = lock it in
3. **Next lesson** = demonstrate consistency, then increase difficulty

If you don’t repeat between lessons, you pay for the same learning twice.

# What instructors (and auditors) care about

The competencies include defined performance requirements and are subject to audit processes.  
Source: https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf

That’s why consistency matters: you need to demonstrate the skill reliably, not accidentally.

# How to use our competency guides

In this knowledge base you’ll find:
- one guide per competency (quick and practical),
- plus “bridging guides” (roundabouts, parking, night driving, merging).

# Related guides

- ACT learner to Ps roadmap
- Logbook audit-proofing
- Common assessment fails and fixes
`,
    faqs: [
      {
        question: "Is CBT&A the same as the logbook method?",
        answer: "Yes. In the ACT, CBT&A is commonly referred to as the logbook method (official guidance).",
      },
      {
        question: "Do I still need the required hours if I do CBT&A?",
        answer: "Yes. CBT&A changes the assessment pathway, not the supervised hour requirement.",
      },
      {
        question: "How many lessons do I need?",
        answer:
          "There is a minimum number of lessons, but many learners need more to reach consistent competency (official guidance discusses typical ranges).",
      },
    ],
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "lesson-reflection-system",
    title: "The lesson reflection system: turn every drive into faster progress",
    category: "Parent & supervisor coaching",
    heroSummary:
      "A simple debrief and journalling method that builds self-awareness and accelerates skills between lessons.",
    metaTitle: "Learner driver reflection system: debrief questions, journal template, faster progress",
    metaDescription:
      "Use a structured 3-minute debrief after each drive to build self-awareness, fix mistakes, and accelerate learner driver progress. Includes printable templates.",
    readTimeMinutes: 8,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "A 3-minute debrief after every drive compounds progress fast.",
      "Write down one win, one improvement, and one plan for next time.",
      "Track triggers: speed, traffic, night, roundabouts. Then train them deliberately.",
    ],
    contentMarkdown: `# Why reflection matters

Driving skill is a mix of:
- perception (what you notice),
- decision-making (what you choose),
- and control (what you do with the car).

If you don’t reflect, you repeat the same errors and call it “experience”.

# The 3-minute debrief (do this every time)

## 1) One win
- “What did I do well today?”

Make it specific:
- “I checked mirrors before slowing.”
Not:
- “I was good.”

## 2) One improvement
- “What is the one thing I will do better next time?”

Again, specific:
- “I will slow earlier before the roundabout.”
Not:
- “I will be less nervous.”

## 3) One plan
- “What will we practise next drive?”

A plan should be measurable:
- “Three roundabouts on the same route.”
- “Five lane changes on a 60 zone.”

# Capture “triggers”
Most stress spikes happen with:
- high speed,
- busy intersections,
- multi-lane roads,
- night or rain,
- unfamiliar routes.

Write down which trigger showed up today, then train it intentionally.

# A simple scoring system (optional)
Rate 1–5:
- calm
- scanning
- speed choice
- space
- smoothness

Only track trends. Don’t weaponise numbers.

# Download templates
Use the templates in our downloads pack to create printable or fillable versions for your family.

# Related guides
- Parent supervisor playbook
- Your 100-hour plan
- Driving anxiety toolkit
`,
    faqs: [
      {
        question: "Is journalling overkill?",
        answer: "Not if you keep it short. Three minutes per drive is enough to create consistent improvement.",
      },
      {
        question: "Should the supervisor write it or the learner?",
        answer: "The learner writes it if possible. That builds self-correction and ownership.",
      },
    ],
    sources: [
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "night-driving-made-simple",
    title: "Night driving made simple: how to get night hours safely and confidently",
    category: "Logbook & hours",
    heroSummary: "A step-by-step progression for night driving that builds confidence without pushing too hard.",
    metaTitle: "Night driving for learners (ACT): progression plan + night hour strategy",
    metaDescription:
      "A practical progression for learner night driving: start at dusk, build scanning and spacing, add complexity gradually, and collect night hours safely.",
    readTimeMinutes: 8,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Start at dusk on familiar routes; keep sessions short.",
      "Train light management: dip early, avoid glare, clean screens and windscreens.",
      "Night driving is scanning and space management, not just ‘seeing in the dark’.",
    ],
    contentMarkdown: `# First: know your night-hour requirement

Under 25: the supervised hours include **10 hours at night**.  
25+: **5 hours at night**.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

# The progression plan

## Stage 1 (2–3 sessions): dusk loops near home
- familiar streets
- low speeds
- minimal traffic
Goal: calm steering, smooth braking, and consistent scanning.

## Stage 2 (2–4 sessions): add 60 zones and roundabouts
- still familiar routes
- add a couple of roundabouts
Goal: speed choice and gap judgement while visibility changes.

## Stage 3: busier roads + longer routes
- multi-lane roads
- merging where appropriate
Goal: decision-making without rush.

## Stage 4: wet night driving (only after confidence)
Goal: longer stopping distances, slower approach speeds, more buffer space.

# Night driving essentials checklist

- Windscreen clean (inside and out)
- Dashboard lights set low enough to reduce glare
- No bright phone screens
- Dip headlights early for oncoming traffic
- Increase following distance

# What to coach in the passenger seat
- “Slow early.”
- “Create space.”
- “Scan the edges.”
- “Cover the brake when uncertain.”

# Related guides
- Hazard Perception Test training
- Parent supervisor playbook
- Canberra parkways and merging
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "logbook-audit-proofing",
    title: "Logbook audit-proofing: how to keep your hours clean and stress-free",
    category: "Logbook & hours",
    heroSummary: "Practical habits that prevent logbook headaches, missing signatures, and messy hour totals.",
    metaTitle: "ACT learner logbook audit-proofing: habits, checklists, common mistakes",
    metaDescription:
      "Keep your ACT learner logbook clean: a simple workflow for recording hours, night driving, supervisor details, and supporting evidence habits.",
    readTimeMinutes: 7,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Record immediately after each drive, not “later”.",
      "Use one owner for the process to avoid missing entries.",
      "Keep consistent details and signatures, and do a weekly totals check.",
    ],
    contentMarkdown: `# Why this matters

CBT&A lessons and assessments are subject to audit, and learners may be contacted as part of the audit process.  
Source: https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf

Even if you are not audited, clean habits reduce stress at the end.

# A simple workflow (works)

## After every drive (2 minutes)
- Record start/finish time
- Record total minutes/hours
- Note night hours (if relevant)
- Supervisor signs

## Weekly (2 minutes)
- Total your week
- Check night hour total
- Identify gaps (parking, roundabouts, higher-speed roads)

## Monthly (10 minutes)
- Review the “variety checklist”
- Book a lesson to cover weak areas

# Common mistakes that cause pain
- not recording immediately
- unclear handwriting (if paper)
- missing supervisor details
- inconsistent totals

# Related guides
- Your 100-hour plan
- CBT&A competency roadmap
`,
    sources: [
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "using-instructor-credited-hours",
    title: "Credited driving hours: how to use instructor lessons strategically",
    category: "Logbook & hours",
    heroSummary:
      "Use instructor credit to accelerate progress and reduce family stress, without wasting lessons on easy repetition.",
    metaTitle: "ACT credited driving hours: 3-for-1 instructor credit explained + strategy",
    metaDescription:
      "Understand ACT credited hours (3 hours credit per hour with an accredited instructor up to 10 hours) and how to use lessons strategically for fast progress.",
    readTimeMinutes: 7,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Instructor time can be credited at 3-for-1 up to a capped amount.",
      "Use lessons for ‘hard stuff’: roundabouts, higher speeds, busy areas, parking.",
      "Use home practice for repetition, calm routines, and variety.",
    ],
    contentMarkdown: `# What credited hours are (ACT)

You receive **3 hours credit** for each hour of driving supervised by an ACT Accredited Driving Instructor, up to a maximum of **10 hours** of instructor time.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

# How to use this strategically

## Best uses for instructor time
- roundabouts (especially multi-lane)
- merging and lane changes
- higher-speed roads and traffic flow
- complex intersections
- parking technique and reference points
- fixing bad habits

## Best uses for home practice
- repetition on familiar routes
- building calm scanning habits
- smooth steering/braking
- short skills sessions

# A simple lesson plan
- Lesson 1: baseline assessment + priorities
- Lesson 2–4: hardest skill blocks
- Lesson 5–7: competence consolidation
- Lesson 8+: targeted refinement

# Related guides
- Parent supervisor playbook
- CBT&A competency roadmap
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "automatic-vs-manual-a-condition",
    title: "Automatic vs manual in the ACT: what the 'A' condition means (and how to remove it)",
    category: "Getting started",
    heroSummary: "Clear guidance on automatic vs manual assessments and the ACT 'A' condition rules.",
    metaTitle: "ACT 'A' condition explained: automatic vs manual Ps + how to remove it",
    metaDescription:
      "If you assess in an automatic, your ACT provisional licence may have an 'A' condition. Learn what it means and your options to remove it.",
    readTimeMinutes: 6,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Assessing in an automatic can place an 'A' condition on your provisional licence.",
      "You may need supervision to drive a manual until the condition is removed.",
      "There are official pathways to remove the condition.",
    ],
    contentMarkdown: `# The 'A' condition in the ACT

If you do your assessment in an **automatic**, your provisional licence will have an **'A' condition**.  
Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

That condition affects whether you can drive a manual without supervision.

# Your options

According to official guidance, you can:
- retake your assessment in a manual, or
- request removal of the condition after a period on your provisional licence (see the official page for timing and rules)

Source: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence

# Decision rule (simple)
Choose automatic if:
- anxiety is high and you need to reduce complexity
- you will mostly drive automatic cars

Choose manual if:
- you expect to drive manual regularly
- you want maximum flexibility early

# Related guides
- CBT&A competency roadmap
- Common assessment fails and fixes
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "common-assessment-fails-and-fixes",
    title: "Common assessment fails (and the fixes): CBT&A and practical tests",
    category: "Test day & assessments",
    heroSummary: "The mistakes learners repeat, why they happen, and how to fix them with targeted practice.",
    metaTitle: "Common driving test fails (ACT): mistakes + practice fixes (CBT&A and practical)",
    metaDescription:
      "A practical guide to common learner assessment fails: observation, speed choice, lane position, roundabouts, parking, and how to fix each with drills.",
    readTimeMinutes: 10,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Most fails come from late observation and poor planning, not ‘car control’.",
      "Fixes are drill-based: repeat one scenario until it’s calm and consistent.",
      "Use the reflection system to remove repeat mistakes quickly.",
    ],
    contentMarkdown: `# The big three failure families

## 1) Observation errors
- missing mirrors/head checks
- not scanning intersections
- tunnel vision

Fix drills:
- “Mirror call-outs” every 10–15 seconds
- “Name the next two hazards”
- lane-change mantra: mirror, signal, head check, go

## 2) Speed and space errors
- approaching too fast
- tailgating
- braking late

Fix drills:
- “Slow early” rule at every intersection
- three-second gap practice
- smooth braking targets (no harsh stops)

## 3) Positioning errors
- wide turns
- drifting within lane
- poor lane choice before roundabouts

Fix drills:
- repeat one roundabout 6–10 times
- cone/marker positioning in empty car parks
- “lane choice before speed” habit

# Parking problems (why they persist)
Parking fails because learners practise it too rarely.

Fix:
- practise in empty car parks weekly
- use fixed reference points
- repeat until you can reset calmly after a mistake

# The calm advantage
Assessors love predictable drivers. Calm scanning + smooth control beats aggressive confidence every time.

# Related guides
- Roundabout masterclass
- Parking progressions
- Lesson reflection system
`,
    sources: [
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
    ],
  },
  {
    slug: "driving-anxiety-toolkit",
    title: "Driving anxiety toolkit: how to build confidence without forcing it",
    category: "Confidence & mindset",
    heroSummary:
      "A practical approach to learner driving anxiety: reduce overload, build skills safely, and make progress measurable.",
    metaTitle: "Driving anxiety (learners): practical toolkit for confidence, calm practice, progress",
    metaDescription:
      "Support anxious learner drivers with a structured plan: reduce overload, use safe progressions, build confidence through measurable drills, and avoid panic cycles.",
    readTimeMinutes: 9,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Anxiety drops when the plan is predictable and progress is measurable.",
      "Reduce load: one skill at a time, familiar routes first, short sessions.",
      "Use a pull-over protocol and debrief, not blame.",
    ],
    contentMarkdown: `# The truth
Anxiety is not fixed by “just do it more”. It’s fixed by **safe repetition**, predictable coaching, and gradual complexity.

# The 3 levers
## 1) Reduce cognitive load
- shorter sessions
- familiar routes
- no new skill + new road + night all at once

## 2) Build control
Early confidence comes from:
- smooth braking
- lane position
- predictable routines

## 3) Increase challenge slowly
Add one variable at a time:
- speed, traffic, complexity, conditions

# The panic interrupt
If panic rises:
1. signal and pull over safely
2. breathe for 20 seconds
3. decide: continue, swap, end

# Micro-wins matter
Track wins:
- “two calm roundabouts”
- “three lane changes without prompting”
- “smooth stop at the lights”

# Related guides
- Parent supervisor playbook
- Lesson reflection system
`,
    sources: [],
  },
  {
    slug: "competency-01-vehicle-controls",
    title: "CBT&A Competency 01: Vehicle controls",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 01: Vehicle controls.",
    metaTitle: "CBT&A competency 01 (Vehicle controls): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 01: Vehicle controls.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Identify key controls, gauges and warning lights while the vehicle is parked.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-02-cabin-drill",
    title: "CBT&A Competency 02: Cabin drill",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 02: Cabin drill.",
    metaTitle: "CBT&A competency 02 (Cabin drill): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 02: Cabin drill.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Set up the seat, mirrors, steering wheel and seatbelts correctly before moving.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-03-starting-up-procedure",
    title: "CBT&A Competency 03: Starting up procedure",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 03: Starting up procedure.",
    metaTitle: "CBT&A competency 03 (Starting up procedure): practice drills, coaching cues, checklist",
    metaDescription:
      "Practical drills, scripts, and common mistakes for ACT CBT&A competency 03: Starting up procedure.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Start the vehicle safely, checking park brake, gear selection, and warning lights.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-04-moving-off-procedure",
    title: "CBT&A Competency 04: Moving off procedure",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 04: Moving off procedure.",
    metaTitle: "CBT&A competency 04 (Moving off procedure): practice drills, coaching cues, checklist",
    metaDescription:
      "Practical drills, scripts, and common mistakes for ACT CBT&A competency 04: Moving off procedure.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Move off smoothly and safely from kerbside and from a hold line with full observation.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-05-gear-changing",
    title: "CBT&A Competency 05: Gear changing",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 05: Gear changing.",
    metaTitle: "CBT&A competency 05 (Gear changing): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 05: Gear changing.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Select gears smoothly and appropriately (manual or automatic kickdown/overdrive where relevant).

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-06-steering-control",
    title: "CBT&A Competency 06: Steering control",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 06: Steering control.",
    metaTitle: "CBT&A competency 06 (Steering control): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 06: Steering control.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Maintain steady lane position and smooth steering on straights and curves.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-07-turns-left-and-right",
    title: "CBT&A Competency 07: Turns (left and right)",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 07: Turns (left and right).",
    metaTitle: "CBT&A competency 07 (Turns (left and right)): practice drills, coaching cues, checklist",
    metaDescription:
      "Practical drills, scripts, and common mistakes for ACT CBT&A competency 07: Turns (left and right).",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Approach and complete turns legally with correct lane position, speed, and observation.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-08-speed-control",
    title: "CBT&A Competency 08: Speed control",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 08: Speed control.",
    metaTitle: "CBT&A competency 08 (Speed control): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 08: Speed control.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Drive at safe legal speeds with consistent following distance and smooth speed changes.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-09-stopping-and-braking",
    title: "CBT&A Competency 09: Stopping and braking",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 09: Stopping and braking.",
    metaTitle: "CBT&A competency 09 (Stopping and braking): practice drills, coaching cues, checklist",
    metaDescription:
      "Practical drills, scripts, and common mistakes for ACT CBT&A competency 09: Stopping and braking.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Brake smoothly, stop accurately, and choose safe stopping distances.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-10-reverse-parking",
    title: "CBT&A Competency 10: Reverse parking",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 10: Reverse parking.",
    metaTitle: "CBT&A competency 10 (Reverse parking): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 10: Reverse parking.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Reverse park with control, observation, and correct final positioning.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-11-angle-parking",
    title: "CBT&A Competency 11: Angle parking",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 11: Angle parking.",
    metaTitle: "CBT&A competency 11 (Angle parking): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 11: Angle parking.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Angle park safely with correct approach, slow speed control, and observation.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-12-parallel-parking",
    title: "CBT&A Competency 12: Parallel parking",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 12: Parallel parking.",
    metaTitle: "CBT&A competency 12 (Parallel parking): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 12: Parallel parking.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Parallel park with control, observation, and safe traffic interaction.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-13-three-point-turn",
    title: "CBT&A Competency 13: Three point turn",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 13: Three point turn.",
    metaTitle: "CBT&A competency 13 (Three point turn): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 13: Three point turn.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Turn around safely with correct observation and low-speed control.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-14-u-turn",
    title: "CBT&A Competency 14: U-turn",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 14: U-turn.",
    metaTitle: "CBT&A competency 14 (U-turn): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 14: U-turn.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Perform U-turns legally and safely where permitted, choosing safe gaps.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-15-lane-changing",
    title: "CBT&A Competency 15: Lane changing",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 15: Lane changing.",
    metaTitle: "CBT&A competency 15 (Lane changing): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 15: Lane changing.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Change lanes using mirrors, signals, head checks, safe gaps, and smooth steering.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-16-merging",
    title: "CBT&A Competency 16: Merging",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 16: Merging.",
    metaTitle: "CBT&A competency 16 (Merging): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 16: Merging.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Merge into traffic smoothly at appropriate speed, choosing safe gaps without forcing.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-17-overtaking",
    title: "CBT&A Competency 17: Overtaking",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 17: Overtaking.",
    metaTitle: "CBT&A competency 17 (Overtaking): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 17: Overtaking.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Overtake safely when legal, with clear observation and safe re-entry distance.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-18-roundabouts",
    title: "CBT&A Competency 18: Roundabouts",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 18: Roundabouts.",
    metaTitle: "CBT&A competency 18 (Roundabouts): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 18: Roundabouts.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Use correct lane choice, approach speed, gap selection, and signalling where appropriate.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-19-intersections",
    title: "CBT&A Competency 19: Intersections",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 19: Intersections.",
    metaTitle: "CBT&A competency 19 (Intersections): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 19: Intersections.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Approach controlled/uncontrolled intersections with scanning, planning, and safe gap judgement.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-20-hazard-management",
    title: "CBT&A Competency 20: Hazard management",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 20: Hazard management.",
    metaTitle: "CBT&A competency 20 (Hazard management): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 20: Hazard management.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Identify hazards early, adjust speed/space, and choose safe responses.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-21-defensive-driving",
    title: "CBT&A Competency 21: Defensive driving",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 21: Defensive driving.",
    metaTitle: "CBT&A competency 21 (Defensive driving): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 21: Defensive driving.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Drive predictably, maintain buffers, anticipate others, and avoid conflict.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-22-eco-smooth-driving",
    title: "CBT&A Competency 22: Eco/smooth driving",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 22: Eco/smooth driving.",
    metaTitle: "CBT&A competency 22 (Eco/smooth driving): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 22: Eco/smooth driving.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Use smooth acceleration/braking and appropriate speed to improve control and comfort.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "competency-23-independent-driving",
    title: "CBT&A Competency 23: Independent driving",
    category: "CBT&A competencies",
    heroSummary: "Practical drills, scripts and common mistakes for CBT&A competency 23: Independent driving.",
    metaTitle: "CBT&A competency 23 (Independent driving): practice drills, coaching cues, checklist",
    metaDescription: "Practical drills, scripts, and common mistakes for ACT CBT&A competency 23: Independent driving.",
    readTimeMinutes: 5,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Practise one scenario repeatedly until it’s smooth, then add one variable.",
      "Use short coaching cues and early observation.",
      "Debrief and plan the next drive while it’s fresh.",
    ],
    contentMarkdown: `# What this competency is about
Plan a route, self-correct calmly, and drive without constant prompts.

# What “good” looks like
- You can explain or demonstrate the skill **consistently**, not once by luck.
- Your observation is early and calm (mirrors, blind spots where relevant).
- Your speed choice gives you time and options.

# Practice drills (20–30 minutes)
- **Drill 1 (repeat loop)**: practise the same scenario 6–10 times until smooth.
- **Drill 2 (add complexity)**: repeat again with one added variable (traffic, speed, unfamiliar route).
- **Drill 3 (self-talk)**: learner narrates: “I see… I plan… I do…”

# Coaching cues (short scripts)
- “Slow early.”
- “Mirrors.”
- “Create space.”
- “One thing at a time.”

# Common mistakes
- rushing the setup
- late observation
- braking or steering too abruptly
- not planning the next step early enough

# Mini-checklist for the next drive
- One focus skill only
- One familiar route
- One debrief note (win + improve + plan)

## Sources
- Get your provisional driver licence: https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence
- ACT Driver Competencies (Dec 2019): https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "passenger-mode-shadow-driving",
    title: "Passenger mode (shadow driving): train hazard skills without driving",
    category: "Parent & supervisor coaching",
    heroSummary:
      "A low-stress way to train scanning, prediction and planning even on days the learner isn’t ready to drive.",
    metaTitle: "Passenger mode shadow driving: hazard scanning drills for learner drivers",
    metaDescription:
      "Use passenger-mode shadow driving to train hazard perception, scanning and planning without the stress of hands-on driving. Includes scripts and drill templates.",
    readTimeMinutes: 6,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Passenger mode builds scanning and prediction without steering and braking load.",
      "Use three questions on loop: biggest risk, what next, escape space.",
      "Upgrade difficulty gradually: hazards → hazards+plan → hazards+plan+speed.",
    ],
    contentMarkdown: `# Passenger mode: “shadow driving” that builds skill without the stress

Not every session has to be hands-on driving. Passenger mode is a legitimate training tool that builds hazard perception, route planning, and calm decision-making.

## When to use passenger mode
- The learner is tired, anxious, or overloaded
- You are introducing a new area (busy intersections, parkways)
- You want to train scanning and prediction specifically

## The rules
- The learner sits in the front passenger seat.
- They narrate hazards and decisions as if they were driving.
- The supervisor prompts with short questions, not lectures.

## The three questions (repeat on loop)
- “What’s the biggest risk right now?”
- “What will that road user do next?”
- “Where is our escape space?”

## Upgrade levels
- Level 1: call out hazards only
- Level 2: call out hazards + a plan
- Level 3: call out hazards + plan + speed choice

## 10-minute passenger-mode drill (template)
1) Start with a calm route.
2) For 10 minutes, the learner narrates every 10–15 seconds:
   - “I see…”
   - “I plan…”
3) End with a 2-minute debrief:
   - one win
   - one improvement
   - one plan

## Why this works
It separates the “thinking” from the “doing”. Learners often need scanning and prediction to be stable before driving performance becomes stable.

## Related guides
- Hazard Perception Test training
- Parent supervisor playbook
- Lesson reflection system
`,
    sources: [
      {
        title: "Get your provisional driver licence",
        url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/get-your-provisional-driver-licence",
        publisher: "Access Canberra (ACT Government)",
      },
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "instructional-scripting-i-will-you-will",
    title: "Instructional scripting: the 'I will / you will' coaching method",
    category: "Parent & supervisor coaching",
    heroSummary: "Say less, teach more: scripts that reduce stress and speed up learning.",
    metaTitle: "I will / you will coaching scripts for learner drivers (parents & supervisors)",
    metaDescription:
      "Practical coaching scripts for learner drivers: the I will / you will method, examples, and how to stop passenger-seat chaos.",
    readTimeMinutes: 7,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Use a consistent script format so the learner knows what to do.",
      "Define success in one measurable outcome.",
      "Short cues beat long lectures.",
    ],
    contentMarkdown: `# Instructional scripting: the “I will / you will” method

Random feedback creates random driving.

Instructional scripting creates repeatable routines.

## The format
- **I will** (what the supervisor does)
- **You will** (what the learner does)
- **Success looks like** (one measurable outcome)

## Examples you can copy

### Approaching a stop sign
- **I will** remind you early: “stop sign ahead”.
- **You will** slow early, stop fully, and scan left–right–left.
- **Success looks like**: a full stop with calm scanning, no rush.

### Merging
- **I will** say “match speed” early.
- **You will** build speed, choose a safe gap, and merge smoothly.
- **Success looks like**: no harsh braking and no forcing other drivers.

### Parking
- **I will** call “stop” if the attempt is going wrong.
- **You will** stop, breathe, and reset the routine.
- **Success looks like**: two calm attempts, even if not perfect.

## Why this works
It removes ambiguity. The learner knows exactly what to do and the supervisor knows exactly what to say.

## Related guides
- Parent supervisor playbook
- Parking progressions
- Canberra parkways and merging
`,
    sources: [
      {
        title: "ACT Driver Competencies (Dec 2019)",
        url: "https://www.cityservices.act.gov.au/__data/assets/pdf_file/0007/1694014/ACT_Driver_Competencies_2019.pdf",
        publisher: "Transport Canberra & City Services (ACT Government)",
      },
    ],
  },
  {
    slug: "skill-building-driving-games",
    title: "Skill-building driving games: hazard hunt, sign scout, gap calling",
    category: "Hazard perception",
    heroSummary: "Make repetition tolerable while building scanning, anticipation and gap judgement.",
    metaTitle: "Driving games for learner drivers: hazard hunt, sign scout, gap calling",
    metaDescription:
      "Safe, simple driving games that build real skills: hazard scanning, sign anticipation, gap judgement, mirror awareness.",
    readTimeMinutes: 6,
    lastUpdated: "2025-12-17",
    keyTakeaways: [
      "Games improve repetition and attention without increasing conflict.",
      "Keep games short and pause if workload rises.",
      "The goal is scanning + planning, not points.",
    ],
    contentMarkdown: `# Skill-building driving games (that aren’t cringe)

If it feels like a test, learners tense up.

Games make repetition tolerable and build real skills.

## Game 1: Hazard hunt
Goal: expand scanning beyond “the car in front”.

Rules:
- Every 30 seconds, the learner names one potential hazard.
- They also name the plan: slow, create space, change lane, wait.

## Game 2: Sign scout
Goal: train anticipation.

Rules:
- Before the next sign appears, the learner predicts what it will be.
- Then explain why: school zone, road type, nearby intersections.

## Game 3: Gap calling
Goal: build safe gap judgement.

Rules:
- At a roundabout or merge, the learner says “go / no-go” and why.
- The supervisor confirms, then the learner executes (or waits).

## Game 4: Mirror memory
Goal: build awareness.

Rules:
- Every minute, supervisor asks: “What’s behind us?”
- The learner answers in one sentence.

## Keep it safe
Games never override safety. If workload rises, pause the game and return to normal cues.

## Related guides
- Hazard Perception Test training
- Roundabout masterclass
- Parent supervisor playbook
`,
    sources: [
      {
        title: "Safe Plates Testing (HPT & Knowledge Trainer)",
        url: "https://safeplatestesting.act.gov.au/c/spt",
        publisher: "ACT Government (Safe Plates Testing)",
      },
    ],
  },
]

export function getGuideBySlug(slug: string) {
  return guides.find((g) => g.slug === slug)
}
