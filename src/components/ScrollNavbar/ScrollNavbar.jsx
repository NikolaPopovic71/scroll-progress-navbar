import { useState, useEffect, useCallback } from 'react'
import styles from './ScrollNavbar.module.css'

const CIRCUMFERENCE = 2 * Math.PI * 9 // r = 9

/**
 * ScrollNavbar
 *
 * A sticky navbar with a built-in scroll-progress indicator.
 * Shows a circular SVG ring + percentage on the right side and
 * an optional thin progress bar along the bottom edge.
 *
 * On mobile (≤ 600px): CTA is hidden, a burger button appears instead.
 * Clicking it opens a slide-in drawer with all nav links + CTA inside.
 */
export default function ScrollNavbar({
  logo = 'MyApp',
  logoMark = null,
  links = [],
  ctaLabel = 'Get in touch',
  ctaHref = '#contact',
  accentColor = '#1D9E75',
  showProgressBar = true,
}) {
  const [scrollPct, setScrollPct] = useState(0)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight
      if (total <= 0) return
      setScrollPct(Math.min(Math.round((window.scrollY / total) * 100), 100))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const offset = CIRCUMFERENCE * (1 - scrollPct / 100)

  return (
    <>
      <header
        className={styles.navbar}
        style={{ '--accent': accentColor }}
      >
        {showProgressBar && (
          <div
            className={styles.progressBar}
            style={{ width: `${scrollPct}%` }}
            role="presentation"
          />
        )}

        {/* ── Logo ── */}
        <div className={styles.logo}>
          {logoMark ? (
            <div className={styles.logoMark}>{logoMark}</div>
          ) : (
            <div className={styles.logoMark}>
              <svg viewBox="0 0 14 14" width="14" height="14" fill="white">
                <path d="M7 1L2 4v6l5 3 5-3V4z" />
              </svg>
            </div>
          )}
          <span>{logo}</span>
        </div>

        {/* ── Desktop nav links ── */}
        {links.length > 0 && (
          <nav className={styles.links} aria-label="Primary navigation">
            {links.map(({ label, href }) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        )}

        {/* ── Right side ── */}
        <div className={styles.right}>
          {/* Scroll progress badge — always visible */}
          <div
            className={styles.badge}
            role="progressbar"
            aria-valuenow={scrollPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Page scrolled ${scrollPct}%`}
          >
            <svg viewBox="0 0 22 22" width="22" height="22" aria-hidden="true">
              <circle
                cx="11" cy="11" r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className={styles.ringBg}
              />
              <circle
                cx="11" cy="11" r="9"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={offset}
                style={{
                  transform: 'rotate(-90deg)',
                  transformOrigin: '50% 50%',
                  transition: 'stroke-dashoffset 0.25s ease',
                }}
              />
            </svg>
            <span className={styles.pct}>{scrollPct}%</span>
          </div>

          {/* CTA — desktop only */}
          {ctaLabel && (
            <a href={ctaHref} className={styles.cta}>
              {ctaLabel}
            </a>
          )}

          {/* Burger — mobile only */}
          <button
            className={styles.burger}
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
          >
            <span className={`${styles.burgerLine} ${drawerOpen ? styles.burgerTop : ''}`} />
            <span className={`${styles.burgerLine} ${drawerOpen ? styles.burgerMid : ''}`} />
            <span className={`${styles.burgerLine} ${drawerOpen ? styles.burgerBot : ''}`} />
          </button>
        </div>
      </header>

      {/* ── Mobile drawer overlay ── */}
      <div
        className={`${styles.overlay} ${drawerOpen ? styles.overlayVisible : ''}`}
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* ── Mobile drawer panel ── */}
      <nav
        id="mobile-drawer"
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ''}`}
        aria-label="Mobile navigation"
        style={{ '--accent': accentColor }}
      >
        <div className={styles.drawerInner}>
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={styles.drawerLink}
              onClick={closeDrawer}
            >
              {label}
            </a>
          ))}

          {ctaLabel && (
            <a
              href={ctaHref}
              className={styles.drawerCta}
              onClick={closeDrawer}
            >
              {ctaLabel}
            </a>
          )}
        </div>

        {/* Scroll % reminder inside drawer */}
        <p className={styles.drawerPct}>
          {scrollPct}% scrolled
        </p>
      </nav>
    </>
  )
}