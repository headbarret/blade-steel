import React, { useState } from 'react';

const SERVICES = [
  {
    id: 'cut',
    title: 'Архитектура стрижки',
    time: '45 мин',
    includes: ['мойка', 'уход', 'компресс'],
    price: '3 500 ₽',
    icon: '✂',
    desc: 'Классическая стрижка с хирургической точностью. Мы не просто стрижём — мы выстраиваем пропорции.',
    tag: '01',
  },
  {
    id: 'beard',
    title: 'Скульптура бороды',
    time: '30 мин',
    includes: ['горячее полотенце', 'масла', 'воск'],
    price: '2 500 ₽',
    icon: '◈',
    desc: 'Борода — это не волосы на лице. Это архитектура, требующая формы, объёма и характера.',
    tag: '02',
  },
  {
    id: 'shave',
    title: 'Бритьё опасной бритвой',
    time: '40 мин',
    includes: ['трёхпроходное', 'бальзам', 'компресс'],
    price: '3 000 ₽',
    icon: '⚔',
    desc: 'Настоящий ритуал. Три прохода, горячий компресс — и кожа как первый снег.',
    tag: '03',
  },
  {
    id: 'full',
    title: 'Full Package',
    time: '90 мин',
    includes: ['стрижка', 'борода', 'уход'],
    price: '5 500 ₽',
    icon: '◉',
    desc: 'Полная трансформация. Выходишь другим человеком. Или наконец — собой.',
    tag: '04',
    featured: true,
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="services" style={styles.section}>
      <div style={styles.inner}>
        <div style={styles.header}>
          <span className="section-label">// услуги</span>
          <h2 className="section-title">ПРЕЙСКУРАНТ</h2>
          <p className="section-subtitle">Наведите на карточку, чтобы вскрыть состав.</p>
        </div>

        <div style={styles.grid}>
          {SERVICES.map((s) => {
            const isHovered = hovered === s.id;
            return (
              <div
                key={s.id}
                style={{
                  ...styles.card,
                  ...(s.featured ? styles.cardFeatured : {}),
                }}
                onMouseEnter={() => setHovered(s.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Blade flash effect */}
                <div style={{
                  ...styles.bladeFlash,
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? 'translateX(200%)' : 'translateX(-100%)',
                }} />

                {/* Front face */}
                <div style={{
                  ...styles.face,
                  ...styles.faceFront,
                  opacity: isHovered ? 0 : 1,
                  transform: isHovered ? 'translateY(-8px)' : 'translateY(0)',
                }}>
                  <div style={styles.serviceIcon}>{s.icon}</div>
                  <div style={styles.serviceTag}>{s.tag}</div>
                  <h3 style={{ ...styles.serviceTitle, color: s.featured ? '#FF7F00' : '#E8E8E8' }}>{s.title}</h3>
                  <div style={styles.serviceDesc}>{s.desc}</div>
                  <div style={styles.priceLarge}>{s.price}</div>
                </div>

                {/* Back face */}
                <div style={{
                  ...styles.face,
                  ...styles.faceBack,
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? 'translateY(0)' : 'translateY(12px)',
                }}>
                  <div style={styles.sliceLine} />

                  <div style={styles.backTop}>
                    <div style={styles.backTag}>{s.tag}</div>
                    <h3 style={styles.backTitle}>{s.title}</h3>
                    <div style={styles.timeBadge}>
                      <span style={styles.timeIcon}>◷</span>
                      {s.time}
                    </div>
                  </div>

                  <div style={styles.backBottom}>
                    <div style={styles.includesLabel}>СОСТАВ:</div>
                    <ul style={styles.includesList}>
                      {s.includes.map((item, i) => (
                        <li key={i} style={styles.includesItem}>
                          <span style={styles.bullet}>▸</span>{item}
                        </li>
                      ))}
                    </ul>
                    <div style={styles.priceRow}>
                      <span style={styles.priceLabel}>ЦЕНА</span>
                      <span style={styles.priceValue}>{s.price}</span>
                    </div>
                    <a href="#booking" className="btn-metal" style={styles.bookBtn}>
                      Записаться
                    </a>
                  </div>
                </div>

                {s.featured && (
                  <div style={styles.featuredBadge}>BEST VALUE</div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes bladeSlash {
          0% { transform: translateX(-100%); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(250%); opacity: 0; }
        }
      `}</style>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: '#1A1A1B',
    padding: '120px 0',
    position: 'relative',
    zIndex: 2,
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 40px',
  },
  header: {
    textAlign: 'center',
    marginBottom: 64,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 2,
  },
  card: {
    position: 'relative',
    height: 320,
    background: '#1C1817',
    border: 'none',
    outline: 'none',
    overflow: 'hidden',
    cursor: 'pointer',
  },
  cardFeatured: {
    // no border, just slightly different bg
    background: '#1e1b18',
  },
  bladeFlash: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '40%',
    height: '100%',
    background: 'linear-gradient(105deg, transparent 20%, rgba(255,200,80,0.18) 45%, rgba(255,255,255,0.22) 50%, rgba(255,200,80,0.18) 55%, transparent 80%)',
    pointerEvents: 'none',
    zIndex: 30,
    transition: 'transform 0.45s ease, opacity 0.15s ease',
    willChange: 'transform',
  },
  face: {
    position: 'absolute',
    inset: 0,
    padding: '36px 32px',
    display: 'flex',
    flexDirection: 'column',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  },
  faceFront: {
    justifyContent: 'space-between',
  },
  faceBack: {
    padding: 0,
  },
  serviceIcon: {
    fontSize: 32,
    color: 'rgba(255,127,0,0.4)',
    marginBottom: 4,
  },
  serviceTag: {
    position: 'absolute',
    top: 24,
    right: 28,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: 'rgba(192,192,192,0.2)',
    letterSpacing: '0.2em',
  },
  serviceTitle: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 22,
    fontWeight: 700,
    lineHeight: 1.2,
    marginBottom: 8,
  },
  serviceDesc: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: 'rgba(192,192,192,0.5)',
    lineHeight: 1.6,
    flex: 1,
  },
  priceLarge: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 28,
    fontWeight: 900,
    color: '#FF7F00',
    marginTop: 8,
  },
  sliceLine: {
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    height: 1,
    background: 'linear-gradient(to right, transparent, rgba(255,127,0,0.5), transparent)',
    zIndex: 5,
  },
  backTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    padding: '24px 28px 16px',
    background: 'rgba(255,127,0,0.04)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  backTag: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    color: 'rgba(255,127,0,0.4)',
    letterSpacing: '0.3em',
  },
  backTitle: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 18,
    fontWeight: 700,
    color: '#E8E8E8',
  },
  timeBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: '#FF7F00',
    letterSpacing: '0.1em',
  },
  timeIcon: {
    fontSize: 14,
  },
  backBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '50%',
    padding: '16px 28px 24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  includesLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.25em',
    color: 'rgba(192,192,192,0.35)',
    marginBottom: 6,
  },
  includesList: {
    listStyle: 'none',
    display: 'flex',
    gap: 12,
    flex: 1,
  },
  includesItem: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 11,
    color: '#C0C0C0',
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  bullet: {
    color: '#FF7F00',
    fontSize: 8,
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTop: '1px solid rgba(192,192,192,0.08)',
  },
  priceLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.25em',
    color: 'rgba(192,192,192,0.4)',
  },
  priceValue: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 22,
    fontWeight: 900,
    color: '#FF7F00',
  },
  bookBtn: {
    display: 'block',
    textAlign: 'center',
    marginTop: 8,
    padding: '10px 24px',
    fontSize: 10,
    letterSpacing: '0.2em',
    fontFamily: "'JetBrains Mono', monospace",
    fontWeight: 700,
    textTransform: 'uppercase',
    color: '#fff',
    background: 'rgba(255,127,0,0.12)',
    border: '1px solid rgba(255,127,0,0.4)',
    textDecoration: 'none',
    clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
  },
  featuredBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.2em',
    color: '#1A1A1B',
    background: '#FF7F00',
    padding: '4px 12px 4px 8px',
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 6px 100%)',
    zIndex: 10,
  },
};
