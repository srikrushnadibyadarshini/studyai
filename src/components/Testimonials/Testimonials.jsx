import styles from "./Testimonials.module.css";
import TestimonialCard from "./TestimonialCard";

const testimonials = [
  {
    name: "Sarah J.",
    role: "Medical Student",
    subject: "Anatomy & Pharmacology",
    date: "March 2025",
    avatar: "SJ",
    color: "#6C63FF",
    bg: "rgba(108, 99, 255, 0.15)",
    rating: 5,
    text: "StudyAI completely changed how I prepare for exams. I upload my lecture slides and get structured notes instantly. My scores improved a lot this semester.",
  },
  {
    name: "Marcus C.",
    role: "Computer Science Student",
    subject: "Data Structures & Algorithms",
    date: "February 2025",
    avatar: "MC",
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.15)",
    rating: 5,
    text: "The AI flashcards save me hours every week. I used to make them manually — now StudyAI generates 50 flashcards from a chapter in seconds. Absolute game changer.",
  },
  {
    name: "Priya P.",
    role: "Law Student",
    subject: "Contract Law & Tort Law",
    date: "April 2025",
    avatar: "PP",
    color: "#FF6B9D",
    bg: "rgba(255, 107, 157, 0.15)",
    rating: 5,
    text: "Case summaries used to take me hours. StudyAI condenses long case files into clear bullet points. It feels like having a study partner available around the clock.",
  },
  {
    name: "James W.",
    role: "Engineering Student",
    subject: "Thermodynamics & Fluid Mechanics",
    date: "January 2025",
    avatar: "JW",
    color: "#00E5A0",
    bg: "rgba(0, 229, 160, 0.15)",
    rating: 5,
    text: "I was skeptical at first. But the AI Chat Tutor explained thermodynamics concepts to me more clearly than any YouTube video I had watched. Genuinely impressed.",
  },
  {
    name: "Aisha M.",
    role: "Pre-Med Student",
    subject: "Biology & Biochemistry",
    date: "March 2025",
    avatar: "AM",
    color: "#F9A825",
    bg: "rgba(249, 168, 37, 0.15)",
    rating: 5,
    text: "The progress tracking keeps me on track. I can see exactly which topics need more work and StudyAI generates targeted practice questions for those weak areas.",
  },
  {
    name: "Lucas R.",
    role: "Business Student",
    subject: "Finance & Marketing",
    date: "February 2025",
    avatar: "LR",
    color: "#9B6AFF",
    bg: "rgba(155, 106, 255, 0.15)",
    rating: 5,
    text: "From finance textbooks to marketing case studies, StudyAI handles everything perfectly. I genuinely don't know how I managed without it in my first year.",
  },
  {
    name: "Emma T.",
    role: "Psychology Student",
    subject: "Cognitive & Social Psychology",
    date: "April 2025",
    avatar: "ET",
    color: "#00D4FF",
    bg: "rgba(0, 212, 255, 0.15)",
    rating: 5,
    text: "The quiz generator creates questions that feel exactly like my actual exams. I walk into tests feeling so much more prepared and confident than I used to.",
  },
  {
    name: "David K.",
    role: "PhD Candidate",
    subject: "Neuroscience Research Papers",
    date: "January 2025",
    avatar: "DK",
    color: "#6C63FF",
    bg: "rgba(108, 99, 255, 0.15)",
    rating: 5,
    text: "Even at PhD level this tool is incredibly useful. It helps me quickly digest dense research papers and extract the core arguments. Saves me at least 2 hours daily.",
  },
];

export default function Testimonials() {
  const firstRow  = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4, 8);

  return (
    <section className={styles.section} id="testimonials">

      <div className={styles.orb} />

      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            ✦ Testimonials
          </div>
          <h2 className={styles.title}>
            Loved by students
            <br />
            <span className={styles.gradientText}>
              all over the world
            </span>
          </h2>
          <p className={styles.subtitle}>
            Join over 180,000 verified students who are already
            studying smarter with StudyAI every single day.
          </p>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>180K+</span>
            <span className={styles.statLabel}>Verified Users</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>4.9/5</span>
            <span className={styles.statLabel}>Average Rating</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>200+</span>
            <span className={styles.statLabel}>Subjects Covered</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statValue}>98%</span>
            <span className={styles.statLabel}>Would Recommend</span>
          </div>
        </div>

        {/* Marquee Row 1 — left */}
        <div className={styles.marqueeWrapper}>
          <div className={styles.fadeLeft} />
          <div className={styles.fadeRight} />
          <div className={styles.marqueeTrack}>
            {[...firstRow, ...firstRow].map(function(t, i) {
              return <TestimonialCard key={i} testimonial={t} />;
            })}
          </div>
        </div>

        {/* Marquee Row 2 — right */}
        <div className={styles.marqueeWrapper}>
          <div className={styles.fadeLeft} />
          <div className={styles.fadeRight} />
          <div
            className={
              styles.marqueeTrack + " " + styles.marqueeReverse
            }
          >
            {[...secondRow, ...secondRow].map(function(t, i) {
              return <TestimonialCard key={i} testimonial={t} />;
            })}
          </div>
        </div>

      </div>
    </section>
  );
}