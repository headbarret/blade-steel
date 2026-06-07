import React, { useState } from 'react';

const HOURS = [
  { day: 'ПН — ВС', time: '10:00 — 21:00' },
];

const CONTACTS = [
  { label: 'Телефон', value: '+7 (999) 000-00-00', href: 'tel:+79990000000', icon: '☎' },
  { label: 'Telegram', value: '@bladeandsteel', href: 'https://t.me/bladeandsteel', icon: '✈' },
  { label: 'Instagram', value: '@blade.steel', href: 'https://instagram.com/blade.steel', icon: '◉' },
];

export default function Booking() {
  const [mapHovered, setMapHovered] = useState(false);

  return (
    <section id="booking" style={styles.section} className="section-clip-top">
      <div style={styles.inner}>
        {/* Header */}
        <div style={styles.header}>
          <span className="section-label">// бронирование</span>
          <h2 className="section-title">ЗАНЯТЬ КРЕСЛО</h2>
          <p style={styles.quote}>
            «Настоящие мужчины не записываются.<br />
            Они выбирают время и приходят.»
          </p>
        </div>

        <div style={styles.grid}>
          {/* Left: map + hours */}
          <div style={styles.leftCol}>
            {/* Map placeholder */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.mapLink}
              onMouseEnter={() => setMapHovered(true)}
              onMouseLeave={() => setMapHovered(false)}
            >
              <div style={{
                ...styles.mapBox,
                borderColor: mapHovered ? 'rgba(255,127,0,0.5)' : 'rgba(192,192,192,0.08)',
              }}>
                {/* Grid lines to simulate map */}
                <div style={styles.mapGrid}>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} style={{ ...styles.mapGridLine, top: `${(i + 1) * 12.5}%` }} />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <div key={i} style={{ ...styles.mapGridLineV, left: `${(i + 1) * 12.5}%` }} />
                  ))}
                </div>

                {/* Pin */}
                <div style={styles.mapPin}>
                  <div style={styles.pinDot} />
                  <div style={styles.pinRing} />
                  <div style={styles.pinLabel}>BLADE & STEEL</div>
                </div>

                {/* Hover overlay */}
                <div style={{ ...styles.mapOverlay, opacity: mapHovered ? 1 : 0 }}>
                  <span style={styles.mapOverlayText}>↗ Открыть в Google Maps</span>
                </div>
              </div>
            </a>

            {/* Hours */}
            <div style={styles.hoursBlock}>
              <div style={styles.hoursLabel}>ВРЕМЯ РАБОТЫ</div>
              {HOURS.map((h, i) => (
                <div key={i} style={styles.hoursRow}>
                  <span style={styles.hoursDay}>{h.day}</span>
                  <span style={styles.hoursDivider} />
                  <span style={styles.hoursTime}>{h.time}</span>
                </div>
              ))}
              <div style={styles.addressBlock}>
                <div style={styles.addressLabel}>АДРЕС</div>
                <div style={styles.addressValue}>ул. Примерная, д. 1, Москва</div>
              </div>
            </div>
          </div>

          {/* Right: CTA + contacts */}
          <div style={styles.rightCol}>
            <div style={styles.ctaBlock}>
              <div style={styles.ctaDecor}>BLADE & STEEL</div>
              <div style={styles.ctaText}>
                Мы не держим в очереди.<br />
                Мы держим стандарт.
              </div>

              <div style={styles.ctaBtns}>
                <a
                  href="https://t.me/bladeandsteel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-metal"
                  style={styles.mainBtn}
                >
                  ЗАНЯТЬ КРЕСЛО — TELEGRAM
                </a>
                <a
                  href="https://wa.me/79990000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-metal"
                  style={styles.secondBtn}
                >
                  WHATSAPP
                </a>
              </div>
            </div>

            {/* Contacts */}
            <div style={styles.contactsList}>
              {CONTACTS.map((c) => (
                <a key={c.label} href={c.href} style={styles.contactItem} target="_blank" rel="noopener noreferrer">
                  <div style={styles.contactIcon}>{c.icon}</div>
                  <div>
                    <div style={styles.contactLabel}>{c.label}</div>
                    <div style={styles.contactValue}>{c.value}</div>
                  </div>
                  <div style={styles.contactArrow}>→</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div style={styles.footer}>
        <span style={styles.footerLogo}>BLADE & STEEL</span>
        <span style={styles.footerCopy}>© 2024 — Хирургическая точность</span>
        <span style={styles.footerRight}>PREMIUM BARBERSHOP</span>
      </div>

      <style>{`
        @keyframes pinPulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; }
        }
      `}</style>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#1C1817',
    paddingTop: 120,
    paddingBottom: 0,
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 40px 80px',
  },
  header: {
    marginBottom: 72,
  },
  quote: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 14,
    color: 'rgba(192,192,192,0.5)',
    lineHeight: 1.8,
    fontStyle: 'italic',
    marginTop: 16,
    borderLeft: '2px solid rgba(255,127,0,0.3)',
    paddingLeft: 20,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 60,
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  mapLink: {
    textDecoration: 'none',
    display: 'block',
  },
  mapBox: {
    height: 280,
    background: '#1A1A1B',
    border: '1px solid',
    borderColor: 'rgba(192,192,192,0.08)',
    position: 'relative',
    overflow: 'hidden',
    transition: 'border-color 0.35s',
    cursor: 'pointer',
    clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))',
  },
  mapGrid: {
    position: 'absolute',
    inset: 0,
  },
  mapGridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    background: 'rgba(255,255,255,0.03)',
  },
  mapGridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    background: 'rgba(255,255,255,0.03)',
  },
  mapPin: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  pinDot: {
    width: 12,
    height: 12,
    borderRadius: '50%',
    background: '#FF7F00',
    position: 'relative',
    zIndex: 2,
  },
  pinRing: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 12,
    height: 12,
    borderRadius: '50%',
    border: '2px solid rgba(255,127,0,0.4)',
    animation: 'pinPulse 2s infinite',
    zIndex: 1,
  },
  pinLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    letterSpacing: '0.2em',
    color: '#FF7F00',
    background: 'rgba(26,26,27,0.9)',
    padding: '4px 10px',
    border: '1px solid rgba(255,127,0,0.3)',
    whiteSpace: 'nowrap',
  },
  mapOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(255,127,0,0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.3s',
  },
  mapOverlayText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: '0.15em',
    color: '#FF7F00',
  },
  hoursBlock: {
    padding: '24px',
    background: 'rgba(26,26,27,0.5)',
    border: '1px solid rgba(192,192,192,0.06)',
  },
  hoursLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.3em',
    color: 'rgba(255,127,0,0.5)',
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  hoursRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  hoursDay: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: 'rgba(192,192,192,0.6)',
    letterSpacing: '0.1em',
    minWidth: 100,
  },
  hoursDivider: {
    flex: 1,
    height: 1,
    background: 'rgba(192,192,192,0.08)',
  },
  hoursTime: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 16,
    fontWeight: 700,
    color: '#E8E8E8',
    letterSpacing: '0.05em',
  },
  addressBlock: {
    marginTop: 20,
    paddingTop: 20,
    borderTop: '1px solid rgba(192,192,192,0.06)',
  },
  addressLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.3em',
    color: 'rgba(192,192,192,0.35)',
    marginBottom: 6,
  },
  addressValue: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: '#C0C0C0',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 32,
  },
  ctaBlock: {
    padding: '40px 36px',
    background: 'rgba(255,127,0,0.03)',
    border: '1px solid rgba(255,127,0,0.12)',
    clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
  },
  ctaDecor: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 11,
    letterSpacing: '0.4em',
    color: 'rgba(255,127,0,0.2)',
    marginBottom: 20,
  },
  ctaText: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 15,
    color: '#C0C0C0',
    lineHeight: 1.8,
    marginBottom: 32,
  },
  ctaBtns: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  mainBtn: {
    textAlign: 'center',
    display: 'block',
    padding: '16px 24px',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#fff',
    background: 'linear-gradient(135deg, #2a2a2b, #3a3a3b, #1a1a1b)',
    border: '1px solid #FF7F00',
    textDecoration: 'none',
    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
    transition: 'all 0.35s',
    position: 'relative',
    overflow: 'hidden',
  },
  secondBtn: {
    textAlign: 'center',
    display: 'block',
    padding: '14px 24px',
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'rgba(192,192,192,0.7)',
    background: 'transparent',
    border: '1px solid rgba(192,192,192,0.2)',
    textDecoration: 'none',
    clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
    transition: 'all 0.35s',
  },
  contactsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '14px 16px',
    border: '1px solid rgba(192,192,192,0.06)',
    textDecoration: 'none',
    transition: 'all 0.3s',
    cursor: 'pointer',
    background: 'transparent',
  },
  contactIcon: {
    fontSize: 16,
    color: '#FF7F00',
    width: 28,
    textAlign: 'center',
    flexShrink: 0,
  },
  contactLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.2em',
    color: 'rgba(192,192,192,0.35)',
    marginBottom: 2,
  },
  contactValue: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 13,
    color: '#C0C0C0',
  },
  contactArrow: {
    marginLeft: 'auto',
    color: 'rgba(255,127,0,0.3)',
    fontSize: 14,
    fontFamily: "'JetBrains Mono', monospace",
  },
  footer: {
    borderTop: '1px solid rgba(192,192,192,0.06)',
    padding: '20px 40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '100%',
  },
  footerLogo: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 14,
    fontWeight: 900,
    color: 'rgba(255,127,0,0.4)',
    letterSpacing: '0.2em',
  },
  footerCopy: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(192,192,192,0.2)',
    letterSpacing: '0.1em',
  },
  footerRight: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(192,192,192,0.2)',
    letterSpacing: '0.25em',
  },
};
