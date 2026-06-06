import { useEffect, useRef } from "react";
import {
  RiBrainLine,
  RiFlashlightLine,
  RiPlayCircleLine,
  RiArrowRightLine,
  RiFileTextLine,
  RiQuestionLine,
  RiStackLine,
  RiArticleLine,
  RiCheckboxCircleLine,
  RiSparklingLine,
} from "react-icons/ri";
import styles from "./Hero.module.css";

const mockStats = [
  { label: "Notes Generated", value: "2.4M+" },
  { label: "Active Students", value: "180K+" },
  { label: "Accuracy Rate", value: "98.6%" },
];

const mockCards = [
  {
    icon: <RiFileTextLine />,
    label: "Smart Notes",
    color: "#6C63FF",
    bg: "rgba(108,99,255,0.12)",
    preview: ["Introduction to Quantum Mechanics", "Wave-particle duality", "Schrödinger equation"],
  },
  {
    icon: <RiQuestionLine />,
    label: "Quiz Ready",
    color: "#00D4FF",
    bg: "rgba(0,212,255,0.12)",
    preview: ["Q1: What is entanglement?", "Q2: Define superposition", "Q3: Explain spin states"],
  },
  {
    icon: <RiStackLine />,
    label: "Flashcards",
    color: "#FF6B9D",
    bg: "rgba(255,107,157,0.12)",
    preview: ["Photon", "Quark", "Wave function"],
  },
  {
    icon: <RiArticleLine />,
    label: "Summary",
    color: "#00E5A0",
    bg: "rgba(0,229,160,0.12)",
    preview: ["Key concept overview", "Critical formulas", "Visual diagrams"],
  },
];

export default function Hero() {
  const heroRef = useRef(null);
  const dashRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.1 }
    );
    const els = heroRef.current?.querySelectorAll("[data-animate]");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!dashRef.current) return;
      const rect = dashRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      dashRef.current.style.transform = `perspective(1200px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-8px)`;
    };
    const handleMouseLeave = () => {
      if (dashRef.current) {
        dashRef.current.style.transform =
          "perspective(1200px) rotateY(-6deg) rotateX(4deg) translateY(0)";
      }
    };
    const el = dashRef.current;
    el?.addEventListener("mousemove", handleMouseMove);
    el?.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el?.removeEventListener("mousemove", handleMouseMove);
      el?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className={styles.hero} ref={heroRef}>
      <div className={styles.orb1} />
      <div className={styles.orb2} />
      <div className={styles.orb3} />
      <div className={styles.gridLines} />

      <div className={styles.container}>

        {/* ── Left Column ── */}
        <div className={styles.left}>

          <div className={styles.badge} data-animate>
            <span className={styles.badgeDot} />
            <RiSparklingLine className={styles.badgeIcon} />
            Powered by AI · Trusted by 180K+ students
          </div>

          <h1 className={styles.headline} data-animate>
            Study Smarter
            <br />
            <span className={styles.gradientText}>with AI</span>
          </h1>

          <p className={styles.subheadline} data-animate>
            Generate notes, quizzes, flashcards, and summaries{" "}
            <strong>in seconds.</strong> Upload any material and let AI
            do the heavy lifting.
          </p>

          <div className={styles.ctaGroup} data-animate>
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

          <div className={styles.trust} data-animate>
            <div className={styles.avatars}>
              {["#6C63FF", "#00D4FF", "#FF6B9D", "#00E5A0", "#F9A825"].map(
                (c, i) => (
                  <div
                    key={i}
                    className={styles.avatar}
                    style={{ background: c }}
                  />
                )
              )}
            </div>
            <span className={styles.trustText}>
              <RiCheckboxCircleLine className={styles.checkIcon} />
              Loved by students at 200+ universities
            </span>
          </div>

          <div className={styles.statsRow} data-animate>
            {mockStats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

        </div>

        {/* ── Right Column — Dashboard Mockup ── */}
        <div className={styles.right} data-animate>
          <div className={styles.dashboard} ref={dashRef}>

            {/* Browser Chrome */}
            <div className={styles.dashChrome}>
              <div className={styles.chromeDots}>
                <span style={{ background: "#FF5F57" }} />
                <span style={{ background: "#FFBD2E" }} />
                <span style={{ background: "#28CA42" }} />
              </div>
              <div className={styles.chromeUrl}>
                <RiBrainLine />
                studyai.app / dashboard
              </div>
            </div>

            {/* Top Bar */}
            <div className={styles.dashTopBar}>
              <div className={styles.dashWelcome}>
                <span className={styles.dashGreeting}>
                  Good morning, Alex 👋
                </span>
                <span className={styles.dashSub}>
                  Your materials are ready
                </span>
              </div>
              <div className={styles.dashUploadBtn}>
                <RiFlashlightLine />
                Generate
              </div>
            </div>

            {/* Active File Strip */}
            <div className={styles.dashActiveFile}>
              <div className={styles.fileIcon}>
                <RiFileTextLine />
              </div>
              <div className={styles.fileInfo}>
                <span className={styles.fileName}>
                  Quantum Physics — Chapter 4.pdf
                </span>
                <div className={styles.fileProgress}>
                  <div className={styles.progressBar}>
                    <div className={styles.progressFill} />
                  </div>
                  <span>AI Processing...</span>
                </div>
              </div>
              <div className={styles.fileSpinner} />
            </div>

            {/* Output Cards Grid */}
            <div className={styles.cardsGrid}>
              {mockCards.map((card) => (
                <div key={card.label} className={styles.outputCard}>
                  <div
                    className={styles.cardIconWrap}
                    style={{ background: card.bg, color: card.color }}
                  >
                    {card.icon}
                  </div>
                  <span className={styles.cardLabel}>{card.label}</span>
                  <ul className={styles.cardPreview}>
                    {card.preview.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div
                    className={styles.cardAction}
                    style={{ color: card.color }}
                  >
                    Open <RiArrowRightLine />
                  </div>
                </div>
              ))}
            </div>

            {/* Dashboard Footer */}
            <div className={styles.dashFooter}>
              <div className={styles.footerStat}>
                <span
                  className={styles.footerDot}
                  style={{ background: "#00E5A0" }}
                />
                All outputs ready
              </div>
              <div className={styles.footerActions}>
                <span>Export</span>
                <span>Share</span>
                <span>Save</span>
              </div>
            </div>

            {/* Floating Badge */}
            <div className={styles.floatingBadge}>
              <RiSparklingLine />
              <span>AI Generated</span>
            </div>

          </div>
          <div className={styles.dashGlow} />
        </div>

      </div>
    </section>
  );
}