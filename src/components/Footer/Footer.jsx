import styles from "./Footer.module.css";
import {
  RiBrainLine,
  RiTwitterXLine,
  RiInstagramLine,
  RiLinkedinLine,
  RiGithubLine,
  RiYoutubeLine,
  RiArrowRightLine,
  RiHeartFill,
} from "react-icons/ri";

const footerLinks = [
  {
    heading: "Product",
    links: [
      { label: "Features",     href: "#features"   },
      { label: "How it Works", href: "#howitworks" },
      { label: "Pricing",      href: "#pricing"    },
      { label: "Changelog",    href: "#"           },
      { label: "Roadmap",      href: "#"           },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Documentation", href: "#"    },
      { label: "Blog",          href: "#"    },
      { label: "Tutorials",     href: "#"    },
      { label: "FAQ",           href: "#faq" },
      { label: "Support",       href: "#"    },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us",  href: "#" },
      { label: "Careers",   href: "#" },
      { label: "Press Kit", href: "#" },
      { label: "Contact",   href: "#" },
      { label: "Partners",  href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy",   href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy",    href: "#" },
      { label: "GDPR",             href: "#" },
      { label: "Security",         href: "#" },
    ],
  },
];

const socials = [
  { icon: <RiTwitterXLine />,  href: "#", label: "Twitter"   },
  { icon: <RiInstagramLine />, href: "#", label: "Instagram" },
  { icon: <RiLinkedinLine />,  href: "#", label: "LinkedIn"  },
  { icon: <RiGithubLine />,    href: "#", label: "GitHub"    },
  { icon: <RiYoutubeLine />,   href: "#", label: "YouTube"   },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.topGlow} />

      <div className={styles.container}>

        {/* Top Row */}
        <div className={styles.topRow}>

          {/* Brand Column */}
          <div className={styles.brand}>

            <a href="/" className={styles.logo}>
              <div className={styles.logoIcon}>
                <RiBrainLine />
              </div>
              <span className={styles.logoText}>
                Study<span className={styles.logoAccent}>AI</span>
              </span>
            </a>

            <p className={styles.tagline}>
              The AI-powered learning platform that helps
              students study smarter, not harder.
            </p>

            <div className={styles.newsletter}>
              <p className={styles.newsletterLabel}>
                Get study tips in your inbox
              </p>
              <div className={styles.newsletterRow}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={styles.input}
                />
                <button className={styles.subscribeBtn}>
                  <RiArrowRightLine />
                </button>
              </div>
            </div>

            <div className={styles.socials}>
              {socials.map(function(s) {
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    className={styles.socialBtn}
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                );
              })}
            </div>

          </div>

          {/* Links Grid */}
          <div className={styles.linksGrid}>
            {footerLinks.map(function(col) {
              return (
                <div key={col.heading} className={styles.linkCol}>
                  <h4 className={styles.colHeading}>
                    {col.heading}
                  </h4>
                  <ul className={styles.linkList}>
                    {col.links.map(function(link) {
                      return (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className={styles.link}
                          >
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Bottom Row */}
        <div className={styles.bottomRow}>
          <p className={styles.copyright}>
            © 2025 StudyAI. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with
            <RiHeartFill className={styles.heart} />
            for students everywhere
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>
              Privacy
            </a>
            <a href="#" className={styles.bottomLink}>
              Terms
            </a>
            <a href="#" className={styles.bottomLink}>
              Cookies
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}