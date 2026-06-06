import { useState } from "react";
import styles from "./Features.module.css";

export default function FeatureCard(props) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={
        props.size === "large"
          ? `${styles.card} ${styles.cardLarge}`
          : styles.card
      }
      style={{
        background: hovered ? props.bg : "rgba(13, 17, 32, 0.80)",
        borderColor: hovered ? props.border : "rgba(255,255,255,0.07)",
        boxShadow: hovered
          ? `0 0 40px ${props.glow}, 0 20px 60px rgba(0,0,0,0.4)`
          : "0 4px 24px rgba(0,0,0,0.3)",
      }}
      onMouseEnter={function() { setHovered(true);  }}
      onMouseLeave={function() { setHovered(false); }}
    >
      {/* Icon */}
      <div
        className={styles.iconWrap}
        style={{
          background: props.bg,
          color: props.color,
          boxShadow: hovered ? `0 0 20px ${props.glow}` : "none",
        }}
      >
        {props.icon}
      </div>

      {/* Text */}
      <div className={styles.cardContent}>
        <h3
          className={styles.cardTitle}
          style={{ color: hovered ? props.color : "#F0F2FF" }}
        >
          {props.title}
        </h3>
        <p className={styles.cardDesc}>
          {props.description}
        </p>
      </div>

      {/* Bottom accent line */}
      <div
        className={styles.cardLine}
        style={{
          background: `linear-gradient(90deg, ${props.color}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />

    </div>
  );
}