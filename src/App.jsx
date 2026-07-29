import React, { useState, useMemo } from "react";
import {
  Search, X, Plus, Minus, Trash2, ArrowUp, ArrowDown, Save,
  Dumbbell, ChevronDown, Check, Flame, Layers, Clock, ClipboardList, Lock
} from "lucide-react";

/* ---------------------------------------------------------------
   TOKENS
   bg light:     #EFF7ED
   panel steel:  #23262B  (gradient to #2C3036)
   zinc sheen:   #4F6B54
   hairline:     #BFDDBA
   text primary: #16281B
   text muted:   #4C6350
   spark accent: #2F9E52  (torch-cut orange)
   ----------------------------------------------------------------*/

const CATEGORIES = [
  "Strength", "Hypertrophy", "Calisthenics", "HIIT",
  "Cardio", "Mobility", "Functional", "Rehab", "Balance & Neuro",
];

const EQUIPMENT = ["Barbell", "Dumbbell", "Bodyweight", "Machine", "Kettlebell", "Band", "Bike/Rower"];

const EXERCISES = [
  /* ============== LEGS: Quads / Hamstrings / Glutes / Calves / Adductors ============== */
  {
    id: "back-squat", name: "Barbell Back Squat", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Quads", "Glutes", "Core"],
    sets: 4, reps: "5-8", rest: "2-3 min",
    instructions: [
      "Set the bar in a rack at roughly sternum height and step under it, resting it on your traps.",
      "Unrack, step back, feet shoulder-width, toes slightly out.",
      "Brace your core, break at the hips and knees together, sit down between your heels.",
      "Descend until hip crease passes below the top of the knee, then drive up through mid-foot.",
    ],
    cues: ["Chest tall, elbows down", "Knees track over toes", "Full breath and brace before each rep"],
    mistakes: ["Knees caving inward", "Heels lifting off the floor", "Rounding the lower back at the bottom"],
    alternatives: ["Goblet Squat (home)", "Leg Press (machine)", "Front Squat"],
  },
  {
    id: "front-squat", name: "Front Squat", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Quads", "Core"],
    sets: 4, reps: "5-8", rest: "2-3 min",
    instructions: [
      "Rack the bar across the front of your shoulders, elbows high, fingertips light on the bar.",
      "Stand tall, feet shoulder-width, brace the core hard.",
      "Squat down keeping the torso upright and elbows lifted throughout.",
      "Drive up through the mid-foot back to standing.",
    ],
    cues: ["Elbows stay high — that's what keeps the bar racked", "Torso stays more upright than a back squat", "Brace like you're about to be punched in the stomach"],
    mistakes: ["Elbows dropping, causing the bar to roll forward", "Leaning too far forward", "Heels lifting at the bottom"],
    alternatives: ["Back Squat", "Goblet Squat", "Leg Press"],
  },
  {
    id: "sumo-deadlift", name: "Sumo Deadlift", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Adductors", "Glutes", "Hamstrings"],
    sets: 4, reps: "3-6", rest: "2-3 min",
    instructions: [
      "Set up with a wide stance, toes turned out, shins close to the bar.",
      "Grip inside your knees, chest up, flat back.",
      "Drive through the floor, pushing the knees out as the bar rises.",
      "Finish tall with hips fully extended.",
    ],
    cues: ["Push the knees out in line with the toes", "Chest stays up throughout the pull", "Drive the floor away rather than yanking the bar"],
    mistakes: ["Knees caving in as the bar leaves the floor", "Rounding the upper back", "Hips shooting up faster than the chest"],
    alternatives: ["Conventional Deadlift", "Trap Bar Deadlift", "Cable Hip Adduction"],
  },
  {
    id: "leg-press", name: "Leg Press", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "10-15", rest: "90 sec",
    instructions: [
      "Feet shoulder-width on the platform, mid-foot centred.",
      "Release the safety, lower under control until knees reach roughly 90°.",
      "Drive through the full foot back to the start without locking the knees out hard.",
    ],
    cues: ["Knees track in line with toes", "Don't let the lower back round off the pad", "Controlled tempo down"],
    mistakes: ["Letting knees cave in", "Bouncing at the bottom", "Locking knees out aggressively"],
    alternatives: ["Barbell Squat", "Goblet Squat", "Bulgarian Split Squat"],
  },
  {
    id: "walking-lunge", name: "Walking Lunge", category: "Functional", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "12 per leg", rest: "75 sec",
    instructions: [
      "Hold a dumbbell in each hand, standing tall.",
      "Step forward into a lunge, back knee lowering towards the floor.",
      "Drive through the front heel to stand and step the back foot through into the next lunge.",
    ],
    cues: ["Front knee tracks over the foot, not caving in", "Keep the torso upright", "Take a full stride length, not a short shuffle step"],
    mistakes: ["Taking too short a step, overloading the knee", "Letting the front knee cave inward", "Leaning far forward over the front leg"],
    alternatives: ["Reverse Lunge", "Bulgarian Split Squat", "Static Lunge"],
  },
  {
    id: "bulgarian-split-squat", name: "Bulgarian Split Squat", category: "Strength", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "8-10 per leg", rest: "90 sec",
    instructions: [
      "Stand a couple of feet in front of a bench, rest the top of one foot on it behind you.",
      "Lower straight down until the front thigh is roughly parallel to the floor.",
      "Drive up through the front heel back to the start.",
    ],
    cues: ["Most of the weight stays on the front leg", "Keep the torso fairly upright", "Front knee tracks in line with the toes"],
    mistakes: ["Placing the front foot too close to the bench", "Letting the front knee drift past the toes excessively", "Pushing off the back foot instead of the front"],
    alternatives: ["Walking Lunge", "Step-Up", "Goblet Squat"],
  },
  {
    id: "step-up", name: "Dumbbell Step-Up", category: "Functional", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "10 per leg", rest: "75 sec",
    instructions: [
      "Stand in front of a sturdy bench or box holding dumbbells at your sides.",
      "Place one whole foot on the box, drive through that heel to stand up on top.",
      "Step back down under control and repeat, or alternate legs.",
    ],
    cues: ["Drive through the lead heel, not by pushing off the back foot", "Stand fully tall at the top, don't stop halfway", "Control the step down rather than dropping"],
    mistakes: ["Pushing off the trailing leg to assist", "Using a box that's too high, causing the knee to cave in", "Letting the front knee collapse inward"],
    alternatives: ["Walking Lunge", "Bulgarian Split Squat", "Box Jump"],
  },
  {
    id: "leg-extension", name: "Leg Extension", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Quads"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Sit with the pad resting just above your ankles, knees aligned with the machine pivot.",
      "Extend the legs until nearly straight, squeezing the quads at the top.",
      "Lower back down under control through the full range.",
    ],
    cues: ["Squeeze at the top rather than just swinging up", "Control the lowering phase", "Avoid locking the knees out hard"],
    mistakes: ["Using momentum to jerk the weight up", "Only using a partial range of motion", "Setting the seat so the knees don't align with the pivot"],
    alternatives: ["Barbell Squat", "Leg Press", "Sissy Squat"],
  },
  {
    id: "romanian-deadlift", name: "Romanian Deadlift", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Hamstrings", "Glutes"],
    sets: 4, reps: "8-10", rest: "90 sec",
    instructions: [
      "Stand tall holding the bar at hip height, feet hip-width apart.",
      "Push your hips back, letting the bar slide down the front of your thighs, knees softly bent.",
      "Lower until you feel a strong hamstring stretch, then drive the hips forward to stand back up.",
    ],
    cues: ["Bar stays close to the legs throughout", "This is a hip hinge, not a squat — knees barely bend", "Keep the back flat, don't round as the bar descends"],
    mistakes: ["Bending the knees too much and squatting the weight", "Rounding the lower back at the bottom", "Letting the bar drift away from the shins"],
    alternatives: ["Kettlebell Deadlift", "Good Morning", "Single-Leg Deadlift"],
  },
  {
    id: "leg-curl", name: "Lying Leg Curl", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Hamstrings"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Lie face down, pad resting just above your heels, knees just off the edge of the bench.",
      "Curl the pad towards your glutes, squeezing the hamstrings.",
      "Lower back down under control to full extension.",
    ],
    cues: ["Keep the hips pressed into the bench", "Squeeze fully at the top", "Control the negative rather than letting it drop"],
    mistakes: ["Lifting the hips off the bench to generate momentum", "Only curling through a short partial range", "Rushing the eccentric"],
    alternatives: ["Romanian Deadlift", "Nordic Curl", "Stability Ball Hamstring Curl"],
  },
  {
    id: "hip-thrust", name: "Barbell Hip Thrust", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Glutes", "Hamstrings"],
    sets: 4, reps: "8-12", rest: "2 min",
    instructions: [
      "Sit on the floor with your upper back against a bench, bar rolled over your hips.",
      "Plant your feet flat, roughly shin-vertical when at the top.",
      "Drive through your heels, extending the hips until your torso is in line with your thighs.",
      "Squeeze the glutes hard at the top, then lower under control.",
    ],
    cues: ["Chin tucked, ribs down at the top — don't hyperextend", "Drive through the heels, not the toes", "Pause and squeeze at full extension"],
    mistakes: ["Overextending the lower back at lockout", "Feet placed too far away, losing glute tension", "Letting the bar roll during the set without padding"],
    alternatives: ["Glute Bridge", "Romanian Deadlift", "Single-Leg Hip Thrust"],
  },
  {
    id: "glute-bridge", name: "Glute Bridge", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Glutes", "Hamstrings", "Lower Back"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Lie on your back, knees bent, feet flat close to your hips.",
      "Drive through your heels, squeezing the glutes to lift your hips.",
      "Pause at the top, then lower with control.",
    ],
    cues: ["Squeeze glutes hard at the top, not the lower back", "Drive through heels, not toes", "Ribs stay down, avoid over-arching"],
    mistakes: ["Overextending the lower back instead of using glutes", "Feet too far from the hips", "Rushing the tempo"],
    alternatives: ["Single-Leg Glute Bridge", "Hip Thrust (loaded)", "Bird Dog"],
  },
  {
    id: "calf-raise", name: "Standing Calf Raise", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Calves"],
    sets: 4, reps: "15-20", rest: "45 sec",
    instructions: [
      "Position the balls of your feet on the platform, shoulders under the pads.",
      "Lower your heels below the platform for a full stretch.",
      "Rise up onto your toes as high as possible, squeezing the calves.",
    ],
    cues: ["Pause briefly at the top squeeze", "Get a full stretch at the bottom every rep", "Move slowly — calves respond well to control, not bouncing"],
    mistakes: ["Bouncing out of the bottom stretch", "Using a very short, partial range", "Rushing through reps with knees bent"],
    alternatives: ["Seated Calf Raise", "Single-Leg Calf Raise", "Leg Press Calf Raise"],
  },
  {
    id: "cable-hip-adduction", name: "Cable Hip Adduction", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Adductors"],
    sets: 3, reps: "12-15 per side", rest: "45 sec",
    instructions: [
      "Attach an ankle cuff to a low cable, standing side-on to the stack.",
      "With a soft standing knee, sweep the working leg across your body against the resistance.",
      "Return under control to the starting position.",
    ],
    cues: ["Keep the torso still, isolate the leg movement", "Control both directions of the swing", "Stand tall throughout"],
    mistakes: ["Using body momentum to swing the leg", "Rushing the return", "Standing on an unstable base"],
    alternatives: ["Sumo Deadlift", "Copenhagen Plank", "Side-Lying Adductor Raise"],
  },
  {
    id: "cable-hip-abduction", name: "Cable Hip Abduction", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Glutes", "Abductors"],
    sets: 3, reps: "12-15 per side", rest: "45 sec",
    instructions: [
      "Attach an ankle cuff to a low cable, standing side-on to the stack, cable on the inside leg.",
      "Keeping the leg straight, sweep it outward away from your body.",
      "Return under control without letting the cable yank the leg back.",
    ],
    cues: ["Keep the hips level, don't lean to help the lift", "Move through a controlled, moderate range", "Squeeze the outer glute at the top"],
    mistakes: ["Leaning the torso to generate extra swing", "Rushing the tempo", "Turning the hips instead of isolating the leg"],
    alternatives: ["Banded Lateral Walk", "Clamshell", "Side-Lying Leg Raise"],
  },
  {
    id: "pistol-squat", name: "Pistol Squat", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Quads", "Glutes", "Core"],
    sets: 3, reps: "5-8 per side", rest: "90 sec",
    instructions: [
      "Stand on one leg, other leg extended forward off the floor.",
      "Lower slowly, keeping the extended leg off the ground and chest up.",
      "Descend as low as control allows, then drive back up through the standing heel.",
    ],
    cues: ["Keep the heel down as long as possible", "Arms forward for counterbalance", "Move slowly — this is a control exercise, not a speed one"],
    mistakes: ["Heel lifting early", "Falling backward at the bottom", "Rushing the descent"],
    alternatives: ["Box Pistol Squat (assisted)", "Bulgarian Split Squat", "Assisted Pistol with TRX/band"],
  },
  {
    id: "jump-squat", name: "Jump Squat", category: "HIIT", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Quads", "Glutes", "Calves"],
    sets: 4, reps: "12-15", rest: "60 sec",
    instructions: [
      "Feet shoulder-width, squat down to roughly parallel.",
      "Explode upward into a jump, extending fully through hips and ankles.",
      "Land softly back into the squat position and repeat immediately.",
    ],
    cues: ["Soft landing, absorb through the whole foot", "Full hip extension in the air", "Reset your brace between reps if needed"],
    mistakes: ["Landing on stiff, locked knees", "Only quarter squatting before jumping", "Losing knee alignment on landing"],
    alternatives: ["Bodyweight Squat (no jump)", "Box Jump", "Broad Jump"],
  },
  {
    id: "good-morning", name: "Barbell Good Morning", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Hamstrings", "Lower Back"],
    sets: 3, reps: "8-10", rest: "90 sec",
    instructions: [
      "Bar racked across the upper back as in a squat, feet shoulder-width.",
      "Keeping a soft knee bend and flat back, hinge forward at the hips.",
      "Lower until your torso is roughly parallel to the floor, then drive the hips forward to stand tall.",
    ],
    cues: ["This is a hinge, not a squat — knees barely bend", "Keep the back flat throughout, chest proud", "Start light — this exercise punishes poor form quickly"],
    mistakes: ["Rounding the back as you hinge forward", "Bending the knees too much and squatting instead", "Using too much load too soon"],
    alternatives: ["Romanian Deadlift", "Back Extension", "Kettlebell Deadlift"],
  },

  /* ============== CHEST: Upper / Mid / Lower ============== */
  {
    id: "bench-press", name: "Barbell Bench Press", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Mid Chest", "Triceps", "Front Delts"],
    sets: 4, reps: "5-8", rest: "2-3 min",
    instructions: [
      "Lie back, eyes under the bar, feet planted flat.",
      "Grip slightly wider than shoulder width, unrack, arms extended over shoulders.",
      "Lower with control to mid-chest, elbows at roughly 45°.",
      "Press back up in a slight arc towards the starting position.",
    ],
    cues: ["Shoulder blades pulled together and down", "Feet drive into the floor", "Bar travels in a straight line, not a bounce"],
    mistakes: ["Flaring elbows to 90°", "Bouncing the bar off the chest", "Feet shifting mid-set"],
    alternatives: ["Dumbbell Bench Press", "Push-Up", "Machine Chest Press"],
  },
  {
    id: "incline-bench", name: "Incline Barbell Bench Press", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Upper Chest", "Front Delts", "Triceps"],
    sets: 4, reps: "6-10", rest: "2 min",
    instructions: [
      "Set the bench to a 30-45° incline, feet flat on the floor.",
      "Grip just outside shoulder width, unrack, arms extended over the upper chest.",
      "Lower with control to the top of the chest, elbows at roughly 45°.",
      "Press back up in a straight line to lockout.",
    ],
    cues: ["Shoulder blades pulled together and down", "Bar lands on the upper chest, not the neck", "Keep the incline moderate — too steep turns it into a shoulder press"],
    mistakes: ["Setting the incline too high", "Flaring the elbows to 90°", "Bouncing the bar off the chest"],
    alternatives: ["Incline Dumbbell Press", "Low-to-High Cable Fly", "Feet-Elevated Push-Up"],
  },
  {
    id: "incline-db-press", name: "Incline Dumbbell Press", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Upper Chest", "Front Delts"],
    sets: 3, reps: "8-12", rest: "90 sec",
    instructions: [
      "Set the bench to a 30° incline, dumbbells resting on your thighs.",
      "Kick the dumbbells up to shoulder height as you lie back.",
      "Press up and slightly inward until the dumbbells nearly touch overhead.",
      "Lower with control until you feel a stretch across the chest.",
    ],
    cues: ["Control the negative — don't just drop the weights", "Keep wrists stacked over elbows", "Press in a slight arc, not straight up"],
    mistakes: ["Letting the elbows flare too wide", "Cutting the range of motion short", "Arching the lower back off the bench"],
    alternatives: ["Incline Barbell Press", "Incline Machine Press", "Incline Push-Up"],
  },
  {
    id: "decline-press", name: "Decline Barbell Press", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Lower Chest", "Triceps"],
    sets: 3, reps: "8-10", rest: "90 sec",
    instructions: [
      "Secure your feet at the end of a decline bench, head lower than hips.",
      "Grip just outside shoulder width, unrack the bar over your lower chest.",
      "Lower with control to the lower chest, then press back to lockout.",
    ],
    cues: ["Keep the wrists straight, not bent back", "Control the bar, this angle can build speed fast", "Full lockout without shrugging"],
    mistakes: ["Bouncing off the chest at the bottom", "Letting hips slide during the set", "Flaring elbows excessively"],
    alternatives: ["Flat Bench Press", "Dips", "Decline Push-Up"],
  },
  {
    id: "dumbbell-fly", name: "Dumbbell Fly", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Mid Chest"],
    sets: 3, reps: "10-15", rest: "60 sec",
    instructions: [
      "Lie flat on a bench, dumbbells pressed up over the chest, palms facing in.",
      "With a slight, fixed elbow bend, lower the weights out to the sides in an arc.",
      "Feel a stretch across the chest, then squeeze them back together over the chest.",
    ],
    cues: ["Keep the elbow bend constant throughout", "Think 'hugging a barrel'", "Stop the descent once you feel a comfortable stretch"],
    mistakes: ["Turning it into a press by bending the elbows more at the bottom", "Going too heavy and losing control at the stretch point", "Lowering too far and straining the shoulder"],
    alternatives: ["Cable Chest Fly", "Pec Deck Machine Fly", "Incline Dumbbell Fly"],
  },
  {
    id: "cable-fly", name: "Cable Chest Fly", category: "Hypertrophy", equipment: "Machine",
    difficulty: 2, muscles: ["Mid Chest"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Stand centred between two cable stacks, slight forward lean, soft elbow bend.",
      "Sweep the handles together in front of your chest in a hugging motion.",
      "Squeeze the chest at the midpoint, then return under control.",
    ],
    cues: ["Slight elbow bend held constant", "Lead with the wrists, not the shoulders", "Control the stretch back"],
    mistakes: ["Turning it into a press", "Bending elbows more on the way back", "Using too much weight and losing form"],
    alternatives: ["Dumbbell Fly", "Resistance Band Fly", "Pec Deck Machine"],
  },
  {
    id: "pec-deck", name: "Pec Deck Machine Fly", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Mid Chest"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Sit tall, back against the pad, forearms or hands on the levers.",
      "Bring the levers together in front of your chest in a controlled arc.",
      "Squeeze at the midpoint, then return slowly to the stretch position.",
    ],
    cues: ["Keep shoulder blades pinned to the pad", "Squeeze and hold briefly at the front", "Control the return, don't let it snap back"],
    mistakes: ["Using momentum to slam the levers together", "Shoulders rounding forward off the pad", "Setting the seat height wrong so it works the shoulders instead"],
    alternatives: ["Dumbbell Fly", "Cable Chest Fly", "Push-Up"],
  },
  {
    id: "pullover", name: "Dumbbell Pullover", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Lats", "Mid Chest"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Lie across a bench with only your upper back supported, holding one dumbbell over your chest.",
      "With a slight elbow bend, lower the weight back and overhead until you feel a deep stretch.",
      "Pull it back up over the chest, driving through the lats.",
    ],
    cues: ["Keep the elbow bend fixed and gentle", "Let the ribcage expand into the stretch", "Move slowly, this is a stretch-and-squeeze exercise, not a fast lift"],
    mistakes: ["Bending the elbows more to turn it into a triceps move", "Going too heavy and overstretching the shoulder", "Rushing the tempo"],
    alternatives: ["Straight-Arm Pulldown", "Lat Pulldown", "Cable Pullover"],
  },
  {
    id: "push-up", name: "Push-Up", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Mid Chest", "Triceps", "Upper Abs"],
    sets: 3, reps: "10-20", rest: "60 sec",
    instructions: [
      "Hands slightly wider than shoulders, body in a straight line from head to heels.",
      "Lower your chest to just above the floor, elbows at roughly 45°.",
      "Press back up while keeping the core and glutes braced.",
    ],
    cues: ["Straight line, no sagging hips", "Elbows at 45°, not flared to 90°", "Full lockout at the top"],
    mistakes: ["Hips sagging or piking up", "Partial range of motion", "Head jutting forward"],
    alternatives: ["Incline Push-Up (easier)", "Knee Push-Up (easier)", "Decline Push-Up (harder)"],
  },
  {
    id: "dips", name: "Parallel Bar Dips", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Triceps", "Lower Chest"],
    sets: 3, reps: "8-15", rest: "75 sec",
    instructions: [
      "Support yourself on parallel bars, arms locked, slight forward lean.",
      "Lower until shoulders are roughly level with elbows.",
      "Press back up to full lockout without shrugging.",
    ],
    cues: ["Slight forward lean for more chest emphasis", "Controlled depth, stop before shoulder strain", "Lockout without flaring shoulders up"],
    mistakes: ["Going too deep too soon", "Flaring elbows wide", "Using momentum to bounce out of the bottom"],
    alternatives: ["Bench Dips", "Machine-Assisted Dips", "Close-Grip Push-Up"],
  },

  /* ============== SHOULDERS: Front / Side / Rear delts ============== */
  {
    id: "ohp", name: "Standing Overhead Press", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Front Delts", "Triceps", "Core"],
    sets: 3, reps: "6-8", rest: "2 min",
    instructions: [
      "Bar racked at the front of the shoulders, grip just outside shoulder width.",
      "Brace the core and glutes as if bracing for a punch.",
      "Press straight up, moving your head back slightly to let the bar pass.",
      "Lock out overhead with the bar directly above the crown of the head.",
    ],
    cues: ["Squeeze glutes to protect the lower back", "Bar path straight up, not forward", "Full lockout overhead"],
    mistakes: ["Excessive lower back arch", "Pressing the bar out in front", "Using leg drive (that's a push press)"],
    alternatives: ["Seated Dumbbell Press", "Landmine Press", "Pike Push-Up"],
  },
  {
    id: "arnold-press", name: "Arnold Press", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 2, muscles: ["Front Delts", "Triceps"],
    sets: 3, reps: "8-12", rest: "90 sec",
    instructions: [
      "Sit tall, dumbbells in front of your shoulders, palms facing you.",
      "Press up while rotating the palms to face forward at the top.",
      "Reverse the rotation on the way back down to the starting position.",
    ],
    cues: ["Rotation should be smooth, not rushed", "Keep the core braced, avoid arching the lower back", "Full lockout overhead"],
    mistakes: ["Rotating too fast and losing shoulder control", "Arching the back excessively to press", "Flaring elbows too wide at the bottom"],
    alternatives: ["Seated Dumbbell Press", "Standing Overhead Press", "Machine Shoulder Press"],
  },
  {
    id: "front-raise", name: "Dumbbell Front Raise", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Front Delts"],
    sets: 3, reps: "10-12", rest: "45 sec",
    instructions: [
      "Stand tall, dumbbells in front of your thighs, palms facing you.",
      "Raise one or both arms forward to shoulder height, keeping a slight elbow bend.",
      "Lower back down under control without swinging.",
    ],
    cues: ["Keep the torso still — no swinging", "Stop at shoulder height", "Control the descent as much as the lift"],
    mistakes: ["Using the hips to heave the weight up", "Raising past shoulder height and losing tension", "Locking the elbows out straight"],
    alternatives: ["Plate Front Raise", "Cable Front Raise", "Band Front Raise"],
  },
  {
    id: "lateral-raise", name: "Dumbbell Lateral Raise", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Side Delts"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Stand tall, dumbbells at your sides, a soft bend in the elbows.",
      "Raise both arms out to the sides until roughly shoulder height.",
      "Lead with the elbows, then lower back down under control.",
    ],
    cues: ["Lead with the elbows, not the hands", "Stop at shoulder height, don't shrug higher", "Slight forward tilt of the pinky, don't over-rotate"],
    mistakes: ["Using momentum to swing the weight up", "Shrugging the traps to assist", "Raising above shoulder height"],
    alternatives: ["Cable Lateral Raise", "Band Lateral Raise", "Machine Lateral Raise"],
  },
  {
    id: "cable-lateral-raise", name: "Cable Lateral Raise", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Side Delts"],
    sets: 3, reps: "12-15 per side", rest: "45 sec",
    instructions: [
      "Stand side-on to a low cable pulley, handle in the far hand across your body.",
      "Raise the arm out to the side to shoulder height, leading with the elbow.",
      "Lower back down under control, keeping tension on the cable throughout.",
    ],
    cues: ["Constant tension makes this harder at the bottom than dumbbells — control it", "Lead with the elbow", "Keep a slight forward lean away from the stack"],
    mistakes: ["Letting the cable yank the arm down between reps", "Using the torso to help lift", "Raising too high and involving the traps"],
    alternatives: ["Dumbbell Lateral Raise", "Band Lateral Raise", "Machine Lateral Raise"],
  },
  {
    id: "upright-row", name: "Barbell Upright Row", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 2, muscles: ["Side Delts", "Traps"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Stand tall, bar at arm's length, hands just inside shoulder width.",
      "Pull the bar up along the body towards chin height, elbows leading and flared out.",
      "Lower with control back to the starting position.",
    ],
    cues: ["Keep the bar close to the body", "Lead with the elbows, not the hands", "Stop if you feel any shoulder pinching — reduce the height"],
    mistakes: ["Pulling the bar too high above chin level", "Using a very narrow grip which increases shoulder strain", "Swinging the torso to assist the pull"],
    alternatives: ["Cable Upright Row", "Dumbbell Upright Row", "Lateral Raise"],
  },
  {
    id: "rear-delt-fly", name: "Rear Delt Fly", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Rear Delts", "Upper Back"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Hinge forward at the hips to roughly 45°, dumbbells hanging below the shoulders.",
      "With a slight elbow bend, raise the arms out to the sides and slightly back.",
      "Squeeze the shoulder blades together at the top, then lower with control.",
    ],
    cues: ["Keep the torso locked in the hinge, don't stand up as you lift", "Lead with the elbows", "Small controlled range beats a big swinging one"],
    mistakes: ["Standing up to help move the weight", "Turning it into a row by bending the elbows more", "Using too much weight and losing the hinge position"],
    alternatives: ["Cable Rear Delt Fly", "Reverse Pec Deck", "Face Pull"],
  },
  {
    id: "reverse-pec-deck", name: "Reverse Pec Deck", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Rear Delts"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Sit facing the pad, chest against it, handles gripped in front of you.",
      "Sweep the arms out and back in an arc, squeezing the rear shoulders.",
      "Return slowly to the front under control.",
    ],
    cues: ["Keep a slight elbow bend throughout", "Squeeze the shoulder blades together at the back", "Control the return rather than letting it snap forward"],
    mistakes: ["Using momentum to swing the arms back", "Shrugging the traps up to assist", "Only using a short partial range"],
    alternatives: ["Rear Delt Fly", "Face Pull", "Cable Rear Delt Fly"],
  },
  {
    id: "face-pull", name: "Cable Face Pull", category: "Rehab", equipment: "Machine",
    difficulty: 1, muscles: ["Rear Delts", "Upper Back"],
    sets: 3, reps: "15-20", rest: "45 sec",
    instructions: [
      "Set a rope attachment at roughly face height on a cable stack.",
      "Grip with palms facing in, step back to create tension.",
      "Pull the rope towards your face, splitting the ends apart and driving elbows high and wide.",
    ],
    cues: ["Elbows finish higher than your hands", "Squeeze the shoulder blades at the end range", "Control the return, don't let the weight yank you forward"],
    mistakes: ["Pulling low towards the chest instead of the face", "Using body lean instead of the upper back", "Going too heavy and shortening the range"],
    alternatives: ["Band Face Pull", "Rear Delt Fly", "Wall Slides"],
  },
  {
    id: "band-external-rotation", name: "Band External Rotation", category: "Rehab", equipment: "Band",
    difficulty: 1, muscles: ["Rotator Cuff"],
    sets: 3, reps: "12-15 per side", rest: "45 sec",
    instructions: [
      "Anchor a band at elbow height, elbow tucked at your side, bent to 90°.",
      "Rotate the forearm outward against the band's resistance, keeping the elbow pinned.",
      "Return slowly under control.",
    ],
    cues: ["Elbow stays glued to your side throughout", "Slow, controlled tempo — this is about the small muscles, not weight", "Squeeze at end range without straining"],
    mistakes: ["Letting the elbow drift away from the body", "Using shoulder or torso momentum", "Going too heavy for this accessory movement"],
    alternatives: ["Cable External Rotation", "Dumbbell External Rotation (lying)", "Wall Slides"],
  },

  /* ============== BACK: Lats / Mid back / Traps / Lower back ============== */
  {
    id: "deadlift", name: "Conventional Deadlift", category: "Strength", equipment: "Barbell",
    difficulty: 3, muscles: ["Hamstrings", "Glutes", "Lower Back"],
    sets: 4, reps: "3-6", rest: "2-3 min",
    instructions: [
      "Bar over mid-foot, shins close to touching it.",
      "Hinge to grip the bar just outside your knees, flat back, chest up.",
      "Take slack out of the bar, brace hard, drive the floor away with your legs.",
      "Finish by extending the hips — don't lean back at the top.",
    ],
    cues: ["Bar stays close to the shins", "Push the floor away, don't pull with the back", "Lock out with glutes, not lumbar"],
    mistakes: ["Rounding the back off the floor", "Bar drifting away from the body", "Hyperextending at the top"],
    alternatives: ["Kettlebell Deadlift", "Trap Bar Deadlift", "Romanian Deadlift"],
  },
  {
    id: "rack-pull", name: "Rack Pull", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Traps", "Lower Back"],
    sets: 3, reps: "5-8", rest: "2 min",
    instructions: [
      "Set the bar on pins just below knee height inside a rack.",
      "Grip the bar, flat back, chest up, as with a deadlift.",
      "Drive the floor away and extend the hips to lockout, then lower back to the pins with control.",
    ],
    cues: ["Treat it like the top portion of a deadlift — same bracing", "Squeeze the shoulder blades and traps at the top", "Lower under control, don't just drop it"],
    mistakes: ["Turning it into a shrug-only movement", "Hyperextending the lower back at the top", "Letting the bar drift forward off the shins"],
    alternatives: ["Conventional Deadlift", "Barbell Shrug", "Trap Bar Deadlift"],
  },
  {
    id: "row", name: "Barbell Bent-Over Row", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Mid Back", "Biceps", "Rear Delts"],
    sets: 4, reps: "6-10", rest: "90 sec",
    instructions: [
      "Hinge to roughly 45°, flat back, soft knees, bar hanging at arm's length.",
      "Pull the bar toward your lower ribs, driving elbows back.",
      "Squeeze the shoulder blades together at the top.",
      "Lower under control, no swinging.",
    ],
    cues: ["Flat back throughout", "Pull with the elbows, not the hands", "Pause briefly at the top"],
    mistakes: ["Standing too upright", "Using momentum to heave the bar", "Rounding the spine"],
    alternatives: ["Chest-Supported Row", "Single-Arm Dumbbell Row", "Cable Row"],
  },
  {
    id: "t-bar-row", name: "T-Bar Row", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Mid Back", "Biceps"],
    sets: 4, reps: "8-10", rest: "90 sec",
    instructions: [
      "Straddle the bar, hinge forward to roughly 45° with a flat back.",
      "Grip the handles, pull the weight up towards your lower chest.",
      "Squeeze the shoulder blades together, then lower under control.",
    ],
    cues: ["Keep the hinge position locked in throughout the set", "Pull with the elbows, not just the hands", "Pause briefly at the top of each rep"],
    mistakes: ["Standing up progressively as the set gets harder", "Rounding the lower back under load", "Using momentum to jerk the weight up"],
    alternatives: ["Barbell Bent-Over Row", "Chest-Supported Row", "Seated Cable Row"],
  },
  {
    id: "seated-cable-row", name: "Seated Cable Row", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Mid Back", "Biceps"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Sit with feet braced on the platform, knees slightly bent, back straight.",
      "Grip the handle, pull it towards your lower ribs, driving elbows back.",
      "Squeeze the shoulder blades together, then extend back out under control.",
    ],
    cues: ["Keep the torso upright, avoid rocking to generate momentum", "Lead with the elbows", "Full stretch forward without rounding the back"],
    mistakes: ["Rocking the torso back and forth to move more weight", "Rounding the lower back at full stretch", "Shrugging the traps instead of pulling with the back"],
    alternatives: ["Barbell Row", "Single-Arm Dumbbell Row", "Lat Pulldown"],
  },
  {
    id: "single-arm-row", name: "Single-Arm Dumbbell Row", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Lats", "Biceps"],
    sets: 3, reps: "10-12 per side", rest: "60 sec",
    instructions: [
      "Place one knee and hand on a bench, flat back, other foot planted on the floor.",
      "Let the dumbbell hang at arm's length, then pull it up towards your hip.",
      "Squeeze at the top, then lower under control to full extension.",
    ],
    cues: ["Keep the torso still, don't rotate to help the pull", "Drive the elbow up and back, close to the body", "Full stretch at the bottom every rep"],
    mistakes: ["Twisting the torso to use momentum", "Only using a short, partial range", "Rounding the supporting arm's shoulder forward"],
    alternatives: ["Chest-Supported Row", "Seated Cable Row", "Barbell Row"],
  },
  {
    id: "lat-pulldown", name: "Lat Pulldown", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Lats", "Biceps"],
    sets: 3, reps: "10-15", rest: "75 sec",
    instructions: [
      "Grip the bar wider than shoulder width, sit with thighs locked under the pad.",
      "Pull the bar down towards your upper chest, driving elbows down and back.",
      "Pause briefly, then extend back up with control.",
    ],
    cues: ["Lead with the elbows", "Chest stays tall, no leaning back excessively", "Full stretch at the top"],
    mistakes: ["Yanking with body momentum", "Pulling to the stomach instead of chest", "Partial range of motion"],
    alternatives: ["Pull-Up", "Band-Assisted Pull-Up", "Single-Arm Cable Pulldown"],
  },
  {
    id: "pull-up", name: "Pull-Up", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Lats", "Biceps"],
    sets: 3, reps: "5-10", rest: "90 sec",
    instructions: [
      "Hang from the bar, hands just outside shoulder width, full arm extension.",
      "Pull your chest towards the bar, driving elbows down and back.",
      "Lower back to a full hang under control before the next rep.",
    ],
    cues: ["Full hang each rep — no partial reps", "Chest up, chin clears the bar", "Control the descent"],
    mistakes: ["Kipping/swinging for momentum", "Not reaching full extension at the bottom", "Shrugging instead of pulling"],
    alternatives: ["Band-Assisted Pull-Up", "Lat Pulldown", "Negative Pull-Up"],
  },
  {
    id: "straight-arm-pulldown", name: "Straight-Arm Pulldown", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Lats"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Stand facing a high cable with a straight bar attachment, arms extended overhead.",
      "Keeping the arms straight, pull the bar down in an arc to your thighs.",
      "Squeeze the lats at the bottom, then let the bar return under control.",
    ],
    cues: ["Keep a slight, fixed elbow bend throughout, don't turn it into a triceps pushdown", "Hinge slightly forward from the hips", "Focus on driving the movement from the lats, not the arms"],
    mistakes: ["Bending the elbows more to press instead of pull", "Using body weight to yank the bar down", "Standing too upright and losing the lat stretch"],
    alternatives: ["Lat Pulldown", "Pull-Up", "Cable Pullover"],
  },
  {
    id: "superman", name: "Superman Hold", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Lower Back", "Glutes"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Lie face down, arms extended in front of you, legs straight.",
      "Simultaneously lift your arms, chest and legs a few inches off the floor.",
      "Hold briefly, squeezing the glutes and lower back, then lower with control.",
    ],
    cues: ["Lift a comfortable few inches, not as high as possible", "Keep the neck neutral, look at the floor", "Squeeze glutes to support the lower back"],
    mistakes: ["Craning the neck upward", "Jerking up quickly instead of lifting smoothly", "Holding the breath instead of breathing through the hold"],
    alternatives: ["Bird Dog", "Glute Bridge", "Back Extension"],
  },

  /* ============== ARMS: Biceps / Triceps / Forearms ============== */
  {
    id: "bicep-curl", name: "Dumbbell Bicep Curl", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Biceps"],
    sets: 3, reps: "10-15", rest: "60 sec",
    instructions: [
      "Stand tall, dumbbells at sides, palms facing forward.",
      "Curl the weights up while keeping elbows pinned to your sides.",
      "Squeeze at the top, then lower under control through the full range.",
    ],
    cues: ["Elbows stay fixed, don't swing", "Control the lowering phase", "Full extension at the bottom"],
    mistakes: ["Swinging the torso for momentum", "Only doing half reps", "Letting elbows drift forward"],
    alternatives: ["Cable Curl", "Resistance Band Curl", "Hammer Curl"],
  },
  {
    id: "hammer-curl", name: "Hammer Curl", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Biceps", "Forearms"],
    sets: 3, reps: "10-12", rest: "60 sec",
    instructions: [
      "Stand tall, dumbbells at your sides, palms facing your body throughout.",
      "Curl the weights straight up keeping the neutral palm grip.",
      "Squeeze at the top, then lower under control.",
    ],
    cues: ["Keep the neutral grip the whole rep, don't rotate", "Elbows stay pinned to your sides", "Control the eccentric"],
    mistakes: ["Letting the wrists rotate mid-curl", "Swinging the shoulders to assist", "Rushing the lowering phase"],
    alternatives: ["Bicep Curl", "Preacher Curl", "Cross-Body Hammer Curl"],
  },
  {
    id: "preacher-curl", name: "Preacher Curl", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 2, muscles: ["Biceps"],
    sets: 3, reps: "8-12", rest: "60 sec",
    instructions: [
      "Sit with your upper arms flat against the preacher pad, grip the bar underhand.",
      "Curl the bar up towards your shoulders, squeezing the biceps at the top.",
      "Lower slowly until the arms are nearly straight without locking out hard.",
    ],
    cues: ["Keep the upper arms glued to the pad", "Don't lock the elbows out hard at the bottom", "Control the full range, especially the stretch position"],
    mistakes: ["Lifting the upper arms off the pad to cheat the weight up", "Bouncing at the bottom of the stretch", "Using too much weight and shortening the range"],
    alternatives: ["Dumbbell Bicep Curl", "Cable Curl", "Concentration Curl"],
  },
  {
    id: "triceps-pushdown", name: "Cable Triceps Pushdown", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Triceps"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Stand facing a high cable with a bar or rope attachment, elbows tucked at your sides.",
      "Extend the arms down until nearly straight, squeezing the triceps.",
      "Return under control, keeping the elbows fixed throughout.",
    ],
    cues: ["Elbows stay pinned to your sides the whole set", "Squeeze fully at the bottom", "Control the return, don't let the cable pull your arms up fast"],
    mistakes: ["Letting the elbows drift forward or flare out", "Using body weight and leaning into the movement", "Only using a short partial range"],
    alternatives: ["Skull Crusher", "Overhead Triceps Extension", "Close-Grip Push-Up"],
  },
  {
    id: "skull-crusher", name: "Lying Triceps Extension (Skull Crusher)", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 2, muscles: ["Triceps"],
    sets: 3, reps: "10-12", rest: "60 sec",
    instructions: [
      "Lie flat on a bench, bar held over your chest with a shoulder-width grip.",
      "Bend only at the elbows, lowering the bar towards your forehead.",
      "Extend the arms back up, keeping the upper arms still throughout.",
    ],
    cues: ["Upper arms stay vertical and still, only the forearms move", "Lower slowly and with control", "Keep the elbows tucked, not flared"],
    mistakes: ["Letting the upper arms drift back towards the head", "Moving too fast on the way down", "Flaring elbows out to the sides"],
    alternatives: ["Overhead Triceps Extension", "Triceps Pushdown", "Close-Grip Bench Press"],
  },
  {
    id: "overhead-triceps-extension", name: "Overhead Dumbbell Triceps Extension", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Triceps"],
    sets: 3, reps: "10-12", rest: "60 sec",
    instructions: [
      "Sit or stand tall, holding one dumbbell with both hands overhead.",
      "Lower the weight behind your head by bending only at the elbows.",
      "Extend back up to full overhead lockout, keeping the upper arms still.",
    ],
    cues: ["Keep the elbows pointing forward, not flaring out", "Upper arms stay close to your ears throughout", "Control the stretch at the bottom"],
    mistakes: ["Letting the elbows flare wide", "Arching the lower back to compensate", "Using too much weight and losing control at the stretch"],
    alternatives: ["Triceps Pushdown", "Skull Crusher", "Close-Grip Push-Up"],
  },
  {
    id: "wrist-curl", name: "Wrist Curl", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Forearms"],
    sets: 3, reps: "15-20", rest: "45 sec",
    instructions: [
      "Sit with forearms resting on your thighs, palms up, wrists just off the knees.",
      "Let the dumbbells roll down to your fingertips, then curl them back up by flexing the wrists.",
      "Squeeze at the top, then lower under control.",
    ],
    cues: ["Isolate the wrist — forearms stay resting on the thighs", "Use a full range, right down to the fingertips", "Light weight, high control — grip strength builds gradually"],
    mistakes: ["Lifting the forearms off the thighs to cheat", "Using too much weight and shortening the range", "Rushing through reps"],
    alternatives: ["Reverse Wrist Curl", "Farmer's Carry", "Plate Pinch Hold"],
  },

  /* ============== CORE: Upper abs / Lower abs / Obliques ============== */
  {
    id: "plank", name: "Plank", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Upper Abs", "Lower Abs"],
    sets: 3, reps: "30-60 sec hold", rest: "45 sec",
    instructions: [
      "Rest on your forearms and toes, elbows under your shoulders.",
      "Form a straight line from head to heels, core and glutes braced.",
      "Hold, breathing steadily, without letting the hips sag or pike.",
    ],
    cues: ["Squeeze the glutes to support the lower back", "Breathe steadily, don't hold your breath", "Keep the neck neutral, eyes toward the floor"],
    mistakes: ["Letting the hips sag towards the floor", "Piking the hips up too high", "Holding the breath through the set"],
    alternatives: ["Side Plank", "Dead Bug", "Knee Plank (easier)"],
  },
  {
    id: "side-plank", name: "Side Plank", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Obliques"],
    sets: 3, reps: "30-45 sec per side", rest: "45 sec",
    instructions: [
      "Lie on your side, propped on one forearm, elbow under the shoulder.",
      "Lift your hips so your body forms a straight line from head to feet.",
      "Hold, keeping the hips lifted and the top shoulder stacked over the bottom.",
    ],
    cues: ["Stack the shoulders and hips vertically", "Keep the hips lifted, don't let them dip", "Breathe steadily through the hold"],
    mistakes: ["Letting the hips drop towards the floor", "Rotating the torso forward or back", "Holding the breath"],
    alternatives: ["Plank", "Russian Twist", "Copenhagen Plank"],
  },
  {
    id: "hanging-leg-raise", name: "Hanging Leg Raise", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Lower Abs", "Hip Flexors"],
    sets: 3, reps: "8-12", rest: "75 sec",
    instructions: [
      "Hang from a pull-up bar, arms fully extended, legs together.",
      "Raise your legs up until roughly parallel to the floor (or higher), keeping them straight or slightly bent.",
      "Lower back down under control without swinging.",
    ],
    cues: ["Curl the pelvis under at the top rather than just swinging the legs", "Control the descent — this is where most people cheat", "Minimise body swing throughout"],
    mistakes: ["Using momentum and swinging the whole body", "Only lifting from the hips without engaging the lower abs", "Letting the legs drop fast at the bottom"],
    alternatives: ["Lying Leg Raise", "Knee Raise (easier)", "Cable Crunch"],
  },
  {
    id: "cable-crunch", name: "Cable Crunch", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Upper Abs"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Kneel below a high cable with a rope attachment, hands by your temples.",
      "Curl your torso down, bringing your ribs towards your hips.",
      "Squeeze the abs at the bottom, then return to the start under control.",
    ],
    cues: ["Move from the spine, not the hips — this isn't a hip hinge", "Exhale as you curl down", "Keep the hips still throughout"],
    mistakes: ["Hinging at the hips instead of curling the spine", "Pulling with the arms instead of the abs", "Using too much weight and shortening the range"],
    alternatives: ["Hanging Leg Raise", "Ab Wheel Rollout", "Sit-Up"],
  },
  {
    id: "russian-twist", name: "Russian Twist", category: "Functional", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Obliques"],
    sets: 3, reps: "16-20 (both sides)", rest: "45 sec",
    instructions: [
      "Sit with knees bent, torso leaning back slightly, feet lifted or planted.",
      "Rotate your torso to tap the floor on one side, then the other.",
      "Keep the movement controlled, driving the rotation from the ribs.",
    ],
    cues: ["Keep the chest lifted, don't round the spine", "Rotate through the torso, not just the arms", "Control the pace, avoid flinging side to side"],
    mistakes: ["Rounding the back to compensate for a weak core", "Just swinging the arms without rotating the torso", "Moving too fast to control the range"],
    alternatives: ["Side Plank", "Cable Woodchop", "Bicycle Crunch"],
  },
  {
    id: "ab-wheel-rollout", name: "Ab Wheel Rollout", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Upper Abs", "Lower Abs"],
    sets: 3, reps: "8-12", rest: "75 sec",
    instructions: [
      "Kneel on a mat, gripping the wheel with both hands, wheel on the floor in front of you.",
      "Roll forward slowly, extending your body as far as you can control.",
      "Brace hard and pull back to the starting position using the abs, not the lower back.",
    ],
    cues: ["Keep the hips from sagging towards the floor throughout", "Exhale as you pull back to the start", "Stop the rollout at the point you can still control the return"],
    mistakes: ["Letting the lower back sag and take the load", "Rolling out further than you can pull back from", "Rushing the movement instead of controlling it"],
    alternatives: ["Plank", "Cable Crunch", "Hanging Leg Raise"],
  },

  /* ============== FULL BODY / CARDIO / MOBILITY / FUNCTIONAL ============== */
  {
    id: "burpee", name: "Burpee", category: "HIIT", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Full Body"],
    sets: 5, reps: "30 sec on / 30 sec off", rest: "30 sec",
    instructions: [
      "Drop into a squat, hands on the floor.",
      "Kick both feet back into a plank, perform a push-up.",
      "Jump feet back in, then explode upward into a jump with arms overhead.",
    ],
    cues: ["Keep the plank tight, no sagging hips", "Land softly on the jump", "Steady breathing pace, don't rush the sloppiest rep"],
    mistakes: ["Sagging through the plank position", "Skipping the push-up depth", "Landing stiff-legged on the jump"],
    alternatives: ["Step-Back Burpee (no jump)", "Half Burpee (no push-up)", "Mountain Climbers"],
  },
  {
    id: "mountain-climbers", name: "Mountain Climbers", category: "HIIT", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Upper Abs", "Front Delts", "Hip Flexors"],
    sets: 5, reps: "30 sec on / 20 sec off", rest: "20 sec",
    instructions: [
      "Start in a high plank, shoulders stacked over wrists.",
      "Drive knees alternately toward the chest at a running pace.",
      "Keep hips low and core braced throughout.",
    ],
    cues: ["Hips stay level, don't pike up", "Quick, light foot taps", "Shoulders directly over wrists"],
    mistakes: ["Hips rising into a pike", "Feet barely leaving the floor", "Hands creeping too far forward"],
    alternatives: ["Slow Mountain Climbers", "Plank Jacks", "High Knees (standing)"],
  },
  {
    id: "kb-swing", name: "Kettlebell Swing", category: "Functional", equipment: "Kettlebell",
    difficulty: 2, muscles: ["Glutes", "Hamstrings", "Lower Abs"],
    sets: 5, reps: "15-20", rest: "60 sec",
    instructions: [
      "Stand with feet shoulder-width, kettlebell a foot or so in front of you.",
      "Hinge back, hike the bell between your legs like a football snap.",
      "Snap the hips forward explosively to swing the bell to chest height.",
    ],
    cues: ["It's a hip hinge, not a squat", "Power comes from the glutes snapping forward", "Arms are just along for the ride"],
    mistakes: ["Squatting the movement instead of hinging", "Using the arms to lift the bell", "Overextending the lower back at the top"],
    alternatives: ["Dumbbell Swing", "Hip Thrust", "Romanian Deadlift"],
  },
  {
    id: "farmers-carry", name: "Farmer's Carry", category: "Functional", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Grip", "Upper Abs", "Traps"],
    sets: 4, reps: "30-40m", rest: "60 sec",
    instructions: [
      "Pick up a heavy dumbbell or kettlebell in each hand, standing tall.",
      "Walk forward with short, controlled steps, shoulders back and down.",
      "Keep the core braced as if expecting a light punch to the stomach.",
    ],
    cues: ["Stand tall — don't lean to either side", "Grip hard through the whole carry", "Controlled walking pace, not a stroll or a jog"],
    mistakes: ["Leaning away from the weight", "Shrugging shoulders up towards the ears", "Rushing the steps and losing posture"],
    alternatives: ["Suitcase Carry (one side)", "Trap Bar Carry", "Sandbag Carry"],
  },
  {
    id: "rowing", name: "Rowing Machine Sprints", category: "Cardio", equipment: "Bike/Rower",
    difficulty: 2, muscles: ["Lats", "Quads", "Cardio System"],
    sets: 6, reps: "250m hard / 90 sec easy", rest: "as prescribed",
    instructions: [
      "Drive with the legs first, then lean back, then pull the arms in.",
      "Reverse the sequence on the way forward: arms, then hips, then legs.",
      "Keep a strong, consistent stroke rate rather than short frantic strokes.",
    ],
    cues: ["Legs-hips-arms, then arms-hips-legs in reverse", "Keep the back flat, don't round on the drive", "Breathe with the rhythm of the stroke"],
    mistakes: ["Pulling with the arms before the legs finish", "Rounding the back at the catch", "Rushing the slide back to the catch"],
    alternatives: ["Assault Bike Sprints", "Outdoor Cycling Intervals", "Shuttle Runs"],
  },
  {
    id: "cycling-sprints", name: "Stationary Bike Sprints", category: "Cardio", equipment: "Bike/Rower",
    difficulty: 2, muscles: ["Quads", "Calves", "Cardio System"],
    sets: 8, reps: "20 sec max effort", rest: "40 sec easy",
    instructions: [
      "Set a moderate resistance, warm up for 3-5 minutes at an easy pace.",
      "Sprint at maximum sustainable effort for the work interval.",
      "Spin easy during the rest interval to clear lactate before the next sprint.",
    ],
    cues: ["Full warm-up before the first sprint", "Stay seated unless the protocol calls for standing", "Consistent cadence, not just resistance"],
    mistakes: ["Skipping the warm-up", "All-out effort on interval one, fading badly by the last", "Gripping the bars too tightly and wasting energy"],
    alternatives: ["Rowing Sprints", "Treadmill Sprints", "Hill Sprints (outdoor)"],
  },
  {
    id: "hip-9090", name: "90/90 Hip Stretch", category: "Mobility", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Hips"],
    sets: 3, reps: "45-60 sec per side", rest: "none",
    instructions: [
      "Sit on the floor, front leg bent 90°, back leg bent 90° behind you.",
      "Keep the chest tall and hinge forward slightly over the front shin.",
      "Hold, breathing slowly, then switch sides.",
    ],
    cues: ["Both knees stay close to 90°", "Chest stays tall, don't collapse forward", "Breathe slowly to help the tissue relax"],
    mistakes: ["Letting the back knee lift off the floor", "Forcing the stretch with bouncing", "Holding tension in the shoulders"],
    alternatives: ["Pigeon Pose", "Seated Figure-4 Stretch", "Couch Stretch"],
  },
  {
    id: "cat-cow", name: "Cat-Cow Flow", category: "Mobility", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Spine", "Upper Abs"],
    sets: 2, reps: "10-12 slow cycles", rest: "none",
    instructions: [
      "Start on hands and knees, spine neutral.",
      "Inhale, drop the belly and lift the chest and tailbone (cow).",
      "Exhale, round the spine, tuck the tailbone and chin (cat).",
    ],
    cues: ["Move with the breath, not against it", "Let the movement travel through the whole spine", "Keep it slow and controlled"],
    mistakes: ["Moving too fast to feel the segments", "Only moving the lower back", "Holding the breath instead of flowing with it"],
    alternatives: ["Thread the Needle", "Standing Cat-Cow", "Foam Roller Spine Extension"],
  },
  {
    id: "thoracic-rotation", name: "Thoracic Rotation Stretch", category: "Mobility", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Upper Back"],
    sets: 2, reps: "8-10 per side", rest: "none",
    instructions: [
      "Start in a side-lying position, knees stacked and bent to 90°.",
      "Reach the top arm across your body, then open it up and rotate towards the ceiling.",
      "Follow the hand with your eyes and let the upper back rotate fully.",
    ],
    cues: ["Keep the knees pinned together throughout", "Let the eyes lead the rotation", "Move slowly, pause briefly at full rotation"],
    mistakes: ["Letting the top knee lift and rotate with you", "Rushing through the range", "Forcing rotation from the lower back instead of the upper back"],
    alternatives: ["Open Book Stretch", "Foam Roller Thoracic Extension", "Standing Trunk Rotation"],
  },

  /* ============== MORE CHEST ============== */
  {
    id: "machine-chest-press", name: "Machine Chest Press", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Mid Chest", "Triceps"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Set the seat so handles line up with mid-chest height.",
      "Press the handles forward until your arms are extended without locking out hard.",
      "Return under control until you feel a stretch across the chest.",
    ],
    cues: ["Keep shoulder blades pinned back into the pad", "Full stretch at the back of every rep", "Press in a straight line, don't let the handles drift"],
    mistakes: ["Setting the seat too high or low for your chest", "Bouncing off the stretch position", "Shrugging the shoulders up during the press"],
    alternatives: ["Barbell Bench Press", "Dumbbell Bench Press", "Push-Up"],
  },
  {
    id: "svend-press", name: "Svend Press", category: "Hypertrophy", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Mid Chest"],
    sets: 3, reps: "15-20", rest: "45 sec",
    instructions: [
      "Press a weight plate between both palms at chest height.",
      "Squeeze the plate hard and press it straight out in front of you.",
      "Bring it back to the chest under control, maintaining the squeeze throughout.",
    ],
    cues: ["Squeeze the plate together as hard as possible the whole set", "Keep the elbows up, not dropped low", "Slow and controlled — this is a squeeze exercise, not a heavy lift"],
    mistakes: ["Relaxing the squeeze between reps", "Letting the elbows drop", "Using a plate so light there's nothing to squeeze"],
    alternatives: ["Cable Chest Fly", "Push-Up", "Dumbbell Fly"],
  },
  {
    id: "cable-crossover", name: "Cable Crossover (High-to-Low)", category: "Hypertrophy", equipment: "Machine",
    difficulty: 2, muscles: ["Lower Chest"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Set both pulleys high, stand centred between the stacks.",
      "With a slight forward lean and fixed elbow bend, pull the handles down and together in front of your hips.",
      "Squeeze the lower chest, then return under control to the stretch position.",
    ],
    cues: ["Pull down and in, finishing near the hips", "Keep a soft, steady elbow bend throughout", "Control the return, don't let the stack yank your arms back"],
    mistakes: ["Turning it into a press instead of a sweeping fly", "Using too much weight and shortening the range", "Standing too far forward or back, losing the angle"],
    alternatives: ["Decline Barbell Press", "Dips", "Dumbbell Fly"],
  },

  /* ============== MORE BACK / TRAPS ============== */
  {
    id: "chest-supported-row", name: "Chest-Supported Row", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Mid Back", "Biceps"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Lie chest-first against the angled pad, handles at arm's length.",
      "Pull the handles towards your torso, driving elbows back.",
      "Squeeze the shoulder blades together, then extend back out under control.",
    ],
    cues: ["Let the pad take the lower back out of the equation entirely", "Lead with the elbows", "Full stretch forward on every rep"],
    mistakes: ["Lifting the chest off the pad to cheat the weight up", "Using very short partial reps", "Shrugging instead of pulling with the back"],
    alternatives: ["Barbell Bent-Over Row", "Seated Cable Row", "T-Bar Row"],
  },
  {
    id: "inverted-row", name: "Inverted Row", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Mid Back", "Lats", "Biceps"],
    sets: 3, reps: "10-15", rest: "75 sec",
    instructions: [
      "Set a bar at hip height, lie underneath and grip it just outside shoulder width.",
      "Body straight from head to heels, hanging below the bar.",
      "Pull your chest up to the bar, driving elbows back, then lower under control.",
    ],
    cues: ["Keep the body rigid, no sagging hips", "Squeeze the shoulder blades together at the top", "Adjust the bar height or foot position to change difficulty"],
    mistakes: ["Letting the hips sag towards the floor", "Only using a partial range of motion", "Shrugging instead of pulling with the back"],
    alternatives: ["Pull-Up", "Seated Cable Row", "Chest-Supported Row"],
  },
  {
    id: "barbell-shrug", name: "Barbell Shrug", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 1, muscles: ["Traps"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Stand tall holding a barbell at arm's length in front of your thighs.",
      "Shrug your shoulders straight up towards your ears, without bending the elbows.",
      "Squeeze at the top, then lower under control.",
    ],
    cues: ["Move straight up and down, don't roll the shoulders", "Squeeze and hold briefly at the top", "Keep the arms straight throughout"],
    mistakes: ["Rolling the shoulders in a circular motion", "Using the arms/biceps to help lift", "Rushing the lowering phase"],
    alternatives: ["Dumbbell Shrug", "Cable Shrug", "Rack Pull"],
  },
  {
    id: "cable-shrug", name: "Cable Shrug", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Traps"],
    sets: 3, reps: "12-15", rest: "60 sec",
    instructions: [
      "Stand facing a low cable pulley, gripping a straight bar or handles at arm's length.",
      "Shrug straight up, squeezing the traps at the top.",
      "Lower with control, feeling a full stretch at the bottom.",
    ],
    cues: ["Constant cable tension makes the stretch position harder — control it", "Move straight up and down", "Pause briefly at the top squeeze"],
    mistakes: ["Letting the cable yank your shoulders down fast between reps", "Rolling the shoulders instead of a straight shrug", "Using momentum from the knees"],
    alternatives: ["Barbell Shrug", "Dumbbell Shrug", "Rack Pull"],
  },

  /* ============== MORE SHOULDERS ============== */
  {
    id: "landmine-press", name: "Landmine Press", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 2, muscles: ["Front Delts", "Upper Chest"],
    sets: 3, reps: "8-12 per side", rest: "75 sec",
    instructions: [
      "Load one end of a barbell into a landmine attachment or a corner.",
      "Hold the loaded end at shoulder height with one hand, slight stagger stance.",
      "Press the bar up and away along its natural arc, then lower under control.",
    ],
    cues: ["Let the bar travel its natural arc — don't force it straight up", "Brace the core to avoid twisting", "Drive through the whole body, not just the arm"],
    mistakes: ["Twisting the torso to generate momentum", "Using a stance that's too narrow and unstable", "Rushing the lowering phase"],
    alternatives: ["Standing Overhead Press", "Arnold Press", "Seated Dumbbell Press"],
  },
  {
    id: "machine-shoulder-press", name: "Machine Shoulder Press", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Front Delts", "Triceps"],
    sets: 3, reps: "10-12", rest: "75 sec",
    instructions: [
      "Set the seat so handles align with shoulder height.",
      "Press the handles overhead until the arms are extended without locking out hard.",
      "Lower back down under control to shoulder height.",
    ],
    cues: ["Keep the back flat against the pad throughout", "Control the descent as much as the press", "Avoid shrugging the shoulders up into the ears"],
    mistakes: ["Setting the seat height wrong so the range is cut short", "Bouncing the weight at the bottom", "Arching the back off the pad"],
    alternatives: ["Standing Overhead Press", "Arnold Press", "Seated Dumbbell Press"],
  },
  {
    id: "y-raise", name: "Y-Raise", category: "Rehab", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Rear Delts", "Upper Back"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Hinge forward to roughly 45°, light dumbbells hanging below the shoulders.",
      "Raise both arms up and out into a Y shape, thumbs pointing towards the ceiling.",
      "Squeeze the upper back at the top, then lower under control.",
    ],
    cues: ["Use very light weight — this is a control and activation exercise", "Lead with the thumbs, rotating slightly outward", "Keep the hinge position locked in throughout"],
    mistakes: ["Using weight too heavy to control the shape of the movement", "Standing up to help move the weight", "Rushing through reps without a squeeze at the top"],
    alternatives: ["Rear Delt Fly", "Face Pull", "Reverse Pec Deck"],
  },

  /* ============== MORE LEGS ============== */
  {
    id: "goblet-squat", name: "Goblet Squat", category: "Strength", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "10-15", rest: "75 sec",
    instructions: [
      "Hold one dumbbell vertically against your chest with both hands.",
      "Squat down between your heels, keeping your elbows brushing your inner knees.",
      "Drive back up through the mid-foot to standing.",
    ],
    cues: ["Keep the weight close to your chest throughout", "Elbows lightly track inside the knees at the bottom", "Chest stays tall the whole rep"],
    mistakes: ["Letting the weight pull you forward", "Knees caving in at the bottom", "Rounding the upper back"],
    alternatives: ["Barbell Back Squat", "Leg Press", "Bulgarian Split Squat"],
  },
  {
    id: "hack-squat", name: "Hack Squat (Machine)", category: "Hypertrophy", equipment: "Machine",
    difficulty: 2, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "10-12", rest: "90 sec",
    instructions: [
      "Position your shoulders and back against the pads, feet shoulder-width on the platform.",
      "Release the safety catches, lower under control until knees reach roughly 90°.",
      "Drive back up through the full foot to the start.",
    ],
    cues: ["Keep the whole foot in contact with the platform", "Knees track in line with the toes", "Control the descent — don't let gravity do all the work"],
    mistakes: ["Letting the knees cave inward", "Only using a shallow, partial range", "Bouncing at the bottom of the movement"],
    alternatives: ["Barbell Squat", "Leg Press", "Goblet Squat"],
  },
  {
    id: "sissy-squat", name: "Sissy Squat", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Quads"],
    sets: 3, reps: "8-12", rest: "75 sec",
    instructions: [
      "Hold onto a stable support, rise onto the balls of your feet.",
      "Lean back and bend the knees, lowering your torso towards the floor in a straight line from knees to head.",
      "Reverse the movement, driving back up through the quads to standing.",
    ],
    cues: ["Keep hips extended throughout — this is a knee-dominant movement", "Move slowly and with total control", "Use the support only for balance, not to pull yourself up"],
    mistakes: ["Bending at the hips instead of staying in a straight line", "Using the arms to do most of the work", "Descending too fast and losing control"],
    alternatives: ["Leg Extension", "Bodyweight Squat", "Spanish Squat"],
  },
  {
    id: "nordic-curl", name: "Nordic Hamstring Curl", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Hamstrings"],
    sets: 3, reps: "5-8", rest: "90 sec",
    instructions: [
      "Kneel with your ankles secured firmly under a bar, partner, or anchor.",
      "Keeping your hips extended, lower your torso forward as slowly as possible using your hamstrings to control it.",
      "Catch yourself with your hands as needed, then push back to the start.",
    ],
    cues: ["Keep a straight line from knees to head throughout the descent", "Control the lowering phase — that's where the benefit comes from", "Use your hands to assist the return if needed early on"],
    mistakes: ["Bending at the hips instead of keeping a rigid line", "Dropping fast instead of resisting the descent", "Skipping a proper anchor for the ankles"],
    alternatives: ["Lying Leg Curl", "Romanian Deadlift", "Stability Ball Hamstring Curl"],
  },
  {
    id: "seated-calf-raise", name: "Seated Calf Raise", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Calves"],
    sets: 4, reps: "15-20", rest: "45 sec",
    instructions: [
      "Sit with the balls of your feet on the platform, pads resting on your knees.",
      "Lower your heels for a full stretch, then press up onto your toes.",
      "Squeeze at the top, then lower back down under control.",
    ],
    cues: ["Full stretch at the bottom every rep", "Pause and squeeze at the top", "Move slowly — no bouncing"],
    mistakes: ["Only using a short partial range", "Bouncing out of the stretch", "Rushing through reps"],
    alternatives: ["Standing Calf Raise", "Leg Press Calf Raise", "Single-Leg Calf Raise"],
  },
  {
    id: "box-jump", name: "Box Jump", category: "HIIT", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Quads", "Glutes", "Calves"],
    sets: 4, reps: "6-10", rest: "90 sec",
    instructions: [
      "Stand facing a sturdy box, feet shoulder-width apart.",
      "Dip into a quarter squat, swing the arms back, then explode upward onto the box.",
      "Land softly with both feet fully on the box, then step back down.",
    ],
    cues: ["Land softly, absorbing through the whole foot and bent knees", "Step down, don't jump down — that's where injuries happen", "Pick a height you can stick the landing on, not just barely clear"],
    mistakes: ["Jumping down off the box instead of stepping down", "Using a box too high to land safely", "Landing with stiff, locked knees"],
    alternatives: ["Jump Squat", "Broad Jump", "Step-Up"],
  },
  {
    id: "broad-jump", name: "Broad Jump", category: "HIIT", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Quads", "Glutes", "Hamstrings"],
    sets: 4, reps: "5-8", rest: "90 sec",
    instructions: [
      "Stand with feet shoulder-width, dip into a quarter squat with arms swung back.",
      "Explode forward, swinging the arms and extending the hips fully.",
      "Land softly with both feet, absorbing through the hips and knees.",
    ],
    cues: ["Full hip extension in the air for distance", "Land soft, don't stick a hard heel landing", "Reset your stance fully between reps"],
    mistakes: ["Landing on stiff, straight legs", "Rushing the reset between jumps", "Not swinging the arms to help drive momentum"],
    alternatives: ["Box Jump", "Jump Squat", "Bounding"],
  },
  {
    id: "copenhagen-plank", name: "Copenhagen Plank", category: "Rehab", equipment: "Bodyweight",
    difficulty: 3, muscles: ["Adductors", "Obliques"],
    sets: 3, reps: "20-30 sec per side", rest: "45 sec",
    instructions: [
      "Lie on your side, top leg resting on a bench with the inside of the foot/shin supporting you.",
      "Prop up on your forearm, bottom leg lifted, body in a straight line.",
      "Hold, keeping the hips lifted and level throughout.",
    ],
    cues: ["Keep the hips square and lifted, don't let them rotate", "Start with the regression (bottom knee bent) if the full version is too hard", "Breathe steadily through the hold"],
    mistakes: ["Letting the hips sag or rotate forward", "Holding the breath through the set", "Jumping straight to the hardest variation too soon"],
    alternatives: ["Cable Hip Adduction", "Side Plank", "Side-Lying Adductor Raise"],
  },

  /* ============== MORE ARMS ============== */
  {
    id: "concentration-curl", name: "Concentration Curl", category: "Hypertrophy", equipment: "Dumbbell",
    difficulty: 1, muscles: ["Biceps"],
    sets: 3, reps: "10-12 per side", rest: "45 sec",
    instructions: [
      "Sit on a bench, elbow braced against the inside of your thigh, dumbbell hanging down.",
      "Curl the weight up towards your shoulder, squeezing the bicep hard.",
      "Lower slowly back to a full stretch.",
    ],
    cues: ["Brace the elbow firmly against the thigh, don't let it drift", "Squeeze hard at the top of every rep", "Full stretch at the bottom without swinging"],
    mistakes: ["Letting the elbow lift off the thigh", "Using the shoulder to help swing the weight up", "Rushing the lowering phase"],
    alternatives: ["Dumbbell Bicep Curl", "Preacher Curl", "Cable Curl"],
  },
  {
    id: "cable-curl", name: "Cable Curl", category: "Hypertrophy", equipment: "Machine",
    difficulty: 1, muscles: ["Biceps"],
    sets: 3, reps: "12-15", rest: "45 sec",
    instructions: [
      "Stand facing a low cable with a straight or EZ bar attachment.",
      "Curl the bar up towards your shoulders, keeping the elbows pinned to your sides.",
      "Lower back down under control, keeping tension on the cable.",
    ],
    cues: ["Constant tension makes the bottom position harder than dumbbells — control it", "Keep the elbows fixed at your sides", "Squeeze at the top of every rep"],
    mistakes: ["Letting the cable yank the arms down fast", "Swinging the torso to help lift", "Letting the elbows drift forward"],
    alternatives: ["Dumbbell Bicep Curl", "Preacher Curl", "Hammer Curl"],
  },
  {
    id: "reverse-curl", name: "Reverse Curl", category: "Hypertrophy", equipment: "Barbell",
    difficulty: 1, muscles: ["Forearms", "Biceps"],
    sets: 3, reps: "10-12", rest: "60 sec",
    instructions: [
      "Stand tall, gripping a bar with an overhand (palms-down) grip.",
      "Curl the bar up towards your shoulders, keeping the elbows pinned to your sides.",
      "Lower back down under control through the full range.",
    ],
    cues: ["Keep the wrists firm, don't let them flex under load", "Elbows stay pinned to your sides", "Use lighter weight than a regular curl — this hits smaller muscles"],
    mistakes: ["Using too much weight and letting the wrists collapse", "Swinging the torso for momentum", "Rushing through the range"],
    alternatives: ["Hammer Curl", "Wrist Curl", "Cable Reverse Curl"],
  },
  {
    id: "diamond-push-up", name: "Diamond Push-Up", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Triceps", "Mid Chest"],
    sets: 3, reps: "8-15", rest: "60 sec",
    instructions: [
      "Form a diamond shape with your thumbs and index fingers on the floor beneath your chest.",
      "Lower your chest towards your hands, elbows tracking close to your body.",
      "Press back up to full lockout, keeping the body in a straight line.",
    ],
    cues: ["Keep elbows tucked close, not flared", "Maintain a rigid straight line from head to heels", "Full lockout at the top"],
    mistakes: ["Letting the hips sag", "Flaring the elbows out wide", "Only using a partial range of motion"],
    alternatives: ["Close-Grip Bench Press", "Triceps Pushdown", "Regular Push-Up"],
  },
  {
    id: "close-grip-bench", name: "Close-Grip Bench Press", category: "Strength", equipment: "Barbell",
    difficulty: 2, muscles: ["Triceps", "Mid Chest"],
    sets: 3, reps: "8-10", rest: "90 sec",
    instructions: [
      "Lie back, grip the bar just inside shoulder width.",
      "Lower the bar to your lower chest, keeping the elbows tracking close to your sides.",
      "Press back up to lockout, driving through the triceps.",
    ],
    cues: ["Elbows stay tucked close to the body throughout", "Keep the wrists straight and stacked over the elbows", "Full lockout without flaring at the top"],
    mistakes: ["Gripping too narrow and straining the wrists", "Flaring the elbows out like a regular bench press", "Bouncing the bar off the chest"],
    alternatives: ["Diamond Push-Up", "Triceps Pushdown", "Skull Crusher"],
  },

  /* ============== MORE CORE ============== */
  {
    id: "dead-bug", name: "Dead Bug", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Lower Abs"],
    sets: 3, reps: "10-12 per side", rest: "45 sec",
    instructions: [
      "Lie on your back, arms reaching to the ceiling, knees bent to 90° above your hips.",
      "Slowly extend one arm overhead and the opposite leg straight, keeping your lower back flat on the floor.",
      "Return to the start and repeat on the other side.",
    ],
    cues: ["Keep the lower back pressed into the floor the whole time", "Move slowly and with control", "Breathe out as you extend the arm and leg"],
    mistakes: ["Letting the lower back arch off the floor", "Moving too fast to maintain control", "Holding the breath through the movement"],
    alternatives: ["Bird Dog", "Plank", "Hollow Body Hold"],
  },
  {
    id: "bird-dog", name: "Bird Dog", category: "Rehab", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Lower Abs", "Lower Back"],
    sets: 3, reps: "10-12 per side", rest: "45 sec",
    instructions: [
      "Start on hands and knees, spine neutral.",
      "Extend one arm forward and the opposite leg back simultaneously, keeping the hips level.",
      "Hold briefly, then return under control and switch sides.",
    ],
    cues: ["Keep the hips and shoulders square to the floor, don't rotate", "Move slowly, pause briefly at full extension", "Brace the core to prevent the lower back from sagging"],
    mistakes: ["Rotating the hips as you extend", "Rushing through reps without control", "Arching the lower back excessively"],
    alternatives: ["Dead Bug", "Superman Hold", "Plank"],
  },
  {
    id: "bicycle-crunch", name: "Bicycle Crunch", category: "Calisthenics", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Upper Abs", "Obliques"],
    sets: 3, reps: "16-20 (both sides)", rest: "45 sec",
    instructions: [
      "Lie on your back, hands lightly behind your head, knees bent to 90°.",
      "Bring one elbow towards the opposite knee while extending the other leg out.",
      "Alternate sides in a smooth, controlled pedalling motion.",
    ],
    cues: ["Rotate from the torso, not by yanking the neck with your hands", "Keep the movement controlled, not rushed", "Exhale as you crunch towards each knee"],
    mistakes: ["Pulling on the neck with the hands", "Moving too fast to control the range", "Keeping the legs too high and losing the lower ab engagement"],
    alternatives: ["Russian Twist", "Cable Crunch", "Sit-Up"],
  },
  {
    id: "cable-woodchop", name: "Cable Woodchop", category: "Functional", equipment: "Machine",
    difficulty: 2, muscles: ["Obliques"],
    sets: 3, reps: "12-15 per side", rest: "60 sec",
    instructions: [
      "Set a cable high, stand side-on with feet shoulder-width apart.",
      "Pull the handle down and across your body in a chopping motion, rotating through the torso.",
      "Return under control to the starting position.",
    ],
    cues: ["Rotate through the torso and hips together", "Keep the arms relatively straight, let the core do the work", "Control the return rather than letting the cable snap you back"],
    mistakes: ["Only using the arms instead of rotating the torso", "Using too much weight and losing form", "Rushing the movement"],
    alternatives: ["Russian Twist", "Side Plank", "Landmine Rotation"],
  },

  /* ============== MORE CARDIO / CONDITIONING ============== */
  {
    id: "jump-rope", name: "Jump Rope", category: "Cardio", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Calves", "Cardio System"],
    sets: 6, reps: "45 sec on / 15 sec off", rest: "15 sec",
    instructions: [
      "Hold the rope handles lightly, wrists doing most of the turning.",
      "Jump just high enough to clear the rope, landing softly on the balls of your feet.",
      "Keep a steady, relaxed rhythm rather than jumping high.",
    ],
    cues: ["Small, quiet jumps — you shouldn't hear a loud landing", "Turn the rope with the wrists, not big arm swings", "Keep the elbows close to your body"],
    mistakes: ["Jumping too high, wasting energy", "Using the whole arm to turn the rope", "Landing flat-footed instead of on the balls of the feet"],
    alternatives: ["High Knees", "Mountain Climbers", "Rowing Sprints"],
  },
  {
    id: "sled-push", name: "Sled Push", category: "Functional", equipment: "Machine",
    difficulty: 2, muscles: ["Quads", "Glutes", "Cardio System"],
    sets: 6, reps: "20-30m", rest: "60-90 sec",
    instructions: [
      "Grip the sled handles at a height that lets you maintain a strong forward lean.",
      "Drive through the balls of your feet in short, powerful steps.",
      "Keep your back flat and core braced throughout the push.",
    ],
    cues: ["Lean into the sled, don't stand upright", "Short, driving steps rather than long strides", "Keep the arms mostly locked, let the legs do the work"],
    mistakes: ["Standing too upright and losing drive", "Overstriding and losing power", "Rounding the back to push harder"],
    alternatives: ["Sled Drag", "Farmer's Carry", "Hill Sprints"],
  },
  {
    id: "battle-ropes", name: "Battle Ropes", category: "HIIT", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Front Delts", "Upper Abs", "Cardio System"],
    sets: 6, reps: "30 sec on / 30 sec off", rest: "30 sec",
    instructions: [
      "Stand in a slight squat, holding one rope end in each hand.",
      "Whip the ropes in alternating waves, driving the movement from the shoulders and core.",
      "Keep a consistent rhythm and brace the core throughout.",
    ],
    cues: ["Stay low in a slight squat for stability", "Drive the waves from the shoulders, not just the wrists", "Keep breathing steadily despite the intensity"],
    mistakes: ["Standing too upright, losing power", "Only moving the wrists instead of the whole arm", "Holding the breath through the interval"],
    alternatives: ["Mountain Climbers", "Burpee", "Kettlebell Swing"],
  },
  {
    id: "shuttle-runs", name: "Shuttle Runs", category: "Cardio", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Quads", "Calves", "Cardio System"],
    sets: 6, reps: "20m there and back", rest: "45 sec",
    instructions: [
      "Sprint to a marker, touch the ground or line, then sprint back to the start.",
      "Decelerate under control before each direction change.",
      "Maintain good sprinting posture throughout.",
    ],
    cues: ["Bend the knees to decelerate safely before turning", "Drive the arms to help accelerate out of each turn", "Stay light on your feet throughout"],
    mistakes: ["Turning too fast without decelerating, risking the knees", "Standing upright while sprinting instead of leaning slightly forward", "Going all-out on the first rep and fading badly after"],
    alternatives: ["Sprints", "Box Jump", "Jump Rope"],
  },
  {
    id: "incline-walk", name: "Treadmill Incline Walk", category: "Cardio", equipment: "Machine",
    difficulty: 1, muscles: ["Glutes", "Calves", "Cardio System"],
    sets: 1, reps: "20-40 min steady", rest: "none",
    instructions: [
      "Set the treadmill to a moderate-to-steep incline (8-15%).",
      "Walk at a pace that keeps you breathing hard but able to hold a short conversation.",
      "Maintain an upright posture rather than gripping the handrails.",
    ],
    cues: ["Avoid gripping the handrails — let your legs and glutes do the work", "Keep the torso upright, don't lean heavily forward", "Pick an incline/speed combo you can sustain for the full session"],
    mistakes: ["Holding onto the handrails and reducing the workload", "Setting the incline so steep your form breaks down", "Going too fast to sustain for the intended duration"],
    alternatives: ["Stair Climber", "Outdoor Hill Walk", "Stationary Bike (steady state)"],
  },

  /* ============== MORE FUNCTIONAL / ATHLETIC ============== */
  {
    id: "turkish-get-up", name: "Turkish Get-Up", category: "Functional", equipment: "Kettlebell",
    difficulty: 3, muscles: ["Core", "Front Delts", "Glutes"],
    sets: 3, reps: "3-5 per side", rest: "90 sec",
    instructions: [
      "Lie on your back holding a kettlebell overhead in one arm, same-side knee bent.",
      "Rise up through a sequence of a forearm prop, hand plant, hip bridge and lunge to standing, keeping the bell locked out overhead throughout.",
      "Reverse the sequence with control to return to the floor.",
    ],
    cues: ["Keep your eyes on the kettlebell the entire movement", "Move slowly and deliberately through each checkpoint", "Learn the pattern with just bodyweight before adding load"],
    mistakes: ["Rushing through the sequence before mastering the pattern", "Losing the overhead lockout position", "Using too much weight before the technique is solid"],
    alternatives: ["Half Get-Up", "Bear Crawl", "Farmer's Carry"],
  },
  {
    id: "bear-crawl", name: "Bear Crawl", category: "Functional", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Core", "Front Delts"],
    sets: 4, reps: "10-15m", rest: "60 sec",
    instructions: [
      "Start on hands and feet, knees hovering just off the floor, hips low.",
      "Crawl forward moving opposite hand and foot together, keeping the hips level.",
      "Maintain a flat back and braced core throughout the crawl.",
    ],
    cues: ["Keep the hips low and level, don't let them pike up", "Move slowly with control rather than rushing", "Keep the knees hovering just above the floor throughout"],
    mistakes: ["Letting the hips rise up into a pike", "Moving the same-side hand and foot together instead of opposite", "Letting the back round"],
    alternatives: ["Plank", "Mountain Climbers", "Inchworm"],
  },
  {
    id: "worlds-greatest-stretch", name: "World's Greatest Stretch", category: "Mobility", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Hips", "Hip Flexors"],
    sets: 2, reps: "5-6 per side", rest: "none",
    instructions: [
      "Step into a long lunge, back leg straight, front knee bent to 90°.",
      "Plant both hands inside the front foot, then rotate one arm up towards the ceiling, following it with your eyes.",
      "Return the hand down, then push back to standing before repeating on the other side.",
    ],
    cues: ["Sink the back hip down to deepen the front hip flexor stretch", "Rotate from the upper back on the reach", "Move slowly through each position, don't rush the transitions"],
    mistakes: ["Letting the front knee cave inward", "Rushing through the rotation without feeling the stretch", "Keeping the back leg bent, losing the hip flexor stretch"],
    alternatives: ["90/90 Hip Stretch", "Hip Flexor Lunge Stretch", "Cat-Cow Flow"],
  },

  /* ============== BALANCE & NEURO — big-amplitude movement, balance, coordination ============== */
  {
    id: "big-marching", name: "Big Marching in Place", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Hip Flexors", "Quads", "Core"],
    sets: 3, reps: "30-45 sec", rest: "45 sec",
    instructions: [
      "Stand tall near a wall or sturdy counter for support if you'd like it.",
      "March in place, deliberately lifting each knee as high as comfortably possible.",
      "Swing the opposite arm high with each step, exaggerating the movement more than feels natural.",
    ],
    cues: ["Aim for big, deliberate movements rather than small shuffling steps", "Swing the arms high and opposite to the lifting knee", "Keep a steady, even rhythm throughout"],
    mistakes: ["Taking small, shuffling steps instead of big deliberate ones", "Letting the arms stay still at the sides", "Rushing the pace instead of staying controlled"],
    alternatives: ["Seated March with Arm Reach", "Rhythmic Step Cadence", "Tandem Walk"],
  },
  {
    id: "lateral-weight-shift", name: "Standing Lateral Weight Shift", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Glutes", "Core"],
    sets: 3, reps: "10-12 per side", rest: "45 sec",
    instructions: [
      "Stand with feet hip-width apart near a wall or counter for support if needed.",
      "Slowly shift your weight onto one foot, letting the other heel lighten without lifting it fully off the floor.",
      "Hold briefly, then shift your weight back to centre and repeat on the other side.",
    ],
    cues: ["Move slowly and with control rather than rocking quickly", "Keep the shifted knee soft, not locked out", "Keep your gaze forward on a fixed point to help balance"],
    mistakes: ["Rushing the shift and losing balance", "Leaning the torso instead of shifting through the hips", "Holding the breath during the hold"],
    alternatives: ["Four-Direction Balance Reach", "Tandem Walk", "Standing Trunk Rotation with Reach"],
  },
  {
    id: "sit-to-stand", name: "Sit-to-Stand", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Quads", "Glutes", "Core"],
    sets: 3, reps: "8-10", rest: "60 sec",
    instructions: [
      "Sit tall in a sturdy chair, feet flat on the floor, slightly behind your knees.",
      "Lean your chest forward over your knees, then push through your feet to stand fully upright.",
      "Lower back down under control, aiming for a smooth, unhurried landing in the chair.",
    ],
    cues: ["Lean forward first before pushing up — this shifts your weight over your feet", "Push evenly through both feet", "Stand all the way to full hip extension at the top"],
    mistakes: ["Using momentum to rock up rather than a controlled push", "Only partially standing before sitting back down", "Choosing a chair that's too low or unstable"],
    alternatives: ["Goblet Squat (if balance allows)", "Big Step-Ups", "Wall Push-Up"],
  },
  {
    id: "tandem-walk", name: "Tandem (Heel-to-Toe) Walk", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Core", "Calves"],
    sets: 3, reps: "10-15 steps", rest: "45 sec",
    instructions: [
      "Stand near a wall or hallway you can touch for support if needed.",
      "Place one foot directly in front of the other so the heel touches the toes.",
      "Walk forward slowly in a straight line, keeping each step heel-to-toe.",
    ],
    cues: ["Keep your eyes looking ahead, not down at your feet", "Hold your arms out slightly to the sides for balance", "Practise near a wall until you feel confident"],
    mistakes: ["Looking down at the feet throughout, which can worsen balance", "Rushing the steps", "Practising in open space before feeling steady"],
    alternatives: ["Standing Lateral Weight Shift", "Four-Direction Balance Reach", "Rhythmic Step Cadence"],
  },
  {
    id: "shadow-boxing", name: "Shadow Boxing", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Front Delts", "Core", "Cardio System"],
    sets: 4, reps: "45 sec", rest: "30 sec",
    instructions: [
      "Stand tall in a comfortable stance, hands up near your face.",
      "Throw slow, controlled punches out in front of you, rotating through the torso and hips with each one.",
      "Mix in some larger, exaggerated punches to different heights and directions.",
    ],
    cues: ["Rotate through the hips and torso, not just the arms", "Exaggerate the movements bigger than feels natural", "Keep breathing steadily, don't hold your breath through combinations"],
    mistakes: ["Only moving the arms without any hip rotation", "Staying stiff through the legs instead of shifting weight", "Punching so fast that form and control break down"],
    alternatives: ["Big Arm Circles", "Standing Overhead Press", "Battle Ropes"],
  },
  {
    id: "seated-march-reach", name: "Seated March with Arm Reach", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Hip Flexors", "Core"],
    sets: 3, reps: "10-12 per side", rest: "45 sec",
    instructions: [
      "Sit tall towards the front of a sturdy chair, feet flat on the floor.",
      "Lift one knee up while reaching the opposite arm forward and up.",
      "Lower back down with control and repeat on the other side.",
    ],
    cues: ["Sit tall throughout, don't slump into the backrest", "Reach the arm as high and as big as feels comfortable", "Keep the movement smooth rather than jerky"],
    mistakes: ["Slouching in the chair", "Only lifting the knee a small amount", "Rushing through reps without control"],
    alternatives: ["Big Marching in Place", "Dead Bug", "Bird Dog"],
  },
  {
    id: "big-arm-circles", name: "Big Arm Circles", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Front Delts", "Rear Delts"],
    sets: 2, reps: "10 circles each direction", rest: "30 sec",
    instructions: [
      "Stand tall, arms extended out to the sides at shoulder height.",
      "Make large, slow circles with your arms, as big as you can comfortably manage.",
      "Reverse direction after the set number of circles.",
    ],
    cues: ["Make the circles as large as possible without straining", "Keep the movement slow and controlled, not fast and floppy", "Breathe steadily throughout"],
    mistakes: ["Making small circles instead of large ones", "Rushing the pace", "Shrugging the shoulders up towards the ears"],
    alternatives: ["Dumbbell Lateral Raise", "Y-Raise", "Shadow Boxing"],
  },
  {
    id: "trunk-rotation-reach", name: "Standing Trunk Rotation with Reach", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Obliques", "Upper Back"],
    sets: 3, reps: "8-10 per side", rest: "45 sec",
    instructions: [
      "Stand tall, feet hip-width apart, near a wall or counter if extra stability is helpful.",
      "Reach both arms out and rotate your torso to one side as far as comfortably possible.",
      "Return to centre with control, then rotate to the other side.",
    ],
    cues: ["Let your eyes and head follow the direction of the reach", "Keep the hips relatively stable, let the rotation come through the torso", "Make the movement as big as feels safe and comfortable"],
    mistakes: ["Rotating too fast and losing balance", "Only making a small, timid rotation", "Locking the knees out stiffly"],
    alternatives: ["Thoracic Rotation Stretch", "Cable Woodchop", "Cat-Cow Flow"],
  },
  {
    id: "big-step-ups", name: "Big Step-Ups", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Quads", "Glutes"],
    sets: 3, reps: "8 per leg", rest: "60 sec",
    instructions: [
      "Stand in front of a low, sturdy step, holding a rail or counter if needed.",
      "Step up deliberately with a big, exaggerated step, driving the knee up high.",
      "Step back down with control and repeat, alternating legs.",
    ],
    cues: ["Exaggerate the height of the step and the knee drive", "Keep the movement slow and controlled, especially stepping down", "Use a support rail until stepping confidently"],
    mistakes: ["Taking a small, shuffling step instead of a deliberate big one", "Rushing the step down", "Skipping the support rail before feeling steady"],
    alternatives: ["Dumbbell Step-Up", "Sit-to-Stand", "Big Marching in Place"],
  },
  {
    id: "wall-pushup", name: "Wall Push-Up", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Mid Chest", "Triceps"],
    sets: 3, reps: "10-15", rest: "45 sec",
    instructions: [
      "Stand an arm's length from a wall, hands flat against it at shoulder height.",
      "Bend your elbows to bring your chest towards the wall, keeping your body straight.",
      "Press back to the starting position, extending through the arms.",
    ],
    cues: ["Keep the body in a straight line from head to heels", "Control the movement in both directions", "Step feet closer to the wall for less difficulty, further for more"],
    mistakes: ["Letting the hips sag or pike", "Rushing through reps", "Placing the hands too high or low for a natural pressing angle"],
    alternatives: ["Incline Push-Up", "Push-Up", "Machine Chest Press"],
  },
  {
    id: "balance-reach", name: "Four-Direction Balance Reach", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 2, muscles: ["Core", "Glutes"],
    sets: 2, reps: "1 lap of 4 directions per side", rest: "45 sec",
    instructions: [
      "Stand on one leg near a wall or counter for support if needed.",
      "Reach the free leg or an arm out to the front, then to the side, then behind you, returning to centre each time.",
      "Complete all directions, then switch standing legs.",
    ],
    cues: ["Move slowly and with control between each direction", "Keep the standing knee soft, not locked", "Use the support surface whenever you feel unsteady"],
    mistakes: ["Rushing between directions", "Locking the standing knee out stiffly", "Skipping the support before balance is confident"],
    alternatives: ["Standing Lateral Weight Shift", "Tandem Walk", "Glute Bridge"],
  },
  {
    id: "rhythmic-step-cadence", name: "Rhythmic Step Cadence", category: "Balance & Neuro", equipment: "Bodyweight",
    difficulty: 1, muscles: ["Quads", "Core"],
    sets: 4, reps: "30-45 sec", rest: "30 sec",
    instructions: [
      "Stand tall in a comfortable space, using a metronome, music or verbal counting for rhythm.",
      "Step side to side or in place in time with a steady external beat.",
      "Focus on matching each step precisely to the rhythm rather than your own natural pace.",
    ],
    cues: ["Let the external beat set the pace rather than your own instinct", "Keep steps even and deliberate", "Start slow and increase the tempo only once steady"],
    mistakes: ["Losing sync with the beat and reverting to shuffling steps", "Choosing a tempo too fast to control safely", "Practising without any external rhythm cue at first"],
    alternatives: ["Big Marching in Place", "Tandem Walk", "Seated March with Arm Reach"],
  },
];

const DIFFICULTY_LABEL = { 1: "Beginner", 2: "Intermediate", 3: "Advanced" };

/* ---------------------------------------------------------------
   MOTION DIAGRAMS — lightweight animated SVG stick-figures that
   illustrate the movement pattern of each exercise. No external
   video assets, so these render instantly and never go dead.
   To swap in real footage later, add a `videoUrl` field to any
   exercise object and branch on its presence in <MotionDiagram/>.
   ----------------------------------------------------------------*/

const PATTERN_MAP = {
  squat: ["back-squat", "front-squat", "goblet-squat", "hack-squat", "sissy-squat", "pistol-squat", "jump-squat", "bulgarian-split-squat", "leg-press", "step-up", "walking-lunge", "sit-to-stand", "big-step-ups"],
  hinge: ["deadlift", "romanian-deadlift", "good-morning", "hip-thrust", "glute-bridge", "kb-swing", "sumo-deadlift", "rack-pull", "nordic-curl"],
  press: ["bench-press", "incline-bench", "incline-db-press", "decline-press", "dumbbell-fly", "cable-fly", "pec-deck", "push-up", "dips", "machine-chest-press", "svend-press", "cable-crossover", "close-grip-bench", "diamond-push-up", "ohp", "arnold-press", "landmine-press", "machine-shoulder-press", "skull-crusher", "triceps-pushdown", "overhead-triceps-extension", "shadow-boxing", "wall-pushup"],
  pull: ["row", "t-bar-row", "seated-cable-row", "single-arm-row", "lat-pulldown", "pull-up", "straight-arm-pulldown", "chest-supported-row", "inverted-row", "pullover", "face-pull", "rear-delt-fly", "reverse-pec-deck", "y-raise", "barbell-shrug", "cable-shrug"],
  curl: ["bicep-curl", "hammer-curl", "preacher-curl", "cable-curl", "concentration-curl", "reverse-curl", "wrist-curl"],
  raise: ["lateral-raise", "cable-lateral-raise", "front-raise", "upright-row", "big-arm-circles"],
  core: ["plank", "side-plank", "dead-bug", "bird-dog", "superman", "cable-crunch", "hanging-leg-raise", "russian-twist", "ab-wheel-rollout", "bicycle-crunch", "cable-woodchop", "copenhagen-plank"],
  carry: ["farmers-carry", "sled-push", "turkish-get-up", "bear-crawl", "tandem-walk"],
  jump: ["box-jump", "broad-jump", "burpee"],
  cardio: ["rowing", "cycling-sprints", "jump-rope", "shuttle-runs", "incline-walk", "battle-ropes", "mountain-climbers", "big-marching", "seated-march-reach", "rhythmic-step-cadence"],
  mobility: ["hip-9090", "cat-cow", "thoracic-rotation", "worlds-greatest-stretch", "band-external-rotation", "lateral-weight-shift", "trunk-rotation-reach", "balance-reach"],
  calf: ["calf-raise", "seated-calf-raise"],
  legSwing: ["cable-hip-adduction", "cable-hip-abduction", "leg-extension", "leg-curl"],
};

function inferPattern(ex) {
  for (const [pattern, ids] of Object.entries(PATTERN_MAP)) {
    if (ids.includes(ex.id)) return pattern;
  }
  return "core";
}

const PATTERN_LABEL = {
  squat: "Squat pattern", hinge: "Hip-hinge pattern", press: "Pressing pattern",
  pull: "Pulling pattern", curl: "Curling pattern", raise: "Raise pattern",
  core: "Core brace / hold", carry: "Loaded carry", jump: "Explosive / plyometric",
  cardio: "Cyclical cardio", mobility: "Mobility flow", calf: "Calf raise pattern",
  legSwing: "Isolated leg pattern",
};

function MotionDiagram({ ex, size = 120, showLabel = true }) {
  const pattern = inferPattern(ex);
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className={`motion-${pattern}`}
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <g id="figure">
            <circle id="head" cx="50" cy="18" r="7" fill="none" stroke="#4F6B54" strokeWidth="3" />
            <g id="upperBody">
              <line id="spine" x1="50" y1="25" x2="50" y2="55" stroke="#4F6B54" strokeWidth="3" strokeLinecap="round" />
              <line id="armL" x1="50" y1="32" x2="30" y2="48" stroke="#2F9E52" strokeWidth="3" strokeLinecap="round" />
              <line id="armR" x1="50" y1="32" x2="70" y2="48" stroke="#2F9E52" strokeWidth="3" strokeLinecap="round" />
            </g>
            <line id="legL" x1="50" y1="55" x2="38" y2="90" stroke="#4F6B54" strokeWidth="3" strokeLinecap="round" />
            <line id="legR" x1="50" y1="55" x2="62" y2="90" stroke="#4F6B54" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      {showLabel && (
        <div className="text-[9px] uppercase tracking-wide" style={{ color: "#7C8F79" }}>{PATTERN_LABEL[pattern]}</div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------
   PRE-BUILT WORKOUT PLANS — reference exercises by id, load into builder
   ----------------------------------------------------------------*/

const PLANS = [
  {
    id: "ppl-push", name: "Push Day", focus: "Chest · Shoulders · Triceps", level: "Intermediate",
    exerciseIds: ["bench-press", "incline-db-press", "ohp", "lateral-raise", "triceps-pushdown", "dips"],
  },
  {
    id: "ppl-pull", name: "Pull Day", focus: "Back · Biceps · Rear Delts", level: "Intermediate",
    exerciseIds: ["deadlift", "row", "lat-pulldown", "face-pull", "bicep-curl", "hammer-curl"],
  },
  {
    id: "ppl-legs", name: "Leg Day", focus: "Quads · Hamstrings · Glutes · Calves", level: "Intermediate",
    exerciseIds: ["back-squat", "romanian-deadlift", "leg-press", "leg-curl", "calf-raise", "hip-thrust"],
  },
  {
    id: "upper-body", name: "Upper Body", focus: "Full upper body in one session", level: "Beginner–Intermediate",
    exerciseIds: ["bench-press", "row", "ohp", "lat-pulldown", "bicep-curl", "triceps-pushdown"],
  },
  {
    id: "lower-body", name: "Lower Body", focus: "Full lower body in one session", level: "Beginner–Intermediate",
    exerciseIds: ["back-squat", "romanian-deadlift", "walking-lunge", "leg-extension", "leg-curl", "calf-raise"],
  },
  {
    id: "full-body-beginner", name: "Full Body — Beginner", focus: "Whole body, 3x/week starting point", level: "Beginner",
    exerciseIds: ["back-squat", "push-up", "row", "glute-bridge", "plank", "bicep-curl"],
  },
  {
    id: "full-body-strength", name: "Full Body — Strength", focus: "Heavy compound lifts, low reps", level: "Intermediate–Advanced",
    exerciseIds: ["back-squat", "bench-press", "deadlift", "ohp", "row"],
  },
  {
    id: "home-bodyweight", name: "Home Bodyweight Workout", focus: "No equipment needed", level: "Beginner–Intermediate",
    exerciseIds: ["push-up", "pull-up", "pistol-squat", "plank", "glute-bridge", "mountain-climbers"],
  },
  {
    id: "hiit-fat-loss", name: "Fat-Loss HIIT Circuit", focus: "Conditioning and calorie burn", level: "Intermediate",
    exerciseIds: ["burpee", "jump-squat", "mountain-climbers", "kb-swing", "russian-twist"],
  },
  {
    id: "mobility-recovery", name: "Mobility & Recovery Day", focus: "Joint health and active recovery", level: "All levels",
    exerciseIds: ["cat-cow", "hip-9090", "thoracic-rotation", "band-external-rotation", "superman"],
  },
  {
    id: "core-focus", name: "Core & Abs Focus", focus: "Abs, obliques, deep core", level: "All levels",
    exerciseIds: ["plank", "hanging-leg-raise", "cable-crunch", "russian-twist", "ab-wheel-rollout", "side-plank"],
  },
  {
    id: "arms-day", name: "Arms Day", focus: "Biceps · Triceps · Forearms", level: "Intermediate",
    exerciseIds: ["bicep-curl", "hammer-curl", "preacher-curl", "triceps-pushdown", "skull-crusher", "wrist-curl"],
  },
  {
    id: "parkinsons-session", name: "Parkinson's-Friendly Movement Session",
    focus: "Balance · big-amplitude movement · coordination", level: "All levels — check with your doctor or physiotherapist first",
    exerciseIds: ["big-marching", "sit-to-stand", "lateral-weight-shift", "tandem-walk", "shadow-boxing", "trunk-rotation-reach"],
  },
];

/* ---------------------------------------------------------------
   STRUCTURED PROGRAMMES — multi-week, multi-day training blocks.
   Each programme has a schedule of named training days, each
   referencing exercises from the library by id.
   ----------------------------------------------------------------*/

const PROGRAMS = [
  {
    id: "prog-ppl-hypertrophy",
    name: "12-Week Push/Pull/Legs Hypertrophy",
    goal: "Muscle building", level: "Intermediate", duration: "12 weeks", daysPerWeek: 6,
    description: "A classic 2x-through PPL split run six days a week, built to maximise weekly volume per muscle group for size.",
    schedule: [
      { day: "Day 1 — Push", exerciseIds: ["bench-press", "incline-db-press", "arnold-press", "lateral-raise", "triceps-pushdown", "dumbbell-fly"] },
      { day: "Day 2 — Pull", exerciseIds: ["deadlift", "row", "lat-pulldown", "single-arm-row", "face-pull", "bicep-curl"] },
      { day: "Day 3 — Legs", exerciseIds: ["back-squat", "romanian-deadlift", "leg-press", "leg-curl", "calf-raise", "hip-thrust"] },
      { day: "Day 4 — Push", exerciseIds: ["incline-bench", "machine-chest-press", "machine-shoulder-press", "cable-lateral-raise", "skull-crusher", "cable-crossover"] },
      { day: "Day 5 — Pull", exerciseIds: ["t-bar-row", "chest-supported-row", "straight-arm-pulldown", "rear-delt-fly", "hammer-curl", "barbell-shrug"] },
      { day: "Day 6 — Legs", exerciseIds: ["front-squat", "bulgarian-split-squat", "leg-extension", "seated-calf-raise", "walking-lunge", "cable-crunch"] },
    ],
  },
  {
    id: "prog-upper-lower-strength",
    name: "10-Week Upper/Lower Strength",
    goal: "Strength", level: "Intermediate–Advanced", duration: "10 weeks", daysPerWeek: 4,
    description: "Four days a week alternating upper and lower body, centred on heavy compound lifts with low-to-moderate reps.",
    schedule: [
      { day: "Day 1 — Upper (Heavy)", exerciseIds: ["bench-press", "row", "ohp", "lat-pulldown", "bicep-curl"] },
      { day: "Day 2 — Lower (Heavy)", exerciseIds: ["back-squat", "romanian-deadlift", "leg-press", "calf-raise"] },
      { day: "Day 3 — Upper (Volume)", exerciseIds: ["incline-db-press", "seated-cable-row", "lateral-raise", "triceps-pushdown", "hammer-curl"] },
      { day: "Day 4 — Lower (Volume)", exerciseIds: ["deadlift", "bulgarian-split-squat", "leg-curl", "hip-thrust", "cable-crunch"] },
    ],
  },
  {
    id: "prog-full-body-beginner",
    name: "6-Week Full Body Foundation",
    goal: "General fitness / learning the basics", level: "Beginner", duration: "6 weeks", daysPerWeek: 3,
    description: "Three full-body sessions a week to build a base of technique and strength before moving to a split routine.",
    schedule: [
      { day: "Day 1", exerciseIds: ["goblet-squat", "push-up", "row", "glute-bridge", "plank"] },
      { day: "Day 2", exerciseIds: ["back-squat", "bench-press", "lat-pulldown", "dead-bug"] },
      { day: "Day 3", exerciseIds: ["romanian-deadlift", "incline-db-press", "seated-cable-row", "bicep-curl", "side-plank"] },
    ],
  },
  {
    id: "prog-5x5-strength",
    name: "12-Week Strength (5x5 Style)",
    goal: "Raw strength on the big lifts", level: "Intermediate", duration: "12 weeks", daysPerWeek: 3,
    description: "A minimalist strength block built around three full-body sessions, progressively loading the main barbell lifts.",
    schedule: [
      { day: "Workout A", exerciseIds: ["back-squat", "bench-press", "row"] },
      { day: "Workout B", exerciseIds: ["back-squat", "ohp", "deadlift"] },
    ],
  },
  {
    id: "prog-home-bodyweight",
    name: "6-Week Home Bodyweight Progression",
    goal: "Build strength with no equipment", level: "Beginner–Intermediate", duration: "6 weeks", daysPerWeek: 4,
    description: "Four bodyweight-only sessions a week, progressing from foundational patterns towards pull-ups and pistol squats.",
    schedule: [
      { day: "Day 1 — Push", exerciseIds: ["push-up", "dips", "diamond-push-up", "plank"] },
      { day: "Day 2 — Pull", exerciseIds: ["pull-up", "inverted-row", "superman", "bird-dog"] },
      { day: "Day 3 — Legs", exerciseIds: ["pistol-squat", "walking-lunge", "glute-bridge", "jump-squat"] },
      { day: "Day 4 — Full Body Conditioning", exerciseIds: ["burpee", "mountain-climbers", "bear-crawl", "bicycle-crunch"] },
    ],
  },
  {
    id: "prog-fat-loss",
    name: "8-Week Fat-Loss Circuit Programme",
    goal: "Fat loss / conditioning", level: "Intermediate", duration: "8 weeks", daysPerWeek: 5,
    description: "A blend of full-body strength circuits and HIIT conditioning days designed to maximise calorie burn while preserving muscle.",
    schedule: [
      { day: "Day 1 — Full Body Circuit", exerciseIds: ["goblet-squat", "push-up", "kb-swing", "row", "plank"] },
      { day: "Day 2 — HIIT Conditioning", exerciseIds: ["burpee", "jump-squat", "mountain-climbers", "battle-ropes"] },
      { day: "Day 3 — Full Body Circuit", exerciseIds: ["romanian-deadlift", "incline-db-press", "single-arm-row", "russian-twist"] },
      { day: "Day 4 — Steady Cardio", exerciseIds: ["incline-walk", "rowing"] },
      { day: "Day 5 — HIIT Conditioning", exerciseIds: ["shuttle-runs", "kb-swing", "bear-crawl", "cable-woodchop"] },
    ],
  },
  {
    id: "prog-glute-specialisation",
    name: "8-Week Glute Specialisation",
    goal: "Glute hypertrophy", level: "Intermediate", duration: "8 weeks", daysPerWeek: 3,
    description: "Three sessions a week prioritising the glutes through hip-hinge, thrust and unilateral leg patterns.",
    schedule: [
      { day: "Day 1 — Heavy Hinge", exerciseIds: ["hip-thrust", "romanian-deadlift", "cable-hip-abduction", "glute-bridge"] },
      { day: "Day 2 — Unilateral", exerciseIds: ["bulgarian-split-squat", "step-up", "walking-lunge", "copenhagen-plank"] },
      { day: "Day 3 — Volume", exerciseIds: ["hip-thrust", "leg-press", "leg-curl", "cable-hip-adduction"] },
    ],
  },
  {
    id: "prog-upper-body-hypertrophy",
    name: "6-Week Upper Body Hypertrophy Focus",
    goal: "Chest, back, shoulders and arm size", level: "Intermediate", duration: "6 weeks", daysPerWeek: 4,
    description: "Four upper-body-only sessions a week for a phase focused purely on upper body size, with legs held at maintenance.",
    schedule: [
      { day: "Day 1 — Chest & Triceps", exerciseIds: ["bench-press", "incline-db-press", "cable-fly", "dips", "triceps-pushdown"] },
      { day: "Day 2 — Back & Biceps", exerciseIds: ["row", "lat-pulldown", "single-arm-row", "bicep-curl", "hammer-curl"] },
      { day: "Day 3 — Shoulders & Arms", exerciseIds: ["ohp", "lateral-raise", "rear-delt-fly", "preacher-curl", "skull-crusher"] },
      { day: "Day 4 — Chest & Back (Volume)", exerciseIds: ["incline-bench", "chest-supported-row", "pec-deck", "straight-arm-pulldown"] },
    ],
  },
  {
    id: "prog-athletic-performance",
    name: "8-Week Athletic Performance & Power",
    goal: "Speed, power and general athleticism", level: "Intermediate–Advanced", duration: "8 weeks", daysPerWeek: 4,
    description: "Combines heavy strength work with jump, sprint and carry-based power training for sport-general athleticism.",
    schedule: [
      { day: "Day 1 — Lower Power", exerciseIds: ["back-squat", "box-jump", "broad-jump", "cable-hip-abduction"] },
      { day: "Day 2 — Upper Strength", exerciseIds: ["bench-press", "row", "ohp", "face-pull"] },
      { day: "Day 3 — Speed & Conditioning", exerciseIds: ["shuttle-runs", "jump-rope", "sled-push", "battle-ropes"] },
      { day: "Day 4 — Full Body Power", exerciseIds: ["deadlift", "kb-swing", "turkish-get-up", "farmers-carry"] },
    ],
  },
  {
    id: "prog-mobility-longevity",
    name: "4-Week Mobility & Longevity Reset",
    goal: "Joint health, recovery and movement quality", level: "All levels", duration: "4 weeks", daysPerWeek: 3,
    description: "A low-intensity block to rebuild range of motion and movement quality — ideal after a heavy training phase or as active recovery.",
    schedule: [
      { day: "Day 1 — Hips & Spine", exerciseIds: ["hip-9090", "cat-cow", "worlds-greatest-stretch", "bird-dog"] },
      { day: "Day 2 — Shoulders", exerciseIds: ["band-external-rotation", "face-pull", "thoracic-rotation", "y-raise"] },
      { day: "Day 3 — Full Body Flow", exerciseIds: ["cat-cow", "worlds-greatest-stretch", "dead-bug", "superman"] },
    ],
  },
  {
    id: "prog-parkinsons-balance",
    name: "6-Week Parkinson's Movement & Balance Programme",
    goal: "Balance, coordination and functional movement", level: "All levels — always check with your doctor or physiotherapist first",
    duration: "6 weeks", daysPerWeek: 3,
    description: "General wellness sessions inspired by widely-used big-amplitude movement, rhythmic cueing and balance training approaches. This is general fitness content, not a substitute for guidance from a medical team or physiotherapist — please get individual clearance before starting.",
    schedule: [
      { day: "Day 1 — Big Movement & Gait", exerciseIds: ["big-marching", "rhythmic-step-cadence", "big-arm-circles", "sit-to-stand"] },
      { day: "Day 2 — Balance & Stability", exerciseIds: ["lateral-weight-shift", "tandem-walk", "balance-reach", "wall-pushup"] },
      { day: "Day 3 — Coordination & Strength", exerciseIds: ["shadow-boxing", "trunk-rotation-reach", "big-step-ups", "seated-march-reach"] },
    ],
  },
];

function DifficultyBars({ level }) {
  return (
    <div className="flex gap-[3px] items-end">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-[5px] rounded-sm"
          style={{
            height: 6 + i * 4,
            background: i <= level ? "#2F9E52" : "#C7DFC2",
          }}
        />
      ))}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span
      className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-sm"
      style={{ background: "#EAF5E7", color: "#4F6B54", border: "1px solid #BFDDBA" }}
    >
      {children}
    </span>
  );
}

function ExerciseCard({ ex, onOpen, onAdd, inWorkout }) {
  return (
    <div
      className="relative rounded-lg p-4 flex flex-col gap-3 cursor-pointer transition-transform hover:-translate-y-0.5"
      style={{
        background: "linear-gradient(155deg, #F5FBF4 0%, #FFFFFF 100%)",
        border: "1px solid #D3E8CE",
      }}
      onClick={() => onOpen(ex)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[10px] tracking-[0.15em] uppercase mb-1" style={{ color: "#2F9E52" }}>
            {ex.category}
          </div>
          <h3 className="text-[15px] font-semibold leading-snug" style={{ color: "#16281B" }}>
            {ex.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ex.muscles.slice(0, 3).map((m) => (
          <Tag key={m}>{m}</Tag>
        ))}
      </div>

      <div className="flex items-center justify-between mt-1">
        <div className="flex items-center gap-2">
          <DifficultyBars level={ex.difficulty} />
          <span className="text-[11px]" style={{ color: "#4C6350" }}>
            {DIFFICULTY_LABEL[ex.difficulty]}
          </span>
        </div>
        <span className="text-[11px]" style={{ color: "#4C6350" }}>{ex.equipment}</span>
      </div>

      <button
        onClick={(e) => { e.stopPropagation(); onAdd(ex); }}
        className="mt-1 flex items-center justify-center gap-1.5 text-[12px] font-medium rounded-md py-2 transition-colors"
        style={{
          background: inWorkout ? "#DCF3E0" : "#2F9E52",
          color: inWorkout ? "#1E8A46" : "#16281B",
        }}
      >
        {inWorkout ? <><Check size={13} /> Added</> : <><Plus size={13} /> Add to workout</>}
      </button>
    </div>
  );
}

function ExerciseDetail({ ex, onClose, onAdd, inWorkout }) {
  if (!ex) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{ background: "rgba(10,11,13,0.72)" }}
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-6"
        style={{ background: "#FFFFFF", border: "1px solid #D3E8CE" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-1">
          <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: "#2F9E52" }}>
            {ex.category} · {ex.equipment}
          </div>
          <button onClick={onClose} style={{ color: "#4C6350" }}>
            <X size={18} />
          </button>
        </div>
        <h2 className="text-[22px] font-bold mb-3" style={{ color: "#16281B" }}>{ex.name}</h2>

        <div className="flex items-center gap-3 mb-4">
          <a
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + " proper form tutorial")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium rounded-md px-4 py-2.5"
            style={{ background: "#E7F2E4", color: "#4F6B54", border: "1px solid #D3E8CE" }}
          >
            <Search size={13} /> Watch a real demo on YouTube
          </a>
        </div>

        <div className="flex items-center gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-2">
            <DifficultyBars level={ex.difficulty} />
            <span className="text-[12px]" style={{ color: "#4C6350" }}>{DIFFICULTY_LABEL[ex.difficulty]}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[12px]" style={{ color: "#4C6350" }}>
            <Layers size={13} /> {ex.sets} sets × {ex.reps}
          </div>
          <div className="flex items-center gap-1.5 text-[12px]" style={{ color: "#4C6350" }}>
            <Clock size={13} /> {ex.rest} rest
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {ex.muscles.map((m) => <Tag key={m}>{m}</Tag>)}
        </div>

        <Section title="How to perform it">
          <ol className="space-y-2">
            {ex.instructions.map((s, i) => (
              <li key={i} className="flex gap-2 text-[13px] leading-relaxed" style={{ color: "#2E4530" }}>
                <span className="shrink-0 font-semibold" style={{ color: "#2F9E52" }}>{i + 1}.</span>
                {s}
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Form cues">
          <ul className="space-y-1.5">
            {ex.cues.map((c, i) => (
              <li key={i} className="flex gap-2 text-[13px] leading-relaxed" style={{ color: "#2E4530" }}>
                <Check size={14} className="shrink-0 mt-0.5" style={{ color: "#1E8A46" }} /> {c}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Common mistakes">
          <ul className="space-y-1.5">
            {ex.mistakes.map((m, i) => (
              <li key={i} className="flex gap-2 text-[13px] leading-relaxed" style={{ color: "#2E4530" }}>
                <X size={14} className="shrink-0 mt-0.5" style={{ color: "#C1432B" }} /> {m}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Alternatives">
          <div className="flex flex-wrap gap-1.5">
            {ex.alternatives.map((a) => <Tag key={a}>{a}</Tag>)}
          </div>
        </Section>

        <button
          onClick={() => onAdd(ex)}
          className="w-full mt-2 flex items-center justify-center gap-2 text-[13px] font-semibold rounded-md py-3"
          style={{
            background: inWorkout ? "#DCF3E0" : "#2F9E52",
            color: inWorkout ? "#1E8A46" : "#16281B",
          }}
        >
          {inWorkout ? <><Check size={15} /> In your workout</> : <><Plus size={15} /> Add to workout</>}
        </button>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-5">
      <div className="text-[11px] tracking-[0.12em] uppercase mb-2" style={{ color: "#4C6350" }}>{title}</div>
      {children}
    </div>
  );
}

function PlateVisual({ count }) {
  return (
    <div className="flex items-center h-16 px-1" style={{ minWidth: 40 }}>
      <div className="flex -space-x-1">
        {Array.from({ length: Math.min(count, 5) }).map((_, i) => (
          <div
            key={i}
            className="rounded-full"
            style={{
              width: 30 + Math.min(count, 5) * 2,
              height: 30 + Math.min(count, 5) * 2,
              background: "radial-gradient(circle at 35% 30%, #B8C0C6, #6E767C 60%, #4A5057 100%)",
              border: "2px solid #BFDDBA",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function BarbellRack({ items }) {
  return (
    <div
      className="rounded-xl p-5 mb-5 overflow-x-auto"
      style={{ background: "linear-gradient(180deg, #E7F3E4, #D9EDD5)", border: "1px solid #D3E8CE" }}
    >
      <div className="text-[11px] tracking-[0.15em] uppercase mb-3" style={{ color: "#4C6350" }}>
        Today's bar — {items.length} exercise{items.length === 1 ? "" : "s"} loaded
      </div>
      <div className="flex items-center">
        <div className="h-2 w-8 rounded-l-full" style={{ background: "#4A5057" }} />
        <div className="h-1.5 flex-1 min-w-[40px]" style={{ background: "#4A5057" }} />
        {items.length === 0 ? (
          <div className="text-[12px] px-4" style={{ color: "#7C8F79" }}>Empty bar — add exercises from the library</div>
        ) : (
          items.map((it) => <PlateVisual key={it.exercise.id} count={it.sets} />)
        )}
        <div className="h-1.5 flex-1 min-w-[20px]" style={{ background: "#4A5057" }} />
        <div className="h-2 w-8 rounded-r-full" style={{ background: "#4A5057" }} />
      </div>
    </div>
  );
}

function WorkoutRow({ item, index, total, onUpdate, onRemove, onMove }) {
  return (
    <div
      className="flex items-center gap-3 rounded-lg p-3"
      style={{ background: "#FFFFFF", border: "1px solid #D6EAD1" }}
    >
      <div className="flex flex-col gap-0.5 shrink-0">
        <button disabled={index === 0} onClick={() => onMove(index, -1)} style={{ color: index === 0 ? "#C7DFC2" : "#4C6350" }}>
          <ArrowUp size={14} />
        </button>
        <button disabled={index === total - 1} onClick={() => onMove(index, 1)} style={{ color: index === total - 1 ? "#C7DFC2" : "#4C6350" }}>
          <ArrowDown size={14} />
        </button>
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-semibold truncate" style={{ color: "#16281B" }}>{item.exercise.name}</div>
        <div className="text-[11px]" style={{ color: "#4C6350" }}>{item.exercise.category} · {item.exercise.equipment}</div>
      </div>

      <NumberStepper label="Sets" value={item.sets} onChange={(v) => onUpdate(index, { sets: v })} min={1} max={10} />
      <div className="w-20">
        <div className="text-[10px] uppercase tracking-wide mb-1" style={{ color: "#7C8F79" }}>Reps</div>
        <input
          value={item.reps}
          onChange={(e) => onUpdate(index, { reps: e.target.value })}
          className="w-full text-[12px] rounded-md px-2 py-1.5 outline-none"
          style={{ background: "#EFF7ED", color: "#16281B", border: "1px solid #D3E8CE" }}
        />
      </div>
      <div className="w-20">
        <div className="text-[10px] uppercase tracking-wide mb-1" style={{ color: "#7C8F79" }}>Rest</div>
        <input
          value={item.rest}
          onChange={(e) => onUpdate(index, { rest: e.target.value })}
          className="w-full text-[12px] rounded-md px-2 py-1.5 outline-none"
          style={{ background: "#EFF7ED", color: "#16281B", border: "1px solid #D3E8CE" }}
        />
      </div>

      <button onClick={() => onRemove(index)} style={{ color: "#6B8069" }}>
        <Trash2 size={15} />
      </button>
    </div>
  );
}

function NumberStepper({ label, value, onChange, min, max }) {
  return (
    <div className="w-16 shrink-0">
      <div className="text-[10px] uppercase tracking-wide mb-1" style={{ color: "#7C8F79" }}>{label}</div>
      <div className="flex items-center rounded-md overflow-hidden" style={{ border: "1px solid #D3E8CE" }}>
        <button
          className="px-1.5 py-1"
          style={{ background: "#EFF7ED", color: "#4C6350" }}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus size={11} />
        </button>
        <div className="flex-1 text-center text-[12px]" style={{ color: "#16281B" }}>{value}</div>
        <button
          className="px-1.5 py-1"
          style={{ background: "#EFF7ED", color: "#4C6350" }}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus size={11} />
        </button>
      </div>
    </div>
  );
}

function PlanCard({ plan, onLoad }) {
  const exs = plan.exerciseIds.map((id) => EXERCISES.find((e) => e.id === id)).filter(Boolean);
  return (
    <div
      className="rounded-lg p-4 flex flex-col gap-3"
      style={{ background: "linear-gradient(155deg, #F5FBF4 0%, #FFFFFF 100%)", border: "1px solid #D3E8CE" }}
    >
      <div>
        <div className="text-[10px] tracking-[0.15em] uppercase mb-1" style={{ color: "#2F9E52" }}>{plan.level}</div>
        <h3 className="text-[15px] font-semibold leading-snug" style={{ color: "#16281B" }}>{plan.name}</h3>
        <div className="text-[12px] mt-0.5" style={{ color: "#4C6350" }}>{plan.focus}</div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {exs.map((e) => <Tag key={e.id}>{e.name}</Tag>)}
      </div>
      <button
        onClick={() => onLoad(plan)}
        className="mt-1 flex items-center justify-center gap-1.5 text-[12px] font-medium rounded-md py-2"
        style={{ background: "#2F9E52", color: "#16281B" }}
      >
        <ClipboardList size={13} /> Load into builder
      </button>
    </div>
  );
}

function ProgramCard({ program, onLoadDay }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div
      className="rounded-lg p-5 flex flex-col gap-3"
      style={{ background: "linear-gradient(155deg, #F5FBF4 0%, #FFFFFF 100%)", border: "1px solid #D3E8CE" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] tracking-[0.15em] uppercase mb-1" style={{ color: "#2F9E52" }}>{program.goal}</div>
          <h3 className="text-[16px] font-semibold leading-snug" style={{ color: "#16281B" }}>{program.name}</h3>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[11px]" style={{ color: "#4F6B54" }}>{program.duration}</div>
          <div className="text-[11px]" style={{ color: "#7C8F79" }}>{program.daysPerWeek}x / week</div>
        </div>
      </div>

      <div className="text-[12px] leading-relaxed" style={{ color: "#4C6350" }}>{program.description}</div>

      <div className="flex items-center gap-2">
        <Tag>{program.level}</Tag>
        <Tag>{program.schedule.length} training day{program.schedule.length === 1 ? "" : "s"} / week logic</Tag>
      </div>

      <button
        onClick={() => setExpanded((e) => !e)}
        className="text-[11px] font-medium uppercase tracking-wide text-left"
        style={{ color: "#4F6B54" }}
      >
        {expanded ? "Hide schedule ▲" : "View schedule ▼"}
      </button>

      {expanded && (
        <div className="flex flex-col gap-2.5 mt-1">
          {program.schedule.map((day, i) => {
            const exs = day.exerciseIds.map((id) => EXERCISES.find((e) => e.id === id)).filter(Boolean);
            return (
              <div key={i} className="rounded-md p-3" style={{ background: "#F3FAF1", border: "1px solid #D6EAD1" }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[12px] font-semibold" style={{ color: "#16281B" }}>{day.day}</div>
                  <button
                    onClick={() => onLoadDay(program, day)}
                    className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wide rounded px-2 py-1"
                    style={{ background: "#2F9E52", color: "#16281B" }}
                  >
                    <ClipboardList size={11} /> Load
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {exs.map((e) => <Tag key={e.id}>{e.name}</Tag>)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- App ---------------------------------- */

function ZincFitnessApp() {
  const [tab, setTab] = useState("library");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [equipment, setEquipment] = useState("All");
  const [muscle, setMuscle] = useState("All");
  const [openExercise, setOpenExercise] = useState(null);
  const [workout, setWorkout] = useState([]);
  const [workoutName, setWorkoutName] = useState("Untitled session");
  const [savedWorkouts, setSavedWorkouts] = useState([]);
  const [toast, setToast] = useState(null);

  const muscleGroups = useMemo(() => {
    const set = new Set();
    EXERCISES.forEach((ex) => ex.muscles.forEach((m) => set.add(m)));
    return Array.from(set).sort();
  }, []);

  const filtered = useMemo(() => {
    return EXERCISES.filter((ex) => {
      const matchesQuery = ex.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "All" || ex.category === category;
      const matchesEquipment = equipment === "All" || ex.equipment === equipment;
      const matchesMuscle = muscle === "All" || ex.muscles.includes(muscle);
      return matchesQuery && matchesCategory && matchesEquipment && matchesMuscle;
    });
  }, [query, category, equipment, muscle]);

  const inWorkoutIds = new Set(workout.map((w) => w.exercise.id));

  function flashToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  }

  function addToWorkout(ex) {
    if (inWorkoutIds.has(ex.id)) return;
    setWorkout((w) => [...w, { exercise: ex, sets: ex.sets, reps: ex.reps, rest: ex.rest }]);
    flashToast(`${ex.name} added to the bar`);
  }

  function updateItem(index, patch) {
    setWorkout((w) => w.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  function removeItem(index) {
    setWorkout((w) => w.filter((_, i) => i !== index));
  }

  function moveItem(index, dir) {
    setWorkout((w) => {
      const next = [...w];
      const target = index + dir;
      if (target < 0 || target >= next.length) return w;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function saveWorkout() {
    if (workout.length === 0) return;
    setSavedWorkouts((s) => [
      { id: Date.now(), name: workoutName, items: workout },
      ...s,
    ]);
    flashToast(`"${workoutName}" saved`);
  }

  function loadPlan(plan) {
    const items = plan.exerciseIds
      .map((id) => EXERCISES.find((e) => e.id === id))
      .filter(Boolean)
      .map((ex) => ({ exercise: ex, sets: ex.sets, reps: ex.reps, rest: ex.rest }));
    setWorkout(items);
    setWorkoutName(plan.name);
    setTab("builder");
    flashToast(`"${plan.name}" loaded onto the bar`);
  }

  function loadProgramDay(program, day) {
    const items = day.exerciseIds
      .map((id) => EXERCISES.find((e) => e.id === id))
      .filter(Boolean)
      .map((ex) => ({ exercise: ex, sets: ex.sets, reps: ex.reps, rest: ex.rest }));
    setWorkout(items);
    setWorkoutName(`${program.name} — ${day.day}`);
    setTab("builder");
    flashToast(`"${day.day}" loaded onto the bar`);
  }

  const totalSets = workout.reduce((sum, w) => sum + Number(w.sets), 0);

  return (
    <div className="min-h-screen w-full" style={{ background: "#EFF7ED", fontFamily: "'Arial Narrow', 'Helvetica Neue', Arial, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
        .zinc-display { font-family: 'Oswald', sans-serif; }
        .zinc-body { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { height: 6px; width: 6px; }
        ::-webkit-scrollbar-thumb { background: #BFDDBA; border-radius: 3px; }

        @keyframes squatBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(9px); } }
        @keyframes hingeTilt { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(28deg); } }
        @keyframes pressArmL { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-9px); } }
        @keyframes pressArmR { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(9px); } }
        @keyframes pullArmL { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(8px); } }
        @keyframes pullArmR { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-8px); } }
        @keyframes foldArm { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-65deg); } }
        @keyframes extendArm { 0%, 100% { transform: rotate(-10deg); } 50% { transform: rotate(30deg); } }
        @keyframes raiseArmL { 0%, 100% { transform: rotate(55deg); } 50% { transform: rotate(-8deg); } }
        @keyframes raiseArmR { 0%, 100% { transform: rotate(-55deg); } 50% { transform: rotate(8deg); } }
        @keyframes corePulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.02); } }
        @keyframes walkBob { 0%, 100% { transform: translate(0,0); } 50% { transform: translate(6px,-3px); } }
        @keyframes jumpBounce { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-14px); } 60% { transform: translateY(-14px); } }
        @keyframes scissorLegL { 0%, 100% { transform: rotate(14deg); } 50% { transform: rotate(-14deg); } }
        @keyframes scissorLegR { 0%, 100% { transform: rotate(-14deg); } 50% { transform: rotate(14deg); } }
        @keyframes swayTorso { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
        @keyframes heelRise { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes legSwingSlow { 0%, 100% { transform: rotate(6deg); } 50% { transform: rotate(-10deg); } }

        [class^="motion-"] svg #upperBody,
        [class^="motion-"] svg #armL,
        [class^="motion-"] svg #armR,
        [class^="motion-"] svg #legL,
        [class^="motion-"] svg #legR,
        [class^="motion-"] svg #figure { transform-box: fill-box; }

        .motion-squat #figure { animation: squatBob 1.6s ease-in-out infinite; }
        .motion-hinge #upperBody { animation: hingeTilt 1.8s ease-in-out infinite; transform-origin: 50% 100%; }
        .motion-press #armL { animation: pressArmL 1.4s ease-in-out infinite; transform-origin: top; }
        .motion-press #armR { animation: pressArmR 1.4s ease-in-out infinite; transform-origin: top; }
        .motion-pull #armL { animation: pullArmL 1.4s ease-in-out infinite; transform-origin: top; }
        .motion-pull #armR { animation: pullArmR 1.4s ease-in-out infinite; transform-origin: top; }
        .motion-curl #armR { animation: foldArm 1.4s ease-in-out infinite; transform-origin: top; }
        .motion-raise #armL { animation: raiseArmL 1.6s ease-in-out infinite; transform-origin: top; }
        .motion-raise #armR { animation: raiseArmR 1.6s ease-in-out infinite; transform-origin: top; }
        .motion-core #figure { animation: corePulse 2.2s ease-in-out infinite; }
        .motion-carry #figure { animation: walkBob 0.9s ease-in-out infinite; }
        .motion-carry #legL { animation: scissorLegL 0.9s ease-in-out infinite; transform-origin: top; }
        .motion-carry #legR { animation: scissorLegR 0.9s ease-in-out infinite; transform-origin: top; }
        .motion-jump #figure { animation: jumpBounce 1.1s ease-in-out infinite; }
        .motion-cardio #legL { animation: scissorLegL 0.55s ease-in-out infinite; transform-origin: top; }
        .motion-cardio #legR { animation: scissorLegR 0.55s ease-in-out infinite; transform-origin: top; }
        .motion-mobility #upperBody { animation: swayTorso 2.4s ease-in-out infinite; transform-origin: 50% 100%; }
        .motion-calf #figure { animation: heelRise 1.1s ease-in-out infinite; }
        .motion-legSwing #legR { animation: legSwingSlow 1.6s ease-in-out infinite; transform-origin: top; }
      `}</style>

      <div className="zinc-body max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        {/* Header */}
        <div className="flex items-center justify-between pt-6 pb-5 flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-md flex items-center justify-center"
              style={{ background: "linear-gradient(155deg,#BFEFC8,#2F9E52)" }}
            >
              <Dumbbell size={18} style={{ color: "#FFFFFF" }} />
            </div>
            <div>
              <div className="zinc-display text-[19px] tracking-wide leading-none" style={{ color: "#16281B" }}>
                ZINC <span style={{ color: "#2F9E52" }}>FITNESS</span>
              </div>
              <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "#7C8F79" }}>Exercise library &amp; builder</div>
            </div>
          </div>

          <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #D3E8CE" }}>
            {["library", "plans", "programs", "builder"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-3 py-2 text-[10.5px] font-medium tracking-wide uppercase transition-colors relative"
                style={{
                  background: tab === t ? "#2F9E52" : "#FFFFFF",
                  color: tab === t ? "#16281B" : "#4C6350",
                }}
              >
                {t === "library" ? "Library" : t === "plans" ? "Sessions" : t === "programs" ? "Programmes" : `Builder${workout.length ? ` · ${workout.length}` : ""}`}
              </button>
            ))}
          </div>
        </div>

        {tab === "library" && (
          <>
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="flex items-center gap-2 rounded-lg px-3 py-2.5 flex-1" style={{ background: "#FFFFFF", border: "1px solid #D3E8CE" }}>
                <Search size={15} style={{ color: "#7C8F79" }} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search exercises..."
                  className="bg-transparent outline-none text-[13px] w-full"
                  style={{ color: "#16281B" }}
                />
              </div>
              <FilterSelect value={muscle} onChange={setMuscle} options={["All", ...muscleGroups]} />
              <FilterSelect value={category} onChange={setCategory} options={["All", ...CATEGORIES]} />
              <FilterSelect value={equipment} onChange={setEquipment} options={["All", ...EQUIPMENT]} />
            </div>

            <div className="text-[11px] mb-3" style={{ color: "#7C8F79" }}>
              {filtered.length} exercise{filtered.length === 1 ? "" : "s"} · {EXERCISES.length} total in the library
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((ex) => (
                <ExerciseCard
                  key={ex.id}
                  ex={ex}
                  onOpen={setOpenExercise}
                  onAdd={addToWorkout}
                  inWorkout={inWorkoutIds.has(ex.id)}
                />
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-16 text-[13px]" style={{ color: "#7C8F79" }}>
                  No exercises match those filters. Try widening your search.
                </div>
              )}
            </div>
          </>
        )}

        {tab === "plans" && (
          <>
            <div className="text-[11px] mb-4" style={{ color: "#7C8F79" }}>
              {PLANS.length} pre-built programmes — load any one straight onto the bar, then tweak sets, reps or rest.
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PLANS.map((plan) => (
                <PlanCard key={plan.id} plan={plan} onLoad={loadPlan} />
              ))}
            </div>
          </>
        )}

        {tab === "programs" && (
          <>
            <div className="text-[11px] mb-4" style={{ color: "#7C8F79" }}>
              {PROGRAMS.length} structured multi-week programmes — expand any one to see the full day-by-day schedule, then load individual days onto the bar as you go.
            </div>
            <div className="grid grid-cols-1 gap-4">
              {PROGRAMS.map((program) => (
                <ProgramCard key={program.id} program={program} onLoadDay={loadProgramDay} />
              ))}
            </div>
          </>
        )}

        {tab === "builder" && (
          <>
            <div className="flex items-center gap-3 mb-4">
              <input
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
                className="zinc-display text-[18px] bg-transparent outline-none flex-1 tracking-wide"
                style={{ color: "#16281B", borderBottom: "1px solid #D3E8CE", paddingBottom: 4 }}
              />
              <button
                onClick={saveWorkout}
                disabled={workout.length === 0}
                className="flex items-center gap-1.5 text-[12px] font-medium rounded-md px-3.5 py-2.5 shrink-0"
                style={{
                  background: workout.length === 0 ? "#E7F2E4" : "#2F9E52",
                  color: workout.length === 0 ? "#7C8F79" : "#16281B",
                }}
              >
                <Save size={14} /> Save workout
              </button>
            </div>

            <BarbellRack items={workout} />

            {workout.length > 0 && (
              <div className="flex items-center gap-4 mb-4 text-[12px]" style={{ color: "#4C6350" }}>
                <span className="flex items-center gap-1.5"><Flame size={13} style={{ color: "#2F9E52" }} /> {workout.length} exercises</span>
                <span>{totalSets} total sets</span>
              </div>
            )}

            <div className="flex flex-col gap-2.5 mb-8">
              {workout.map((item, i) => (
                <WorkoutRow
                  key={item.exercise.id}
                  item={item}
                  index={i}
                  total={workout.length}
                  onUpdate={updateItem}
                  onRemove={removeItem}
                  onMove={moveItem}
                />
              ))}
              {workout.length === 0 && (
                <div
                  className="text-center py-14 text-[13px] rounded-lg"
                  style={{ color: "#7C8F79", background: "#F3FAF1", border: "1px dashed #D3E8CE" }}
                >
                  Nothing loaded yet — add exercises from the Library, or load a Plan.
                </div>
              )}
            </div>

            {savedWorkouts.length > 0 && (
              <>
                <div className="text-[11px] tracking-[0.15em] uppercase mb-3" style={{ color: "#4C6350" }}>Saved sessions</div>
                <div className="flex flex-col gap-2">
                  {savedWorkouts.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between rounded-lg px-4 py-3"
                      style={{ background: "#FFFFFF", border: "1px solid #D6EAD1" }}
                    >
                      <div>
                        <div className="text-[13px] font-medium" style={{ color: "#16281B" }}>{s.name}</div>
                        <div className="text-[11px]" style={{ color: "#7C8F79" }}>{s.items.length} exercises</div>
                      </div>
                      <button
                        onClick={() => { setWorkout(s.items); setWorkoutName(s.name); }}
                        className="text-[11px] font-medium uppercase tracking-wide px-3 py-1.5 rounded-md"
                        style={{ background: "#E7F2E4", color: "#4F6B54" }}
                      >
                        Load
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {openExercise && (
        <ExerciseDetail
          ex={openExercise}
          onClose={() => setOpenExercise(null)}
          onAdd={addToWorkout}
          inWorkout={inWorkoutIds.has(openExercise.id)}
        />
      )}

      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-lg text-[12px] font-medium z-50"
          style={{ background: "#1F3A28", color: "#FFFFFF" }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function FilterSelect({ value, onChange, options }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none text-[12px] rounded-lg pl-3 pr-8 py-2.5 outline-none w-full sm:w-40"
        style={{ background: "#FFFFFF", color: "#2E4530", border: "1px solid #D3E8CE" }}
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#7C8F79" }} />
    </div>
  );
}

/* ---------------------------------- PIN lock screen ---------------------------------- */

const APP_PIN = "5717";
const PIN_STORAGE_KEY = "zinc-fitness-unlocked";

function PinGate({ onUnlock }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (pin === APP_PIN) {
      localStorage.setItem(PIN_STORAGE_KEY, "true");
      onUnlock();
    } else {
      setError(true);
      setPin("");
    }
  }

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4"
      style={{ background: "#EFF7ED", fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&family=Inter:wght@400;500;600&display=swap');
        @keyframes pinShake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
        .pin-shake { animation: pinShake 0.3s ease-in-out; }
      `}</style>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl p-8 flex flex-col items-center gap-5"
        style={{ background: "#FFFFFF", border: "1px solid #D3E8CE" }}
      >
        <div
          className="w-12 h-12 rounded-md flex items-center justify-center"
          style={{ background: "linear-gradient(155deg,#BFEFC8,#2F9E52)" }}
        >
          <Dumbbell size={22} style={{ color: "#FFFFFF" }} />
        </div>

        <div className="text-center">
          <div style={{ fontFamily: "'Oswald', sans-serif" }} className="text-[20px] tracking-wide" >
            <span style={{ color: "#16281B" }}>ZINC</span> <span style={{ color: "#2F9E52" }}>FITNESS</span>
          </div>
          <div className="text-[12px] mt-1" style={{ color: "#7C8F79" }}>Enter your PIN to continue</div>
        </div>

        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          autoFocus
          value={pin}
          onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setError(false); }}
          className={`w-full text-center text-[24px] tracking-[0.5em] rounded-lg py-3 outline-none ${error ? "pin-shake" : ""}`}
          style={{
            background: "#EFF7ED",
            color: "#16281B",
            border: `1px solid ${error ? "#C1432B" : "#D3E8CE"}`,
          }}
          placeholder="····"
        />

        {error && (
          <div className="text-[12px] -mt-3" style={{ color: "#C1432B" }}>Incorrect PIN — try again</div>
        )}

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 text-[13px] font-semibold rounded-md py-3"
          style={{ background: "#2F9E52", color: "#FFFFFF" }}
        >
          <Lock size={14} /> Unlock
        </button>
      </form>
    </div>
  );
}

export default function App() {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return localStorage.getItem(PIN_STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  if (!unlocked) {
    return <PinGate onUnlock={() => setUnlocked(true)} />;
  }

  return <ZincFitnessApp />;
}
