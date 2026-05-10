"use client";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = ["Home", "Shop", "Skin Care", "Makeup", "Hair Care", "About Us", "Blogs"];
const CATEGORIES = ["Skin Care", "Makeup", "Hair Care", "Fragrances", "Nail Care", "Body Care", "Eye Care", "Lip Care"];

/* ── SVG icon components ─────────────────────── */

const IconFacebook = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const IconTwitterX = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const IconLinkedIn = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);
const IconYouTube = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#1B3A1F"/>
  </svg>
);
const IconInstagram = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

/* Category SVG icons */
const IconSkinCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 2a9 9 0 1 0 9 9"/>
    <path d="M12 6v6l3 3"/>
    <path d="M18 3l2 2-2 2"/>
    <path d="M22 3l-2 2"/>
  </svg>
);
const IconMakeup = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 2C9 2 7 5 7 8c0 3 2 5 5 5s5-2 5-5c0-3-2-6-5-6z"/>
    <path d="M12 13v9"/>
    <path d="M9 22h6"/>
  </svg>
);
const IconHairCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M9 3C5 3 3 6 3 9c0 4 3 6 6 8 1 .5 2 1 3 1s2-.5 3-1c3-2 6-4 6-8 0-3-2-6-6-6"/>
    <path d="M9 3c0 3 3 5 3 9"/>
    <path d="M15 3c0 3-3 5-3 9"/>
  </svg>
);
const IconFragrances = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M9 3h6v3a3 3 0 0 1 3 3v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a3 3 0 0 1 3-3V3z"/>
    <path d="M9 3l1.5-2h3L15 3"/>
    <line x1="12" y1="11" x2="12" y2="17"/>
    <line x1="9" y1="14" x2="15" y2="14"/>
  </svg>
);
const IconNailCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M18 3H6C4.9 3 4 3.9 4 5v2c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/>
    <path d="M12 9v12"/>
    <path d="M8 9l-2 12"/>
    <path d="M16 9l2 12"/>
  </svg>
);
const IconBodyCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M8 3h8l1 6H7L8 3z"/>
    <path d="M7 9l-2 12h14L17 9"/>
    <line x1="12" y1="9" x2="12" y2="21"/>
  </svg>
);
const IconEyeCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconLipCare = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 5c-4 0-8 2-8 5 0 4 3 8 8 8s8-4 8-8c0-3-4-5-8-5z"/>
    <path d="M8 10c1 1 2.5 1.5 4 1.5s3-.5 4-1.5"/>
  </svg>
);

const CAT_ICONS = [
  <IconSkinCare key="skin" />,
  <IconMakeup key="makeup" />,
  <IconHairCare key="hair" />,
  <IconFragrances key="frag" />,
  <IconNailCare key="nail" />,
  <IconBodyCare key="body" />,
  <IconEyeCare key="eye" />,
  <IconLipCare key="lip" />,
];

const IconPhone = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L7.91 8.91A16 16 0 0 0 15 15.91l.91-.91a2 2 0 0 1 2.11-.45c.91.32 1.85.56 2.81.68A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const IconLeaf = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1B3A1F" strokeWidth="2">
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
);

const IconArrow = ({ color = "#A89240", size = 13 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

/* ── Main component ──────────────────────────── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="top-bar">
        <span className="top-bar__phone">
          <IconPhone />
          Call Us: <strong>+123-456-789</strong>
        </span>
        <span className="top-bar__promo">
          Sign up and <strong>GET 20% OFF</strong> for your first order.{" "}
          <a href="#">Sign up now</a>
        </span>
        <div className="top-bar__social">
          <a href="#" aria-label="Facebook"><IconFacebook /></a>
          <a href="#" aria-label="X / Twitter"><IconTwitterX /></a>
          <a href="#" aria-label="LinkedIn"><IconLinkedIn /></a>
          <a href="#" aria-label="YouTube"><IconYouTube /></a>
          <a href="#" aria-label="Instagram"><IconInstagram /></a>
        </div>
      </div>

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <a href="/" className="navbar__logo">
          <div className="navbar__logo-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8 2 4 5 4 9c0 5 8 13 8 13s8-8 8-13c0-4-3.6-7-8-7z" fill="#A89240"/>
            </svg>
          </div>
          <span className="navbar__logo-text">Beauty Shop</span>
        </a>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className={link === "Home" ? "active" : ""}>{link}</a>
            </li>
          ))}
        </ul>

        <div className="navbar__icons">
          <button className="navbar__icon-btn" aria-label="Search">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Wishlist">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Cart">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Account">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </button>
          <button className="hamburger" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)}>
        <div className="mobile-menu__panel" onClick={e => e.stopPropagation()}>
          <button className="mobile-menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
          <a href="/" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none", marginBottom: "20px" }}>
            <div className="navbar__logo-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8 2 4 5 4 9c0 5 8 13 8 13s8-8 8-13c0-4-3.6-7-8-7z" fill="#A89240"/>
              </svg>
            </div>
            <span className="navbar__logo-text">Beauty Shop</span>
          </a>
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" onClick={() => setMenuOpen(false)}>{link}</a>
          ))}
        </div>
      </div>

      {/* ── HERO SECTION ── */}
      <section className="hero">
        <div className="hero__circle" aria-hidden="true" />

        <div className="hero__content">
          {/* Trust badge */}
          <div className="hero__badge">
            <IconLeaf />
            <span>Glow with Confidence, Shop with Trust</span>
          </div>

          <h1 className="hero__heading">
            Your Ultimate <em>Beauty</em>
            <br />
            <em>&amp; Cosmetics</em> Hub
          </h1>

          <p className="hero__desc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
            tempor incididunt ut labore et dolore.
          </p>

          <div className="hero__ctas">
            <a href="#" className="btn-primary">
              Shop Now
              <IconArrow color="white" size={16} />
            </a>
            <a href="#" className="btn-text">View All Products</a>
          </div>

          {/* Sparkles as SVG stars */}
          <div className="hero__sparkles" aria-hidden="true">
            <svg className="sparkle" width="16" height="16" viewBox="0 0 24 24" fill="#A89240">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
            </svg>
            <svg className="sparkle" width="10" height="10" viewBox="0 0 24 24" fill="#A89240">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
            </svg>
            <svg className="sparkle" width="13" height="13" viewBox="0 0 24 24" fill="#A89240">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/>
            </svg>
          </div>
        </div>

        {/* RIGHT: Image */}
        <div className="hero__visual">
          <Image
            src="/hero-woman.png"
            alt="Beautiful woman with white towel showcasing skincare"
            width={500}
            height={520}
            priority
            className="hero__img"
          />

          <div className="hero__organic-badge">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#A89240" strokeWidth="1.5" style={{ marginBottom: "2px" }}>
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
            </svg>
            <span>100%<br />Organic</span>
          </div>

          <div className="float-badge float-badge--delivery">
            <div className="float-badge__icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                <rect x="1" y="3" width="15" height="13" rx="1"/>
                <path d="M16 8h4l3 3v5h-7V8z"/>
                <circle cx="5.5" cy="18.5" r="2.5"/>
                <circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <div>
              <div className="float-badge__title">Fast Delivery</div>
              <div className="float-badge__sub">Within 24 hours</div>
            </div>
          </div>

          <div className="float-badge float-badge--payment">
            <div className="float-badge__icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            <div>
              <div className="float-badge__title">Secure Payment</div>
              <div className="float-badge__sub">100% Protected</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY STRIP ── */}
      <div className="cat-strip" role="navigation" aria-label="Product categories">
        <div className="marquee-track">
          {[...CATEGORIES, ...CATEGORIES].map((cat, i) => (
            <a key={i} href="#" className="cat-item">
              <span className="cat-item__icon">{CAT_ICONS[i % 8]}</span>
              {cat}
              <IconArrow color="#A89240" size={13} />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
