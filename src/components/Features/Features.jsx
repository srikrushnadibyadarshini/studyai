import styles from "./Features.module.css";
import FeatureCard from "./FeatureCard";
import {
  RiFileTextLine,
  RiQuestionLine,
  RiStackLine,
  RiArticleLine,
  RiRobotLine,
  RiLineChartLine,
} from "react-icons/ri";

const features = [
  {
    icon: <RiFileTextLine />,
    title: "Smart Notes",
    description:
      "Upload any PDF, video, or audio and instantly get clean, structured notes organized by topic and subtopic.",
    color: "#6C63FF",
    bg: "rgba(108, 99, 255, 0.10)",
    border: "rgba(108, 99, 255, 0.20)",
    glow: "rgba(108, 99, 255, 0.15)",
    size: "large",
  },
  {
    icon: <RiQuestionLine />,
    title: "AI Quizzes",
    description:
      "Auto-generate multiple choice, true/false, and short answer quizzes from your study material in seconds.",
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.10)",
    border: "rgba(0, 212, 255, 0.20)",
    glow: "rgba(0, 212, 255, 0.15)",
    size: "small",
  },
  {
    icon: <RiStackLine />,
    title: "Flashcards",
    description:
      "Smart flashcards with spaced repetition so you remember more in less time.",
    color: "#FF6B9D",
    bg: "rgba(255, 107, 157, 0.10)",
    border: "rgba(255, 107, 157, 0.20)",
    glow: "rgba(255, 107, 157, 0.15)",
    size: "small",
  },
  {
    icon: <RiArticleLine />,
    title: "Summaries",
    description:
      "Get concise, accurate summaries of any length — from a single paragraph to an entire textbook chapter.",
    color: "#00E5A0",
    bg: "rgba(0, 229, 160, 0.10)",
    border: "rgba(0, 229, 160, 0.20)",
    glow: "rgba(0, 229, 160, 0.15)",
    size: "small",
  },
  {
    icon: <RiRobotLine />,
    title: "AI Chat Tutor",
    description:
      "Ask anything about your material. Your personal AI tutor explains concepts, answers questions, and guides you through tough topics 24/7.",
    color: "#F9A825",
    bg: "rgba(249, 168, 37, 0.10)",
    border: "rgba(249, 168, 37, 0.20)",
    glow: "rgba(249, 168, 37, 0.15)",
    size: "large",
  },
  {
    icon: <RiLineChartLine />,
    title: "Progress Tracking",
    description:
      "Visual dashboards show your learning streaks, quiz scores, and weak areas so you always know what to focus on.",
    color: "#9B6AFF",
    bg: "rgba(155, 106, 255, 0.10)",
    border: "rgba(155, 106, 255, 0.20)",
    glow: "rgba(155, 106, 255, 0.15)",
    size: "small",
  },
];

export default function Features() {
  return (
    <section className={styles.features} id="features">

      {/* Background orb */}
      <div className={styles.orb} />

      <div className={styles.container}>

        {/* Section Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            ✦ Features
          </div>
          <h2 className={styles.title}>
            Everything you need to
            <br />
            <span className={styles.gradientText}>study smarter</span>
          </h2>
          <p className={styles.subtitle}>
            StudyAI turns any learning material into powerful study tools —
            so you spend less time preparing and more time actually learning.
          </p>
        </div>

        {/* Cards Grid */}
        <div className={styles.grid}>
          {features.map(function(feature) {
            return (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                color={feature.color}
                bg={feature.bg}
                border={feature.border}
                glow={feature.glow}
                size={feature.size}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}