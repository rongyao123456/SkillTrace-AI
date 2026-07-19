import type { CSSProperties, ReactNode } from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const FPS = 30;

type Scene = {
  id: string;
  duration: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  screenshot?: string;
  accent?: "green" | "red" | "blue";
  content?: ReactNode;
};

const scenes: Scene[] = [
  {
    id: "01-intro",
    duration: 262,
    eyebrow: "OPENAI BUILD WEEK · EDUCATION",
    title: "Every question\nhas a source.",
    subtitle: "SkillTrace AI · 技能知源",
    screenshot: "01-home.png",
    accent: "green",
  },
  {
    id: "02-problem",
    duration: 443,
    eyebrow: "THE TRUST GAP",
    title: "Plausible is\nnot evidence.",
    subtitle:
      "Generic AI can invent facts, lose context, and leave teachers unable to verify an answer.",
    accent: "red",
    content: (
      <div style={{ display: "grid", gap: 18, width: 420 }}>
        {[
          "Invented facts",
          "Missing textbook context",
          "Unverifiable answers",
        ].map((label) => (
          <div className="problem-row" key={label}>
            <span className="problem-x">×</span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "03-workflow",
    duration: 518,
    eyebrow: "TRACEABLE PIPELINE",
    title: "Source → curriculum →\nknowledge unit",
    subtitle:
      "Chapter, page, quotation, confusion points, and review status stay connected.",
    screenshot: "02-dashboard.png",
    accent: "blue",
  },
  {
    id: "04-questions",
    duration: 564,
    eyebrow: "DETERMINISTIC QUESTION SET",
    title: "5 + 3 + 2 = 10",
    subtitle:
      "Five single choice, three multiple choice, and two true-or-false questions — each with one evidence trail.",
    screenshot: "04-teacher-review.png",
    accent: "green",
    content: (
      <div className="count-row">
        <Metric value="5" label="Single choice" />
        <Metric value="3" label="Multiple choice" />
        <Metric value="2" label="True / false" />
      </div>
    ),
  },
  {
    id: "05-quality",
    duration: 605,
    eyebrow: "AI QUALITY CONTROL",
    title: "Unsupported claims\nstop here.",
    subtitle:
      "Rejected: “The answer introduces information that is not explicitly supported by the source material.”",
    screenshot: "03-quality-rejection.png",
    accent: "red",
  },
  {
    id: "06-teacher",
    duration: 491,
    eyebrow: "HUMAN IN THE LOOP",
    title: "Teachers remain\nin control.",
    subtitle:
      "Edit, approve, reject, regenerate, bulk approve, and publish — with real application state.",
    screenshot: "04-teacher-review.png",
    accent: "green",
  },
  {
    id: "07-student",
    duration: 502,
    eyebrow: "EVIDENCE-BASED FEEDBACK",
    title: "Wrong answer →\nsource-backed learning",
    subtitle:
      "Score, missed knowledge point, why the answer is right, exact quotation, and next practice.",
    screenshot: "06-source-feedback.png",
    accent: "blue",
  },
  {
    id: "08-ai",
    duration: 781,
    eyebrow: "GPT-5.6 · NINE STRUCTURED TASKS",
    title: "Focused jobs.\nTyped JSON outputs.",
    subtitle:
      "Live AI when configured. Transparent Demo Mode when OPENAI_API_KEY is absent.",
    accent: "blue",
    content: (
      <div className="task-grid">
        {[
          "Extract knowledge",
          "Align curriculum",
          "Generate questions",
          "Validate evidence",
          "Check consistency",
          "Detect ambiguity",
          "Detect duplicates",
          "Review distractors",
          "Generate feedback",
        ].map((task, index) => (
          <div className="task" key={task}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {task}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "09-codex",
    duration: 792,
    eyebrow: "BUILT DURING BUILD WEEK WITH CODEX",
    title: "A working, public MVP —\nready to extend.",
    subtitle:
      "Architecture · UI · AI adapter · quality rules · tests · docs · deployment",
    screenshot: "01-home.png",
    accent: "green",
  },
];

const totalFrames = scenes.reduce((sum, scene) => sum + scene.duration, 0);
const sceneStarts = scenes.map((_, index) =>
  scenes.slice(0, index).reduce((sum, scene) => sum + scene.duration, 0),
);

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="metric">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

const accentColors = {
  green: "#1e7a52",
  red: "#b42318",
  blue: "#315fe8",
};

const SceneView = ({ scene }: { scene: Scene }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 16, scene.duration - 18, scene.duration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const rise = interpolate(frame, [0, 20], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, scene.duration], [1.015, 1.045], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accent = accentColors[scene.accent ?? "green"];

  const visualStyle: CSSProperties = {
    opacity,
    transform: `translateY(${rise}px)`,
  };

  return (
    <AbsoluteFill className="scene" style={{ opacity }}>
      <div className="topline">
        <div className="brandmark">S</div>
        <div>SkillTrace AI</div>
        <div className="mode">DEMO MODE</div>
      </div>

      <div className="scene-grid">
        <div className="copy" style={visualStyle}>
          <div className="eyebrow" style={{ color: accent }}>
            {scene.eyebrow}
          </div>
          <h1>{scene.title}</h1>
          <p>{scene.subtitle}</p>
          {scene.screenshot ? scene.content : null}
        </div>

        {scene.screenshot ? (
          <div className="browser" style={visualStyle}>
            <div className="browser-bar">
              <div className="dots">
                <i />
                <i />
                <i />
              </div>
              <div className="address">skilltrace-ai.vercel.app</div>
            </div>
            <div className="shot-wrap">
              <Img
                src={staticFile(`screenshots/${scene.screenshot}`)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top",
                  transform: `scale(${scale})`,
                }}
              />
            </div>
          </div>
        ) : (
          <div
            className="visual-card"
            style={{ ...visualStyle, borderColor: `${accent}44` }}
          >
            {scene.content}
          </div>
        )}
      </div>

      <div className="footer">
        <span style={{ color: accent }}>●</span>
        <span>From curriculum to practice, every question has a source.</span>
      </div>
      <Audio src={staticFile(`audio/${scene.id}.wav`)} />
    </AbsoluteFill>
  );
};

export const SkillTraceVideo = () => {
  return (
    <AbsoluteFill className="video">
      {scenes.map((scene, index) => (
        <Sequence
          key={scene.id}
          from={sceneStarts[index]}
          durationInFrames={scene.duration}
          layout="none"
        >
          <SceneView scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const MyComposition = () => (
  <Composition
    id="SkillTraceDemo"
    component={SkillTraceVideo}
    durationInFrames={totalFrames}
    fps={FPS}
    width={1280}
    height={720}
  />
);
