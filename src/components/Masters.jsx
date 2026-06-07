import React, { useState } from 'react';

const IMG = process.env.PUBLIC_URL + '/images/';

const MASTERS = [
  {
    id: 'artem',
    name: 'Артём',
    spec: 'Классика и бритва',
    style: 'Old School, фейды',
    exp: '8 лет опыта',
    photo: 'master-artem.jpg',
    workplace: 'workplace-artem.jpg',
    tag: '01',
  },
  {
    id: 'sergey',
    name: 'Сергей',
    spec: 'Современные стрижки',
    style: 'Архитектурные формы, скульптурная борода',
    exp: '6 лет опыта',
    photo: 'master-sergey.jpg',
    workplace: 'workplace-sergey.jpg',
    tag: '02',
  },
  {
    id: 'denis',
    name: 'Денис',
    spec: 'Моделирование бороды',
    style: 'Тени, переходы, 1500+ бород',
    exp: '10 лет опыта',
    photo: 'master-denis.jpg',
    workplace: 'workplace-denis.jpg',
    tag: '03',
  },
];

function PlaceholderCircle() {
  return (
    <div style={styles.avatarPlaceholder}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: 32, height: 32, opacity: 0.2 }}>
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    </div>
  );
}

function MasterPhoto({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <PlaceholderCircle />}
      <img
        src={src}
        alt={alt}
        style={{ ...styles.avatar, display: loaded ? 'block' : 'none' }}
        onLoad={() => setLoaded(true)}
      />
    </>
  );
}

export default function Masters({ onBgChange }) {
  const [active, setActive] = useState(null);

  const handleEnter = (master) => {
    setActive(master.id);
    onBgChange(master.workplace);
  };

  const handleLeave = () => {
    setActive(null);
    onBgChange(null);
  };

  return (
    <section id="masters" style={styles.section}>
      <div style={styles.inner}>
        <div style={styles.header}>
          <span className="section-label">// мастера</span>
          <h2 className="section-title">НАШИ ХИРУРГИ</h2>
          <p className="section-subtitle">Каждый мастер — отдельная философия. Выберите своего.</p>
        </div>

        <div style={styles.grid}>
          {MASTERS.map((master) => {
            const isActive = active === master.id;
            return (
              <div
                key={master.id}
                style={{
                  ...styles.card,
                  ...(isActive ? styles.cardActive : {}),
                }}
                onMouseEnter={() => handleEnter(master)}
                onMouseLeave={handleLeave}
              >
                {/* Blade flash on hover */}
                <div style={{
                  ...styles.bladeFlash,
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? 'translateX(300%)' : 'translateX(-100%)',
                }} />

                {/* Tag */}
                <div style={styles.tag}>{master.tag}</div>

                {/* Avatar */}
                <div style={{
                  ...styles.avatarRing,
                  ...(isActive ? styles.avatarRingActive : {}),
                }}>
                  <div style={styles.avatarWrap}>
                    <MasterPhoto src={IMG + master.photo} alt={master.name} />
                    <div style={{ ...styles.avatarGlow, opacity: isActive ? 1 : 0 }} />
                  </div>
                </div>

                {/* Info */}
                <div style={styles.info}>
                  <h3 style={styles.name}>{master.name}</h3>
                  <div style={styles.spec}>{master.spec}</div>
                  <div style={styles.divider} />
                  <div style={styles.styleLabel}>Любимый стиль</div>
                  <div style={{ ...styles.styleValue, color: isActive ? '#FF7F00' : '#C0C0C0' }}>
                    {master.style}
                  </div>
                  <div style={styles.exp}>{master.exp}</div>
                </div>

                {/* Bottom accent line */}
                <div style={{
                  ...styles.bottomLine,
                  transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                }} />
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#1C1817',
    padding: '100px 0 120px',
    position: 'relative',
    zIndex: 1,
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 40px',
  },
  header: {
    textAlign: 'center',
    marginBottom: 72,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 32,
  },
  card: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 24px 36px',
    background: 'rgba(26,26,27,0.5)',
    border: 'none',
    cursor: 'pointer',
    overflow: 'hidden',
    transition: 'background 0.4s ease, transform 0.4s ease, box-shadow 0.4s ease',
    clipPath: 'polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)',
  },
  cardActive: {
    background: 'rgba(255,127,0,0.05)',
    transform: 'translateY(-6px)',
    boxShadow: '0 24px 60px rgba(0,0,0,0.4)',
  },
  bladeFlash: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '35%',
    height: '100%',
    background: 'linear-gradient(105deg, transparent 15%, rgba(255,200,80,0.12) 40%, rgba(255,255,255,0.28) 50%, rgba(255,200,80,0.12) 60%, transparent 85%)',
    pointerEvents: 'none',
    zIndex: 20,
    transition: 'transform 0.5s ease, opacity 0.2s ease',
    willChange: 'transform',
  },
  tag: {
    position: 'absolute',
    top: 16,
    right: 20,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(255,127,0,0.3)',
    letterSpacing: '0.2em',
  },
  avatarRing: {
    width: 140,
    height: 140,
    borderRadius: '50%',
    padding: 3,
    background: 'conic-gradient(rgba(192,192,192,0.15) 0deg, rgba(192,192,192,0.05) 360deg)',
    marginBottom: 28,
    transition: 'background 0.4s ease',
    position: 'relative',
  },
  avatarRingActive: {
    background: 'conic-gradient(#FF7F00 0deg, rgba(255,127,0,0.1) 180deg, #FF7F00 360deg)',
    animation: 'ringRotate 3s linear infinite',
  },
  avatarWrap: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    overflow: 'hidden',
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
    display: 'block',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #222, #2a2a2a)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarGlow: {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,127,0,0.15) 0%, transparent 70%)',
    transition: 'opacity 0.4s',
  },
  info: {
    textAlign: 'center',
    width: '100%',
  },
  name: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 24,
    fontWeight: 700,
    color: '#E8E8E8',
    marginBottom: 6,
  },
  spec: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    letterSpacing: '0.1em',
    color: '#FF7F00',
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  divider: {
    width: 40,
    height: 1,
    background: 'rgba(192,192,192,0.15)',
    margin: '0 auto 16px',
  },
  styleLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.25em',
    color: 'rgba(192,192,192,0.4)',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  styleValue: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    lineHeight: 1.5,
    transition: 'color 0.4s',
    marginBottom: 16,
  },
  exp: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(192,192,192,0.3)',
    letterSpacing: '0.15em',
  },
  bottomLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    background: 'linear-gradient(to right, transparent, #FF7F00, transparent)',
    transition: 'transform 0.4s ease',
    transformOrigin: 'left',
  },
};
