import React, { useEffect, useRef, useState } from 'react';

const IMG = process.env.PUBLIC_URL + '/images/';

function PlaceholderImg({ label }) {
  return (
    <div className="img-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span style={styles.placeholderLabel}>{label}</span>
    </div>
  );
}

export default function Hero() {
  const [progress, setProgress] = useState(0);
  const [razorLoaded, setRazorLoaded] = useState(false);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // progress: 0 at top, 1 when section is scrolled through
      const p = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
      setProgress(p);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Panels slide outward as user scrolls
  const panelOffset = progress * 55;
  // Title fades in after 30% scroll
  const titleOpacity = Math.max(0, Math.min(1, (progress - 0.3) / 0.5));
  // Static name fades out as title appears
  const staticOpacity = Math.max(0, 1 - progress * 2.5);

  return (
    <section id="hero" ref={sectionRef} style={styles.section}>
      {/* Sticky viewport — stays in view while section scrolls */}
      <div style={styles.sticky}>
        {/* Left panel */}
        <div style={{ ...styles.panel, transform: `translateX(-${panelOffset}px)` }}>
          {!razorLoaded && <PlaceholderImg label="razor.jpg" />}
          <img
            src={IMG + 'razor.jpg'}
            alt="Опасная бритва"
            style={{ ...styles.panelImg, display: razorLoaded ? 'block' : 'none' }}
            onLoad={() => setRazorLoaded(true)}
          />
          <div style={styles.overlayLeft} />
          <div style={styles.panelTag}>— СТАЛЬ</div>
        </div>

        {/* Right panel */}
        <div style={{ ...styles.panel, transform: `translateX(${panelOffset}px)` }}>
          {!portraitLoaded && <PlaceholderImg label="hero-portrait.jpg" />}
          <img
            src={IMG + 'hero-portrait.jpg'}
            alt="Мужской образ"
            style={{ ...styles.panelImg, display: portraitLoaded ? 'block' : 'none' }}
            onLoad={() => setPortraitLoaded(true)}
          />
          <div style={styles.overlayRight} />
          <div style={{ ...styles.panelTag, right: 32, left: 'auto' }}>КЛИНОК —</div>
        </div>

        {/* Center divider line */}
        <div style={styles.centerLine} />

        {/* Static title — visible at start */}
        <div style={{ ...styles.staticTitle, opacity: staticOpacity, pointerEvents: staticOpacity < 0.1 ? 'none' : 'auto' }}>
          <div style={styles.staticName}>BLADE & STEEL</div>
          <div style={styles.staticSub}>PREMIUM BARBERSHOP</div>
        </div>

        {/* Main title — appears on scroll */}
        <div style={{
          ...styles.titleBlock,
          opacity: titleOpacity,
          transform: `translateY(${(1 - titleOpacity) * 20}px)`,
          pointerEvents: titleOpacity < 0.1 ? 'none' : 'auto',
        }}>
          <h1 style={styles.heroTitle}>
            <span style={styles.titleLine1}>BLADE & STEEL</span>
            <span style={styles.titleSeparator}>▸</span>
            <span style={styles.titleLine2}>МУЖЧИНЫ НЕ УХАЖИВАЮТ.</span>
            <span style={styles.titleLine2}>ОНИ ПРИВОДЯТ</span>
            <span style={styles.titleLine2}>ОРУЖИЕ В ПОРЯДОК</span>
          </h1>
          <a href="#booking" style={styles.heroBtn} className="btn-metal">
            Занять кресло
          </a>
        </div>

        {/* Scroll hint */}
        <div style={{ ...styles.scrollHint, opacity: progress > 0.08 ? 0 : 1 }}>
          <div style={styles.scrollLine} />
          <span style={styles.scrollText}>SCROLL</span>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    position: 'relative',
    height: '250vh',
    backgroundColor: '#1A1A1B',
  },
  sticky: {
    position: 'sticky',
    top: 0,
    height: '100vh',
    display: 'flex',
    overflow: 'hidden',
  },
  panel: {
    flex: '0 0 50%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
    willChange: 'transform',
    transition: 'transform 0.06s linear',
  },
  panelImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  overlayLeft: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to right, rgba(26,26,27,0.55) 0%, rgba(26,26,27,0.1) 50%, transparent 100%)',
    pointerEvents: 'none',
  },
  overlayRight: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to left, rgba(26,26,27,0.55) 0%, rgba(26,26,27,0.1) 50%, transparent 100%)',
    pointerEvents: 'none',
  },
  panelTag: {
    position: 'absolute',
    bottom: 32,
    left: 32,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: '0.3em',
    color: 'rgba(192,192,192,0.4)',
    textTransform: 'uppercase',
  },
  centerLine: {
    position: 'absolute',
    top: 0,
    left: '50%',
    width: 1,
    height: '100%',
    background: 'linear-gradient(to bottom, transparent, rgba(255,127,0,0.3) 30%, rgba(255,127,0,0.3) 70%, transparent)',
    pointerEvents: 'none',
    zIndex: 5,
  },
  staticTitle: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    zIndex: 10,
    transition: 'opacity 0.15s',
  },
  staticName: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 'clamp(36px, 7vw, 72px)',
    fontWeight: 900,
    color: '#E8E8E8',
    letterSpacing: '0.2em',
    textShadow: '0 2px 40px rgba(0,0,0,0.8), 0 0 80px rgba(255,127,0,0.25)',
  },
  staticSub: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    letterSpacing: '0.5em',
    color: '#FF7F00',
    marginTop: 12,
  },
  titleBlock: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
    padding: '0 40px',
    transition: 'opacity 0.1s, transform 0.1s',
  },
  heroTitle: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: 40,
    gap: 4,
  },
  titleLine1: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 'clamp(28px, 6vw, 64px)',
    fontWeight: 900,
    color: '#E8E8E8',
    letterSpacing: '0.15em',
    textShadow: '0 4px 60px rgba(0,0,0,0.9)',
    display: 'block',
    lineHeight: 1,
  },
  titleSeparator: {
    color: '#FF7F00',
    fontSize: 24,
    margin: '8px 0',
    display: 'block',
  },
  titleLine2: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 'clamp(11px, 1.5vw, 16px)',
    fontWeight: 400,
    color: '#C0C0C0',
    letterSpacing: '0.18em',
    display: 'block',
    lineHeight: 1.8,
    textShadow: '0 2px 20px rgba(0,0,0,0.9)',
  },
  heroBtn: {
    position: 'relative',
    display: 'inline-block',
    padding: '16px 48px',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.25em',
    textTransform: 'uppercase',
    color: '#fff',
    background: 'linear-gradient(135deg, #2a2a2b 0%, #3a3a3b 40%, #1a1a1b 100%)',
    border: '1px solid #FF7F00',
    textDecoration: 'none',
    cursor: 'pointer',
    overflow: 'hidden',
    clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
    transition: 'border-color 0.35s, transform 0.2s, box-shadow 0.35s',
  },
  scrollHint: {
    position: 'absolute',
    bottom: 40,
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    zIndex: 50,
    transition: 'opacity 0.4s',
    pointerEvents: 'none',
  },
  scrollLine: {
    width: 1,
    height: 40,
    background: 'linear-gradient(to bottom, rgba(255,127,0,0.8), transparent)',
    animation: 'scrollPulse 2s infinite',
  },
  scrollText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.4em',
    color: 'rgba(192,192,192,0.4)',
    textTransform: 'uppercase',
  },
  placeholderLabel: {
    position: 'absolute',
    bottom: 12,
    left: '50%',
    transform: 'translateX(-50%)',
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    color: 'rgba(192,192,192,0.3)',
    letterSpacing: '0.1em',
    zIndex: 1,
  },
};
