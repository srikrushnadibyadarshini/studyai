import styles from "./Pricing.module.css";
import {
  RiCheckLine,
  RiCloseLine,
  RiVipCrownLine,
  RiArrowRightLine,
} from "react-icons/ri";

export default function PricingCard(props) {
  const plan   = props.plan;
  const annual = props.annual;
  const price  = annual ? plan.annualPrice : plan.monthlyPrice;

  return (
    <div
      className={
        plan.popular
          ? styles.card + " " + styles.cardPopular
          : styles.card
      }
      style={{
        borderColor: plan.border,
        "--glow": plan.glow,
        "--color": plan.color,
      }}
    >

      {/* Popular badge */}
      {plan.popular && (
        <div className={styles.popularBadge}>
          <RiVipCrownLine />
          Most Popular
        </div>
      )}

      {/* Plan name + desc */}
      <div className={styles.planTop}>
        <h3
          className={styles.planName}
          style={{ color: plan.color }}
        >
          {plan.name}
        </h3>
        <p className={styles.planDesc}>{plan.desc}</p>
      </div>

      {/* Price */}
      <div className={styles.priceRow}>
        <span className={styles.currency}>$</span>
        <span className={styles.price}>{price}</span>
        <span className={styles.period}>
          / {annual ? "mo, billed annually" : "month"}
        </span>
      </div>

      {/* Annual savings note */}
      {annual && plan.annualPrice > 0 && (
        <div className={styles.savingsNote}>
          🎉 You save ${(plan.monthlyPrice - plan.annualPrice) * 12}/year
        </div>
      )}

      {/* CTA Button */}
      <button
        className={
          plan.popular
            ? styles.btnPrimary
            : styles.btnSecondary
        }
        style={
          plan.popular
            ? {}
            : { borderColor: plan.border, color: plan.color }
        }
      >
        {plan.cta}
        <RiArrowRightLine className={styles.btnArrow} />
      </button>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Features list */}
      <ul className={styles.featureList}>
        {plan.features.map(function(feature, i) {
          return (
            <li
              key={i}
              className={
                feature.included
                  ? styles.featureItem
                  : styles.featureItemDisabled
              }
            >
              <span
                className={
                  feature.included
                    ? styles.featureIcon
                    : styles.featureIconDisabled
                }
                style={
                  feature.included
                    ? { color: plan.color, background: plan.bg }
                    : {}
                }
              >
                {feature.included
                  ? <RiCheckLine />
                  : <RiCloseLine />
                }
              </span>
              <span className={styles.featureText}>
                {feature.text}
              </span>
            </li>
          );
        })}
      </ul>

    </div>
  );
}