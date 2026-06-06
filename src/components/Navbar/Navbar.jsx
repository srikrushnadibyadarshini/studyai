import { useState, useEffect } from "react";
import {
  RiBrainLine,
  RiMenuLine,
  RiCloseLine,
  RiArrowRightLine,
} from "react-icons/ri";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Features",     href: "#features"    },
  { label: "How it Works", href: "#howitworks"  },
  { label: "Pricing",      href: "#pricing"     },
  { label: "Testimonials", href: "#testimonials"},
  { label: "FAQ",          href: "#faq"         },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNav = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
    
    // smooth scroll to section
  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>

        {/* Logo */}
        <a href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <RiBrainLine />
          </div>
          <span className={styles.logoText}>
            Study<span className={styles.logoAccent}>AI</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className={styles.navLinks}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                activeLink === link.href
                  ? `${styles.navLink} ${styles.active}`
                  : styles.navLink
              }
              onClick={() => handleNav(link.href)}
            >
              {link.label}
              <span className={styles.linkUnderline} />
            </a>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className={styles.ctaGroup}>
          <a href="#" className={styles.btnGhost}>
            Log In
          </a>
          <a href="#" className={styles.btnPrimary}>
            Get Started
            <RiArrowRightLine className={styles.btnArrow} />
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <RiCloseLine /> : <RiMenuLine />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={
          menuOpen
            ? `${styles.mobileMenu} ${styles.mobileOpen}`
            : styles.mobileMenu
        }
      >
        <nav className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => handleNav(link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.mobileCta}>
          <a href="#" className={styles.btnGhostFull}>
            Log In
          </a>
          <a href="#" className={styles.btnPrimaryFull}>
            Get Started Free
            <RiArrowRightLine />
          </a>
        </div>
      </div>

    </header>
  );
}