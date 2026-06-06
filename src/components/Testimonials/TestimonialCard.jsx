import styles from "./Testimonials.module.css";
import {
  RiStarFill,
  RiVerifiedBadgeFill,
} from "react-icons/ri";

export default function TestimonialCard(props) {
  const t = props.testimonial;

  return (
    <div className={styles.card}>

      {/* Top row — stars + verified badge */}
      <div className={styles.cardTop}>
        <div className={styles.stars}>
          {[1, 2, 3, 4, 5].map(function(s) {
            return <RiStarFill key={s} className={styles.star} />;
          })}
        </div>
        <div className={styles.verified}>
          <RiVerifiedBadgeFill className={styles.verifiedIcon} />
          <span>Verified User</span>
        </div>
      </div>

      {/* Quote */}
      <p className={styles.quote}>
        "{t.text}"
      </p>

      {/* Subject tag + date */}
      <div className={styles.meta}>
        <span className={styles.subjectTag}>
          Used for: {t.subject}
        </span>
        <span className={styles.date}>{t.date}</span>
      </div>

      {/* Author */}
      <div className={styles.author}>
        <div
          className={styles.avatar}
          style={{
            background: t.bg,
            color: t.color,
            border: "1px solid " + t.color + "40",
          }}
        >
          {t.avatar}
        </div>
        <div className={styles.authorInfo}>
          <span className={styles.authorName}>{t.name}</span>
          <span className={styles.authorRole}>{t.role}</span>
        </div>
      </div>

    </div>
  );
}