import { useState } from "react";
import styles from "./Pricing.module.css";
import PricingCard from "./PricingCard";
import {
  RiFileTextLine,
  RiQuestionLine,
  RiStackLine,
  RiArticleLine,
  RiRobotLine,
  RiLineChartLine,
  RiDownloadLine,
  RiTeamLine,
  RiVipCrownLine,
  RiInfinityLine,
} from "react-icons/ri";

const plans = [
  {
    name: "Free",
    desc: "Perfect for trying out StudyAI",
    monthlyPrice: 0,
    annualPrice: 0,
    color: "#8B92B0",
    border: "rgba(139, 146, 176, 0.20)",
    glow: "rgba(139, 146, 176, 0.10)",
    bg: "rgba(139, 146, 176, 0.05)",
    popular: false,
    cta: "Get Started Free",
    features: [
      { icon: <RiFileTextLine />,  text: "10 AI Note generations/month",  included: true  },
      { icon: <RiQuestionLine />,  text: "5 Quiz generations/month",      included: true  },
      { icon: <RiStackLine />,     text: "20 Flashcards/month",           included: true  },
      { icon: <RiArticleLine />,   text: "5 Summaries/month",             included: true  },
      { icon: <RiRobotLine />,     text: "AI Chat Tutor",                 included: false },
      { icon: <RiLineChartLine />, text: "Progress Tracking",             included: false },
      { icon: <RiDownloadLine />,  text: "Export to PDF",                 included: false },
      { icon: <RiTeamLine />,      text: "Team Collaboration",            included: false },
    ],
  },
  {
    name: "Pro",
    desc: "For serious students who want it all",
    monthlyPrice: 12,
    annualPrice: 8,
    color: "#6C63FF",
    border: "rgba(108, 99, 255, 0.50)",
    glow: "rgba(108, 99, 255, 0.25)",
    bg: "rgba(108, 99, 255, 0.08)",
    popular: true,
    cta: "Start Pro Plan",
    features: [
      { icon: <RiInfinityLine />,  text: "Unlimited Note generations",    included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Quiz generations",    included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Flashcards",          included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Summaries",           included: true },
      { icon: <RiRobotLine />,     text: "AI Chat Tutor",                 included: true },
      { icon: <RiLineChartLine />, text: "Progress Tracking",             included: true },
      { icon: <RiDownloadLine />,  text: "Export to PDF",                 included: true },
      { icon: <RiTeamLine />,      text: "Team Collaboration",            included: false },
    ],
  },
  {
    name: "Team",
    desc: "For study groups and classmates",
    monthlyPrice: 29,
    annualPrice: 19,
    color: "#00D4FF",
    border: "rgba(0, 212, 255, 0.30)",
    glow: "rgba(0, 212, 255, 0.15)",
    bg: "rgba(0, 212, 255, 0.05)",
    popular: false,
    cta: "Start Team Plan",
    features: [
      { icon: <RiInfinityLine />,  text: "Unlimited Note generations",    included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Quiz generations",    included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Flashcards",          included: true },
      { icon: <RiInfinityLine />,  text: "Unlimited Summaries",           included: true },
      { icon: <RiRobotLine />,     text: "AI Chat Tutor",                 included: true },
      { icon: <RiLineChartLine />, text: "Progress Tracking",             included: true },
      { icon: <RiDownloadLine />,  text: "Export to PDF",                 included: true },
      { icon: <RiTeamLine />,      text: "Up to 10 Team Members",         included: true },
    ],
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section className={styles.section} id="pricing">

      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            ✦ Pricing
          </div>
          <h2 className={styles.title}>
            Simple, transparent
            <br />
            <span className={styles.gradientText}>pricing for everyone</span>
          </h2>
          <p className={styles.subtitle}>
            Start free and upgrade when you need more.
            No hidden fees. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className={styles.toggleWrapper}>
            <span
              className={
                annual
                  ? styles.toggleLabel
                  : styles.toggleLabelActive
              }
            >
              Monthly
            </span>
            <button
              className={styles.toggle}
              onClick={function() { setAnnual(!annual); }}
              aria-label="Toggle billing period"
            >
              <div
                className={
                  annual
                    ? styles.toggleThumbRight
                    : styles.toggleThumb
                }
              />
            </button>
            <span
              className={
                annual
                  ? styles.toggleLabelActive
                  : styles.toggleLabel
              }
            >
              Annual
              <span className={styles.saveBadge}>Save 33%</span>
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {plans.map(function(plan) {
            return (
              <PricingCard
                key={plan.name}
                plan={plan}
                annual={annual}
              />
            );
          })}
        </div>

        {/* Bottom note */}
        <p className={styles.note}>
          All plans include a 7-day free trial. No credit card required.
        </p>

      </div>
    </section>
  );
}