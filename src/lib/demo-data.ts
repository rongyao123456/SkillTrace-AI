import type {
  CurriculumStandard,
  KnowledgePoint,
  LearningFeedback,
  PracticeSession,
  Project,
  QualityReview,
  Question,
  QuestionOption,
  QuestionSet,
  QuestionType,
  SourceDocument,
} from "@/lib/types";

export const demoProject: Project = {
  id: "project-cooking-01",
  name: "Fundamentals of Chinese Cooking",
  nameZh: "中式烹调基础知识",
  description: "A source-grounded assessment project for foundational knife skills and ingredient preparation.",
  sourceDocumentIds: ["doc-textbook-01", "doc-curriculum-01"],
  curriculumStandardIds: ["cs-01", "cs-02", "cs-03", "cs-04", "cs-05"],
  updatedAt: "2026-07-18T09:30:00+08:00",
  status: "ready",
};

export const curriculumStandards: CurriculumStandard[] = [
  { id: "cs-01", projectId: demoProject.id, code: "COOK-1.1", title: "Knife-method terminology", description: "Identify and explain foundational straight-blade methods.", level: "understand" },
  { id: "cs-02", projectId: demoProject.id, code: "COOK-1.2", title: "Safe knife operation", description: "Apply stable posture, hand position and blade-control requirements.", level: "apply" },
  { id: "cs-03", projectId: demoProject.id, code: "COOK-1.3", title: "Cutting outcomes", description: "Select cutting methods for required ingredient forms.", level: "apply" },
  { id: "cs-04", projectId: demoProject.id, code: "COOK-2.1", title: "Ingredient pre-processing", description: "Explain quality, hygiene and yield principles in initial processing.", level: "understand" },
  { id: "cs-05", projectId: demoProject.id, code: "COOK-2.2", title: "Procedure planning", description: "Sequence preparation work to reduce contamination and waste.", level: "apply" },
];

export const sourceDocuments: SourceDocument[] = [
  {
    id: "doc-textbook-01",
    projectId: demoProject.id,
    title: "SkillTrace Original Teaching Notes: Chinese Cooking Foundations",
    type: "textbook",
    author: "SkillTrace AI Demo Team",
    copyrightNote: "Original short-form demonstration material written for this project; not copied from a published textbook.",
    sections: [
      { id: "sec-01", chapter: "1.1 Straight-blade methods", page: 12, text: "A straight-blade method keeps the blade face broadly vertical to the work surface while force travels mainly downward. It is a family of actions rather than one single cut.", keywords: ["straight blade", "vertical", "downward force"], curriculumStandardIds: ["cs-01"] },
      { id: "sec-02", chapter: "1.1 Straight-blade methods", page: 13, text: "Reliable straight-blade work requires a stable board, a secure guide hand, an appropriate grip, and even control of force. The guide fingertips curl inward and the blade remains clear of them.", keywords: ["stable board", "guide hand", "even force", "safety"], curriculumStandardIds: ["cs-02"] },
      { id: "sec-03", chapter: "1.2 Cutting", page: 14, text: "Cutting divides an ingredient with repeated downward strokes. Regular spacing supports pieces of consistent width, which helps them cook at a similar rate.", keywords: ["cutting", "spacing", "consistent width"], curriculumStandardIds: ["cs-03"] },
      { id: "sec-04", chapter: "1.3 Slicing", page: 15, text: "Slicing produces broad, relatively thin pieces. The cook controls thickness through the guide hand and the distance advanced between strokes.", keywords: ["slicing", "thin pieces", "thickness"], curriculumStandardIds: ["cs-03"] },
      { id: "sec-05", chapter: "1.4 Chopping", page: 16, text: "Chopping uses a stronger vertical action to separate firm or jointed ingredients. The ingredient must be stable, the target point clear, and repeated uncontrolled blows avoided.", keywords: ["chopping", "firm ingredient", "target point"], curriculumStandardIds: ["cs-02", "cs-03"] },
      { id: "sec-06", chapter: "2.1 Initial processing principles", page: 22, text: "Initial processing should protect food safety, preserve usable yield, retain suitable quality, and prepare ingredients for the next cooking step. Remove only material that is unsafe or unsuitable for the dish.", keywords: ["food safety", "yield", "quality"], curriculumStandardIds: ["cs-04"] },
      { id: "sec-07", chapter: "2.1 Initial processing principles", page: 23, text: "Separate raw and ready-to-eat items, use clean tools, and work in an order that limits cross-contamination. Cleaning does not replace separation.", keywords: ["separation", "clean tools", "cross-contamination"], curriculumStandardIds: ["cs-05"] },
      { id: "sec-08", chapter: "2.2 Efficient preparation", page: 24, text: "Plan the required final shape before trimming. Standardized pieces improve cooking consistency; excessive trimming reduces usable yield without improving safety.", keywords: ["planning", "standardization", "yield"], curriculumStandardIds: ["cs-04", "cs-05"] },
    ],
  },
  {
    id: "doc-curriculum-01",
    projectId: demoProject.id,
    title: "SkillTrace Demonstration Curriculum Standard",
    type: "curriculum",
    author: "SkillTrace AI Demo Team",
    copyrightNote: "Original demonstration curriculum written for this project.",
    sections: curriculumStandards.map((standard, index) => ({
      id: `curr-sec-${index + 1}`,
      chapter: standard.code,
      page: index + 2,
      text: standard.description,
      keywords: standard.title.toLowerCase().split(" "),
      curriculumStandardIds: [standard.id],
    })),
  },
];

export const knowledgePoints: KnowledgePoint[] = [
  ["KU-01", "Definition of straight-blade methods", "直刀法的概念", "sec-01", "cs-01", "A family of vertical blade actions can be mistaken for one specific cut."],
  ["KU-02", "Blade orientation", "直刀法的刀面方向", "sec-01", "cs-01", "Broadly vertical does not mean the knife can never move slightly forward."],
  ["KU-03", "Stable board and grip", "直刀法的稳定要求", "sec-02", "cs-02", "Grip control and board stability are separate requirements."],
  ["KU-04", "Guide-hand safety", "直刀法的持料手要求", "sec-02", "cs-02", "A curled guide hand reduces risk but does not replace blade awareness."],
  ["KU-05", "Cutting method", "切法", "sec-03", "cs-03", "Cutting emphasizes repeated downward division, not thin broad output."],
  ["KU-06", "Consistent cutting width", "切法的规格控制", "sec-03", "cs-03", "Equal width supports even cooking; it does not guarantee identical weight."],
  ["KU-07", "Slicing method", "片法", "sec-04", "cs-03", "Slicing is identified by broad, relatively thin output."],
  ["KU-08", "Chopping method", "剁法", "sec-05", "cs-03", "Stronger force is controlled and targeted, not repeated uncontrolled striking."],
  ["KU-09", "Initial processing principles", "原料初加工的基本原则", "sec-06", "cs-04", "Maximum trimming is not the same as maximum food safety."],
  ["KU-10", "Cross-contamination control", "防止交叉污染", "sec-07", "cs-05", "Cleaning tools does not remove the need to separate raw and ready-to-eat items."],
].map(([code, name, nameZh, sectionId, curriculumStandardId, confusionPoint], index) => {
  const section = sourceDocuments[0].sections.find((item) => item.id === sectionId)!;
  return {
    id: `kp-${String(index + 1).padStart(2, "0")}`,
    code,
    name,
    nameZh,
    sourceDocumentId: sourceDocuments[0].id,
    sourceSectionId: sectionId,
    chapter: section.chapter,
    page: section.page,
    sourceQuote: section.text,
    curriculumStandardId,
    keywords: section.keywords,
    confusionPoint,
    reviewStatus: index === 7 ? "needs_attention" : "passed",
  } satisfies KnowledgePoint;
});

const allDimensions: QualityReview["dimensions"][number]["dimension"][] = [
  "Source Evidence", "Answer Consistency", "Ambiguity", "Duplicate Detection", "Distractor Quality", "Curriculum Alignment", "Format Validation",
];

function review(status: QualityReview["overallStatus"] = "passed", reason?: string): QualityReview {
  return {
    overallStatus: status,
    score: status === "passed" ? 96 : status === "needs_attention" ? 78 : 34,
    reviewedAt: "2026-07-18T10:10:00+08:00",
    blockingReason: reason,
    dimensions: allDimensions.map((dimension) => ({
      dimension,
      status: status === "rejected" && dimension === "Source Evidence" ? "rejected" : status === "needs_attention" && dimension === "Distractor Quality" ? "needs_attention" : "passed",
      note: status === "rejected" && dimension === "Source Evidence" ? reason! : status === "needs_attention" && dimension === "Distractor Quality" ? "One distractor could be more plausible." : `${dimension} check passed.`,
    })),
  };
}

type QuestionSeed = {
  stem: string;
  type: QuestionType;
  kp: number;
  choices: string[];
  correct: number[];
  explanation: string;
  status?: QualityReview["overallStatus"];
  reason?: string;
  set?: "set-01" | "set-02" | "set-extra";
};

const seeds: QuestionSeed[] = [
  { stem: "Which statement best defines a straight-blade method?", type: "single", kp: 0, choices: ["The blade face stays broadly vertical while force travels mainly downward.", "The blade always moves horizontally.", "Only one exact cutting action qualifies.", "The blade must never contact a board."], correct: [0], explanation: "The source defines both the blade orientation and the main direction of force." },
  { stem: "What does the source say a straight-blade method represents?", type: "single", kp: 0, choices: ["A family of actions", "One named recipe", "A sharpening process", "A storage rule"], correct: [0], explanation: "It is explicitly described as a family of actions rather than one single cut." },
  { stem: "Which blade position matches the source description?", type: "single", kp: 1, choices: ["Broadly vertical to the work surface", "Flat on the work surface", "Pointing toward the guide hand", "Always tilted at 45 degrees"], correct: [0], explanation: "The source uses the phrase broadly vertical to the work surface." },
  { stem: "Which action is a stated basic requirement for reliable straight-blade work?", type: "single", kp: 2, choices: ["Use a stable board", "Use the heaviest knife available", "Wet the handle", "Change hands every stroke"], correct: [0], explanation: "Board stability is explicitly listed as a reliability requirement." },
  { stem: "How should the guide fingertips be positioned?", type: "single", kp: 3, choices: ["Curled inward", "Spread flat beside the blade", "Under the ingredient", "Pointed toward the blade"], correct: [0], explanation: "The source explicitly instructs the cook to curl the guide fingertips inward." },
  { stem: "Which requirements are explicitly listed for straight-blade work?", type: "multiple", kp: 2, choices: ["Stable board", "Secure guide hand", "Even control of force", "Decorative plating"], correct: [0, 1, 2], explanation: "The first three are named in the source; plating is not." },
  { stem: "Which statements about guide-hand safety are supported?", type: "multiple", kp: 3, choices: ["Fingertips curl inward.", "The blade remains clear of fingertips.", "The hand should be hidden under the ingredient.", "Blade awareness remains necessary."], correct: [0, 1], explanation: "The evidence directly supports curled fingertips and keeping the blade clear." },
  { stem: "Which features belong to the straight-blade concept?", type: "multiple", kp: 0, choices: ["Broadly vertical blade face", "Mainly downward force", "A family of actions", "Mandatory horizontal sawing"], correct: [0, 1, 2], explanation: "All three positive features appear in the definition; horizontal sawing does not." },
  { stem: "A straight-blade method is only one single cut.", type: "true_false", kp: 0, choices: ["True", "False"], correct: [1], explanation: "False. The source explicitly calls it a family of actions." },
  { stem: "The source requires even control of force for reliable straight-blade work.", type: "true_false", kp: 2, choices: ["True", "False"], correct: [0], explanation: "True. Even force control is one of the listed basic requirements." },

  { stem: "What is the main outcome associated with cutting in the source?", type: "single", kp: 4, choices: ["Dividing ingredients with repeated downward strokes", "Producing only broad thin pieces", "Separating joints with uncontrolled blows", "Removing all outer material"], correct: [0], explanation: "The source defines cutting through repeated downward strokes." , set: "set-02"},
  { stem: "Why is regular spacing useful when cutting?", type: "single", kp: 5, choices: ["It supports consistent width and similar cooking rates.", "It guarantees identical weight.", "It removes the need for heat control.", "It sharpens the blade."], correct: [0], explanation: "Regular spacing supports consistent width, which helps pieces cook similarly.", set: "set-02" },
  { stem: "Which output best indicates slicing?", type: "single", kp: 6, choices: ["Broad, relatively thin pieces", "Only cubes", "Powder", "Untrimmed whole ingredients"], correct: [0], explanation: "Broad and relatively thin pieces are the stated slicing outcome.", set: "set-02" },
  { stem: "Which action best fits chopping?", type: "single", kp: 7, choices: ["A controlled stronger vertical action on a clear target", "Repeated uncontrolled blows", "Light horizontal scraping", "Soaking the ingredient"], correct: [0], explanation: "Chopping uses stronger but controlled vertical action with a clear target.", status: "needs_attention", set: "set-02" },
  { stem: "Which priority belongs to initial processing?", type: "single", kp: 8, choices: ["Preserve usable yield while protecting safety", "Remove as much as possible", "Maximize decorative waste", "Ignore the next cooking step"], correct: [0], explanation: "Safety, usable yield, quality and preparation for the next step are explicit priorities.", set: "set-02" },
  { stem: "Which outcomes are supported by consistent cutting width?", type: "multiple", kp: 5, choices: ["More similar cooking rates", "More consistent piece width", "Guaranteed identical mass", "Improved standardization"], correct: [0, 1], explanation: "The text supports width consistency and similar cooking rates, not identical mass.", set: "set-02" },
  { stem: "Which controls reduce cross-contamination according to the material?", type: "multiple", kp: 9, choices: ["Separate raw and ready-to-eat items", "Use clean tools", "Plan the work order", "Rely on cleaning alone"], correct: [0, 1, 2], explanation: "Separation, clean tools and work order are supported; cleaning alone is explicitly insufficient.", set: "set-02" },
  { stem: "Which principles guide initial processing?", type: "multiple", kp: 8, choices: ["Protect food safety", "Preserve usable yield", "Retain suitable quality", "Remove every edible part"], correct: [0, 1, 2], explanation: "The first three principles are stated directly.", set: "set-02" },
  { stem: "Slicing thickness can be controlled by the guide hand and distance advanced.", type: "true_false", kp: 6, choices: ["True", "False"], correct: [0], explanation: "True. Both controls are explicitly named.", set: "set-02" },
  { stem: "Cleaning tools means raw and ready-to-eat items no longer need separation.", type: "true_false", kp: 9, choices: ["True", "False"], correct: [1], explanation: "False. The source states that cleaning does not replace separation.", set: "set-02" },

  { stem: "What exact temperature must every ingredient reach before straight-blade cutting?", type: "single", kp: 0, choices: ["4°C", "20°C", "60°C", "The source does not specify a temperature"], correct: [0], explanation: "A precise temperature is claimed as required.", status: "rejected", reason: "The answer introduces information that is not explicitly supported by the source material.", set: "set-extra" },
  { stem: "Which condition should be checked before chopping a firm ingredient?", type: "single", kp: 7, choices: ["The ingredient is stable.", "The board is decorative.", "The room is silent.", "The knife has a colored handle."], correct: [0], explanation: "The source explicitly requires the ingredient to be stable.", set: "set-extra" },
  { stem: "Which trimming approach protects usable yield?", type: "single", kp: 8, choices: ["Remove only unsafe or unsuitable material.", "Remove every outer layer.", "Trim without considering the dish.", "Discard all irregular pieces."], correct: [0], explanation: "The source limits removal to unsafe or unsuitable material.", set: "set-extra" },
  { stem: "Excessive trimming can reduce usable yield without improving safety.", type: "true_false", kp: 8, choices: ["True", "False"], correct: [0], explanation: "True. This relationship is stated explicitly in the material.", set: "set-extra" },
];

function makeOptions(questionIndex: number, choices: string[], correct: number[]): QuestionOption[] {
  return choices.map((text, optionIndex) => ({
    id: `q${questionIndex + 1}-o${optionIndex + 1}`,
    label: String.fromCharCode(65 + optionIndex),
    text,
    isCorrect: correct.includes(optionIndex),
  }));
}

export const questions: Question[] = seeds.map((seed, index) => {
  const kp = knowledgePoints[seed.kp];
  const options = makeOptions(index, seed.choices, seed.correct);
  return {
    id: `q-${String(index + 1).padStart(2, "0")}`,
    setId: seed.set ?? "set-01",
    type: seed.type,
    stem: seed.stem,
    options,
    correctOptionIds: options.filter((option) => option.isCorrect).map((option) => option.id),
    explanation: seed.explanation,
    knowledgePointId: kp.id,
    sourceDocumentId: kp.sourceDocumentId,
    sourcePage: kp.page,
    sourceQuote: kp.sourceQuote,
    evidence: { sourceDocumentId: kp.sourceDocumentId, sourceTitle: sourceDocuments[0].title, page: kp.page, quote: kp.sourceQuote, sectionId: kp.sourceSectionId },
    curriculumStandardId: kp.curriculumStandardId,
    difficulty: index % 5 === 0 ? "medium" : "easy",
    qualityReview: review(seed.status, seed.reason),
    teacherDecision: { questionId: `q-${String(index + 1).padStart(2, "0")}`, decision: "pending" },
  };
});

export const questionSets: QuestionSet[] = [
  { id: "set-01", projectId: demoProject.id, title: "Straight-blade Foundations · 直刀法基础", knowledgePointId: "kp-01", questionIds: questions.filter((q) => q.setId === "set-01").map((q) => q.id), status: "review" },
  { id: "set-02", projectId: demoProject.id, title: "Preparation Methods · 加工方法", knowledgePointId: "kp-05", questionIds: questions.filter((q) => q.setId === "set-02").map((q) => q.id), status: "published" },
];

export const examplePracticeSession: PracticeSession = {
  id: "session-demo-01",
  questionSetId: "set-02",
  studentName: "Demo Student",
  startedAt: "2026-07-17T14:00:00+08:00",
  completedAt: "2026-07-17T14:08:00+08:00",
  answers: questions.filter((q) => q.setId === "set-02").map((q, index) => ({
    questionId: q.id,
    selectedOptionIds: index === 1 ? [q.options[1].id] : q.correctOptionIds,
    isCorrect: index !== 1,
    answeredAt: "2026-07-17T14:08:00+08:00",
  })),
  score: 90,
};

export const exampleLearningFeedback: LearningFeedback = {
  sessionId: examplePracticeSession.id,
  accuracy: 90,
  incorrectKnowledgePointIds: ["kp-06"],
  sourceReviews: [questions[11].evidence],
  confusionConcepts: ["Consistent width supports similar cooking rates, but does not guarantee identical weight."],
  recommendedKnowledgePointIds: ["kp-05", "kp-06"],
  summary: "Strong result. Revisit how regular spacing affects width and cooking consistency.",
};
