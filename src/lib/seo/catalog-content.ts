import type { Locale } from "@/i18n/config";

export interface ExerciseGuide {
  slug: string;
  muscleGroup: { en: string; ar: string };
  equipment: { en: string; ar: string };
  movementPattern: { en: string; ar: string };
  name: { en: string; ar: string };
  summary: { en: string; ar: string };
  cues: { en: string[]; ar: string[] };
  muscles: { en: string[]; ar: string[] };
}

export interface ProgramGuide {
  slug: string;
  daysPerWeek: number;
  goal: { en: string; ar: string };
  name: { en: string; ar: string };
  summary: { en: string; ar: string };
  splitDays: { en: string[]; ar: string[] };
}

export const EXERCISE_GUIDES: ExerciseGuide[] = [
  {
    slug: "barbell-bench-press",
    muscleGroup: { en: "Chest", ar: "الصدر" },
    equipment: { en: "Barbell", ar: "البار" },
    movementPattern: { en: "Horizontal Push", ar: "دفع أفقي" },
    name: { en: "Barbell Bench Press", ar: "ضغط الصدر بالبار" },
    summary: {
      en: "Primary horizontal press for building upper-body pressing strength, triceps lockout power, and pectoral hypertrophy.",
      ar: "تمرين الدفع الأفقي الأساسي لبناء قوة الجزء العلوي وتضخيم عضلات الصدر والترايسبس.",
    },
    cues: {
      en: [
        "Set shoulder blades back and down into the bench with feet planted firmly.",
        "Lower the bar under control to the mid-sternum with elbows at roughly 45 degrees.",
        "Drive evenly through the chest and triceps while keeping hips anchored.",
      ],
      ar: [
        "ثبّت لوحي الكتف للخلف وللأسفل على المقعد مع تثبيت القدمين على الأرض.",
        "أنزل البار بتحكم نحو منتصف الصدر بزاوية مرفق قريبة من ٤٥ درجة.",
        "ادفع بثبات عبر عضلات الصدر والترايسبس مع الحفاظ على ثبات الحوض.",
      ],
    },
    muscles: {
      en: ["Chest", "Front Delts", "Triceps"],
      ar: ["الصدر", "الكتف الأمامي", "الترايسبس"],
    },
  },
  {
    slug: "barbell-back-squat",
    muscleGroup: { en: "Quads", ar: "الأرجل الأمامية" },
    equipment: { en: "Barbell", ar: "البار" },
    movementPattern: { en: "Squat", ar: "سكوات" },
    name: { en: "Barbell Back Squat", ar: "السكوات الخلفي بالبار" },
    summary: {
      en: "Foundational lower-body compound lift targeting quadriceps, glutes, adductors, and spinal bracing.",
      ar: "التمرين المركب الأساسي للجزء السفلي لتقوية الفخذ الأمامي والمؤخرة وثبات الجذع.",
    },
    cues: {
      en: [
        "Brace 360 degrees around the waist before unlocking hips and knees together.",
        "Track knees smoothly over the mid-foot to parallel depth or below.",
        "Drive out of the bottom maintaining torso angle until full hip extension.",
      ],
      ar: [
        "شد عضلات الجذع قبل ثني الورك والركبتين معاً.",
        "وجه الركبتين بمحاذاة منتصف القدم وصولاً لعمق مناسب.",
        "ادفع للأعلى مع الحفاظ على ثبات زاوية الظهر حتى الامتداد الكامل.",
      ],
    },
    muscles: {
      en: ["Quadriceps", "Glutes", "Adductors", "Abs"],
      ar: ["الفخذ الأمامي", "الأرداف", "العضلات الضامة", "البطن"],
    },
  },
  {
    slug: "romanian-deadlift",
    muscleGroup: { en: "Hamstrings", ar: "الأرجل الخلفية" },
    equipment: { en: "Barbell", ar: "البار" },
    movementPattern: { en: "Hip Hinge", ar: "انثناء الورك" },
    name: { en: "Romanian Deadlift", ar: "الرفعة الرومانية بالبار" },
    summary: {
      en: "Controlled hip-hinge overload for hamstring hypertrophy, glute strength, and posterior-chain durability.",
      ar: "تمرين انثناء الورك المتحكم لتقوية وتضخيم الفخذ الخلفي والأرداف وأسفل الظهر.",
    },
    cues: {
      en: [
        "Keep a soft knee bend and push the hips straight back rather than squatting.",
        "Slide the bar close to the thighs until a deep hamstring stretch is felt.",
        "Squeeze glutes forward to return to standing with a neutral spine.",
      ],
      ar: [
        "حافظ على انثناء طفيف بالركبة وادفع الورك للخلف مع استقامة الظهر.",
        "مرّر البار ملاصقاً للفخذين حتى تشعر بتمدد واضح في الخلفيات.",
        "اضغط عضلات الأرداف للأمام للعودة لوضع الوقوف بظهر مستقيم.",
      ],
    },
    muscles: {
      en: ["Hamstrings", "Glutes", "Lower Back"],
      ar: ["الفخذ الخلفي", "الأرداف", "أسفل الظهر"],
    },
  },
  {
    slug: "weighted-pull-up",
    muscleGroup: { en: "Back", ar: "الظهر" },
    equipment: { en: "Bodyweight", ar: "وزن الجسم / إضافي" },
    movementPattern: { en: "Vertical Pull", ar: "سحب رأسي" },
    name: { en: "Pull-Up", ar: "تمرين العقلة" },
    summary: {
      en: "Classic vertical pull developing lat width, mid-back thickness, biceps strength, and grip endurance.",
      ar: "تمرين السحب الرأسي الكلاسيكي لتعريض عضلات الظهر وتقوية البايسبس والقبضة.",
    },
    cues: {
      en: [
        "Start from a full dead hang with depressed shoulder blades.",
        "Drive elbows toward the ribcage until the chin clears the bar cleanly.",
        "Lower under control for a full stretch before the next repetition.",
      ],
      ar: [
        "ابدأ من التمدد الكامل مع خفض لوحي الكتف للأسفل.",
        "اسحب المرفقين نحو الجانبين حتى يتجاوز الذقن مستوى البار.",
        "انزل ببطء وتحكم للوصول لتمدد كامل قبل التكرار التالي.",
      ],
    },
    muscles: {
      en: ["Lats", "Upper Back", "Biceps", "Forearms"],
      ar: ["اللاتس", "أعلى الظهر", "البايسبس", "الساعد"],
    },
  },
  {
    slug: "overhead-barbell-press",
    muscleGroup: { en: "Shoulders", ar: "الأكتاف" },
    equipment: { en: "Barbell", ar: "البار" },
    movementPattern: { en: "Vertical Push", ar: "دفع رأسي" },
    name: { en: "Overhead Barbell Press", ar: "الضغط العلوي بالبار" },
    summary: {
      en: "Strict standing shoulder press that builds anterior and lateral deltoid mass alongside core stability.",
      ar: "تمرين الضغط العلوي وقوفاً لبناء الكتف الأمامي والجانبي وتعزيز ثبات الجذع.",
    },
    cues: {
      en: [
        "Grip slightly outside shoulder width and stack forearms vertically under the bar.",
        "Brace glutes and abs tight so the ribcage stays stacked over the pelvis.",
        "Press straight overhead and bring the head slightly through at lockout.",
      ],
      ar: [
        "أمسك البار بأعرض قليلاً من الكتف مع تعامد الساعدين أسفله.",
        "شد عضلات الجذع والأرداف لمنع تقوس أسفل الظهر.",
        "ادفع البار للأعلى مباشرة مع تثبيت الكتفين في نهاية الحركة.",
      ],
    },
    muscles: {
      en: ["Front Delts", "Side Delts", "Triceps"],
      ar: ["الكتف الأمامي", "الكتف الجانبي", "الترايسبس"],
    },
  },
  {
    slug: "lat-pulldown",
    muscleGroup: { en: "Back", ar: "الظهر" },
    equipment: { en: "Cable", ar: "كيبل" },
    movementPattern: { en: "Vertical Pull", ar: "سحب رأسي" },
    name: { en: "Lat Pulldown", ar: "سحب الكيبل للظهر" },
    summary: {
      en: "Scalable cable vertical pull for isolating the latissimus dorsi with consistent tension.",
      ar: "تمرين سحب بالكيبل بشد مستمر لاستهداف عضلات اللاتس والظهر العلوي بدقة.",
    },
    cues: {
      en: [
        "Secure thighs under the pad and lean slightly back without swinging.",
        "Initiate by pulling shoulders down and driving elbows toward hips.",
        "Control the eccentric return until arms are fully extended overhead.",
      ],
      ar: [
        "ثبّت الفخذين أسفل المسند مع ميل طفيف للخلف دون تأرجح.",
        "ابدأ بخفض الكتفين وسحب المرفقين للأسفل نحو الخصر.",
        "تحكم في صعود الوزن للأعلى حتى الامتداد الكامل للذراعين.",
      ],
    },
    muscles: {
      en: ["Lats", "Upper Back", "Biceps"],
      ar: ["اللاتس", "أعلى الظهر", "البايسبس"],
    },
  },
];

export const PROGRAM_GUIDES: ProgramGuide[] = [
  {
    slug: "push-pull-legs-3",
    daysPerWeek: 3,
    goal: { en: "Balanced Strength & Hypertrophy", ar: "القوة والبناء العضلي المتوازن" },
    name: { en: "Push / Pull / Legs (3-Day)", ar: "دفع / سحب / أرجل (٣ أيام)" },
    summary: {
      en: "Three focused sessions dividing pushing, pulling, and lower-body movement patterns for sustainable weekly recovery.",
      ar: "ثلاث حصص أسبوعية مقسمة بين الدفع والسحب والأرجل لتحقيق أفضل استشفاء واستمرارية.",
    },
    splitDays: {
      en: [
        "Day 1 — Push: Bench Press, Overhead Press, Incline Dumbbell Press, Triceps",
        "Day 2 — Pull: Pull-Ups, Barbell Row, Lat Pulldown, Rear Delts, Curls",
        "Day 3 — Legs: Back Squat, Romanian Deadlift, Leg Press, Standing Calves",
      ],
      ar: [
        "اليوم ١ — الدفع: ضغط صدر بالبار، ضغط علوي، ضغط مائل، ترايسبس",
        "اليوم ٢ — السحب: عقلة، تجديف بالبار، سحب كيبل، كتف خلفي، بايسبس",
        "اليوم ٣ — الأرجل: سكوات، رفعة رومانية، دفع أرجل، سمانة",
      ],
    },
  },
  {
    slug: "upper-lower-4",
    daysPerWeek: 4,
    goal: { en: "Hypertrophy & Twice-Weekly Frequency", ar: "التضخيم بتكرار مرتين أسبوعياً" },
    name: { en: "Upper / Lower Split (4-Day)", ar: "علوي / سفلي (٤ أيام)" },
    summary: {
      en: "Hit every major muscle group twice per week with high set quality and clear progressive overload targets.",
      ar: "تمرين كل مجموعة عضلية مرتين أسبوعياً مع جودة مجموعات عالية وتدرج واضح في الأوزان.",
    },
    splitDays: {
      en: [
        "Day 1 — Upper Strength: Bench Press, Weighted Row, Overhead Press, Curls",
        "Day 2 — Lower Strength: Back Squat, Romanian Deadlift, Walking Lunge, Abs",
        "Day 3 — Upper Hypertrophy: Incline Press, Lat Pulldown, Lateral Raise, Triceps",
        "Day 4 — Lower Hypertrophy: Hack Squat, Seated Leg Curl, Hip Thrust, Calves",
      ],
      ar: [
        "اليوم ١ — علوي قوة: ضغط صدر، تجديف، ضغط كتف، بايسبس",
        "اليوم ٢ — سفلي قوة: سكوات، رفعة رومانية، لانجز، بطن",
        "اليوم ٣ — علوي تضخيم: ضغط عالي، سحب كيبل، رفرفة جانبي، ترايسبس",
        "اليوم ٤ — سفلي تضخيم: هاك سكوات، ثني أرجل، هيب ثرست، سمانة",
      ],
    },
  },
  {
    slug: "full-body-strength-3",
    daysPerWeek: 3,
    goal: { en: "Beginner to Intermediate Strength", ar: "تأسيس القوة للمبتدئين والمتوسطين" },
    name: { en: "Full-Body Foundations (3-Day)", ar: "تمرين الجسم كامل (٣ أيام)" },
    summary: {
      en: "High-return compound movements three non-consecutive days a week to master technique and double-progression.",
      ar: "تمارين مركبة عالية الكفاءة ثلاثة أيام أسبوعياً لإتقان الأداء والتدرج المنتظم.",
    },
    splitDays: {
      en: [
        "Session A: Back Squat, Bench Press, Barbell Row, Plank",
        "Session B: Romanian Deadlift, Overhead Press, Lat Pulldown, Calf Raise",
        "Session C: Goblet Squat, Incline Press, Seated Cable Row, Dumbbell Curl",
      ],
      ar: [
        "الحصة أ: سكوات، ضغط صدر بالبار، تجديف بالبار، بلانك",
        "الحصة ب: رفعة رومانية، ضغط كتف علوي، سحب كيبل، سمانة",
        "الحصة ج: جوبلت سكوات، ضغط صدر مائل، تجديف جالس، بايسبس",
      ],
    },
  },
  {
    slug: "hypertrophy-split-5",
    daysPerWeek: 5,
    goal: { en: "High-Volume Muscle Growth", ar: "حجم تدريبي عالي للتضخيم العضلي" },
    name: { en: "5-Day Muscle Specialization", ar: "تقسيم ٥ أيام للتخصص العضلي" },
    summary: {
      en: "Combines Upper/Lower and Push/Pull/Legs days to distribute high weekly volume without marathon sessions.",
      ar: "يجمع بين العلوي/السفلي والدفع/السحب/الأرجل لتوزيع الحجم الأسبوعي بدون إرهاق مفرط.",
    },
    splitDays: {
      en: [
        "Day 1 — Upper Focus",
        "Day 2 — Lower Quads Bias",
        "Day 3 — Push Hypertrophy",
        "Day 4 — Pull Hypertrophy",
        "Day 5 — Lower Posterior Chain",
      ],
      ar: [
        "اليوم ١ — تركيز علوي",
        "اليوم ٢ — أرجل أمامية",
        "اليوم ٣ — دفع تضخيم",
        "اليوم ٤ — سحب تضخيم",
        "اليوم ٥ — سلسلة خلفية",
      ],
    },
  },
];

export function normalizeContentLocale(locale: string): "en" | "ar" {
  return locale === "ar" ? "ar" : "en";
}

export function findExerciseBySlug(slug: string): ExerciseGuide | undefined {
  return EXERCISE_GUIDES.find((item) => item.slug === slug);
}

export function findProgramBySlug(slug: string): ProgramGuide | undefined {
  return PROGRAM_GUIDES.find((item) => item.slug === slug);
}
