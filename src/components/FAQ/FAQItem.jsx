import { useRef, useEffect, useState } from "react";
import styles from "./FAQ.module.css";
import { RiAddLine, RiSubtractLine } from "react-icons/ri";

export default function FAQItem(props) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(function() {
    if (props.isOpen) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [props.isOpen]);

  return (
    <div
      className={
        props.isOpen
          ? styles.item + " " + styles.itemOpen
          : styles.item
      }
    >
      {/* Question row */}
      <button
        className={styles.question}
        onClick={props.onToggle}
      >
        {/* Index number */}
        <span className={styles.questionNumber}>
          {String(props.index + 1).padStart(2, "0")}
        </span>

        {/* Question text */}
        <span className={styles.questionText}>
          {props.question}
        </span>

        {/* Toggle icon */}
        <span
          className={
            props.isOpen
              ? styles.iconWrap + " " + styles.iconWrapOpen
              : styles.iconWrap
          }
        >
          {props.isOpen
            ? <RiSubtractLine />
            : <RiAddLine />
          }
        </span>
      </button>

      {/* Answer — animated height */}
      <div
        className={styles.answerWrap}
        style={{ height: height + "px" }}
      >
        <div className={styles.answer} ref={contentRef}>
          <p className={styles.answerText}>
            {props.answer}
          </p>
        </div>
      </div>

    </div>
  );
}