import styles from "./CTA.module.css";
import {
  RiFlashlightLine,
  RiArrowRightLine,
  RiPlayCircleLine,
  RiShieldCheckLine,
  RiTimeLine,
  RiGroupLine,
} from "react-icons/ri";

const perks = [
  { icon: <RiShieldCheckLine />, text: "No credit card required" },
  { icon: <RiTimeLine />,        text: "Free 7-day trial"        },
  { icon: <RiGroupLine />,       text: "Cancel anytime"          },
];

export default function CTA() {
  return (
    <section className={styles.section}>

      {/* Background effects */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.gridLines} />

      <div className={styles.container}>

        {/* Glow card */}
        <div className={styles.card}>

          {/* Inner glow */}
          <div className={styles.cardGlow} />

          {/* Badge */}
          <div className={styles.badge}>
            <RiFlashlightLine className={styles.badgeIcon} />
            Start Learning Smarter Today
          </div>

          {/* Headline */}
          <h2 className={styles.title}>
            Ready to transform
            <br />
            <span className={styles.gradientText}>
              the way you study?
            </span>
          </h2>

          {/* Subtext */}
          <p className={styles.subtitle}>
            Join 180,000+ students who are already saving hours every
            week with AI-powered notes, quizzes, flashcards and summaries.
            Your first 7 days are completely free.
          </p>

          {/* CTA Buttons */}
          <div className={styles.btnGroup}>
            <button className={styles.btnPrimary}>
              <RiFlashlightLine className={styles.btnIcon} />
              Get Started Free
              <RiArrowRightLine className={styles.btnArrow} />
            </button>
            <button className={styles.btnSecondary}>
              <RiPlayCircleLine className={styles.btnIcon} />
              Watch Demo
            </button>
          </div>

          {/* Perks row */}
          <div className={styles.perks}>
            {perks.map(function(perk, i) {
              return (
                <div key={i} className={styles.perk}>
                  <span className={styles.perkIcon}>
                    {perk.icon}
                  </span>
                  <span className={styles.perkText}>
                    {perk.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Decorative corner elements */}
          <div className={styles.cornerTL} />
          <div className={styles.cornerBR} />

        </div>
      </div>
    </section>
  );
}