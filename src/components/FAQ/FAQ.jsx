import { useState } from "react";
import styles from "./FAQ.module.css";
import FAQItem from "./FAQItem";

const faqs = [
  {
    question: "What file formats does StudyAI support?",
    answer:
      "StudyAI supports a wide range of formats including PDF, Word documents, PowerPoint slides, plain text, YouTube video links, and audio files like MP3 and WAV. If you can study it, StudyAI can process it.",
  },
  {
    question: "How accurate are the AI-generated notes and quizzes?",
    answer:
      "Our AI achieves a 98.6% accuracy rate on content extraction and summarization. The notes and quizzes are generated directly from your uploaded material — so the quality of output directly reflects the quality of your source content.",
  },
  {
    question: "Can I try StudyAI for free?",
    answer:
      "Yes! Our Free plan gives you 10 note generations, 5 quizzes, 20 flashcards, and 5 summaries every month — completely free with no credit card required. You can upgrade to Pro or Team anytime you need more.",
  },
  {
    question: "How long does it take to process my material?",
    answer:
      "Most documents are processed in under 30 seconds. A 50-page PDF typically takes around 15-25 seconds. Longer files like full textbooks or hour-long audio recordings may take up to 2 minutes.",
  },
  {
    question: "Is my uploaded content private and secure?",
    answer:
      "Absolutely. Your uploaded files are encrypted end-to-end and stored securely. We never share your content with third parties and you can delete your files at any time from your dashboard. Your data belongs to you.",
  },
  {
    question: "Can I use StudyAI on my phone or tablet?",
    answer:
      "Yes! StudyAI is fully responsive and works on all devices — desktop, tablet, and mobile. We also have dedicated iOS and Android apps available for download so you can study on the go.",
  },
  {
    question: "What is the AI Chat Tutor and how does it work?",
    answer:
      "The AI Chat Tutor is your personal AI study assistant. After uploading your material, you can ask it any question about the content — it will explain concepts, give examples, quiz you, and guide you through difficult topics in real time.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel anytime with no questions asked. If you cancel a paid plan, you will retain access until the end of your current billing period. We never charge cancellation fees.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = function(index) {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.section} id="faq">

      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.badge}>
            ✦ FAQ
          </div>
          <h2 className={styles.title}>
            Frequently asked
            <br />
            <span className={styles.gradientText}>questions</span>
          </h2>
          <p className={styles.subtitle}>
            Everything you need to know about StudyAI.
            Can't find your answer? Contact our support team.
          </p>
        </div>

        {/* FAQ List */}
        <div className={styles.faqList}>
          {faqs.map(function(faq, index) {
            return (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={function() { handleToggle(index); }}
                index={index}
              />
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className={styles.bottomCta}>
          <p className={styles.bottomText}>
            Still have questions?
          </p>
          <a href="#" className={styles.contactBtn}>
            Contact Support
          </a>
        </div>

      </div>
    </section>
  );
}