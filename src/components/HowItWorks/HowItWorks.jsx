import styles from "./HowItWorks.module.css";
import {
  RiUploadCloud2Line,
  RiRobotLine,
  RiGraduationCapLine,
  RiArrowRightLine,
} from "react-icons/ri";

const steps = [
  {
    step: "01",
    icon: <RiUploadCloud2Line />,
    title: "Upload Your Material",
    description:
      "Upload any PDF, slide deck, video, audio, or paste raw text. StudyAI supports all major file formats.",
    color: "#6C63FF",
    bg: "rgba(108, 99, 255, 0.12)",
    border: "rgba(108, 99, 255, 0.25)",
    glow: "rgba(108, 99, 255, 0.20)",
    tags: ["PDF", "Video", "Audio", "Text"],
  },
  {
    step: "02",
    icon: <RiRobotLine />,
    title: "AI Processes Content",
    description:
      "Our advanced AI reads, understands, and structures your content — extracting key concepts, facts, and relationships.",
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.12)",
    border: "rgba(0, 212, 255, 0.25)",
    glow: "rgba(0, 212, 255, 0.20)",
    tags: ["Analyzing", "Structuring", "Extracting"],
  },
  {
    step: "03",
    icon: <RiGraduationCapLine />,
    title: "Study Smarter",
    description:
      "Get your notes, quizzes, flashcards, and summaries instantly. Start studying with AI-powered tools built for you.",
    color: "#00E5A0",
    bg: "rgba(0, 229, 160, 0.12)",
    border: "rgba(0, 229, 160, 0.25)",
    glow: "rgba(0, 229, 160, 0.20)",
    tags: ["Notes", "Quizzes", "Flashcards"],
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="howitworks">

      {/* Background orbs */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.container}>

        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            ✦ How It Works
          </div>
          <h2 className={styles.title}>
            From material to mastery
            <br />
            <span className={styles.gradientText}>in 3 simple steps</span>
          </h2>
          <p className={styles.subtitle}>
            No complicated setup. Just upload your content and
            let StudyAI do the heavy lifting for you.
          </p>
        </div>

        {/* Steps */}
        <div className={styles.stepsRow}>

          {steps.map(function(step, index) {
            return (
              <div key={step.step} className={styles.stepWrapper}>

                {/* Card */}
                <div
                  className={styles.card}
                  style={{
                    borderColor: step.border,
                    "--glow": step.glow,
                    "--color": step.color,
                  }}
                >
                  {/* Step number */}
                  <div
                    className={styles.stepNumber}
                    style={{
                      background: step.bg,
                      color: step.color,
                      border: `1px solid ${step.border}`,
                    }}
                  >
                    {step.step}
                  </div>

                  {/* Icon circle */}
                  <div
                    className={styles.iconCircle}
                    style={{
                      background: step.bg,
                      color: step.color,
                      boxShadow: `0 0 30px ${step.glow}`,
                    }}
                  >
                    {step.icon}
                  </div>

                  {/* Text */}
                  <h3
                    className={styles.stepTitle}
                    style={{ color: step.color }}
                  >
                    {step.title}
                  </h3>
                  <p className={styles.stepDesc}>
                    {step.description}
                  </p>

                  {/* Tags */}
                  <div className={styles.tags}>
                    {step.tags.map(function(tag) {
                      return (
                        <span
                          key={tag}
                          className={styles.tag}
                          style={{
                            background: step.bg,
                            color: step.color,
                            border: `1px solid ${step.border}`,
                          }}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>

                </div>

                {/* Arrow between steps */}
                {index < steps.length - 1 && (
                  <div className={styles.arrow}>
                    <RiArrowRightLine />
                  </div>
                )}

              </div>
            );
          })}

        </div>

        {/* Bottom banner */}
        <div className={styles.banner}>
          <div className={styles.bannerLeft}>
            <span className={styles.bannerDot} />
            <span className={styles.bannerText}>
              Average time from upload to study-ready
            </span>
          </div>
          <div className={styles.bannerRight}>
            <span className={styles.bannerTime}>Under 30 seconds</span>
            <span className={styles.bannerSub}>
              for a 50-page document
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}