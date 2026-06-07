import React, { useState } from 'react';

const IMG = process.env.PUBLIC_URL + '/images/';

const GALLERY = [
  {
    id: 'classic',
    title: 'Классика',
    subtitle: 'Строгий стиль',
    tools: ['паста высокой фиксации', 'бальзам для кожи'],
    file: 'gallery-classic.jpg',
  },
  {
    id: 'fade',
    title: 'Армейский фейд',
    subtitle: 'Военная архитектура',
    tools: ['матирующая глина', 'тонизирующий лосьон'],
    file: 'gallery-fade.jpg',
  },
  {
    id: 'beard',
    title: 'Брутальная борода',
    subtitle: 'Объём и форма',
    tools: ['масло для бороды', 'воск для усов'],
    file: 'gallery-beard.jpg',
  },
  {
    id: 'texture',
    title: 'Текстурный топ',
    subtitle: 'Небрежная укладка',
    tools: ['солевой спрей', 'сухой шампунь'],
    file: 'gallery-texture.jpg',
  },
  {
    id: 'shave',
    title: 'Чистое бритьё',
    subtitle: 'Кожа как первый снег',
    tools: ['горячий компресс', 'послебритьевой бальзам'],
    file: 'gallery-shave.jpg',
  },
];

function PlaceholderImg({ label }) {
  return (
    <div className="img-placeholder" style={{ width: '100%', height: '100%' }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ width: 36, height: 36, opacity: 0.15 }}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <span style={styles.phLabel}>{label}</span>
    </div>
  );
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" style={styles.section}>
      <div style={styles.inner}>
        <div style={styles.header}>
          <span className="section-label">// работы</span>
          <h2 className="section-title">ГАЛЕРЕЯ</h2>
        </div>

        <div style={styles.track}>
          {GALLERY.map((item) => (
            <GalleryItem
              key={item.id}
              item={item}
              onClick={() => setLightbox(item)}
            />
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
      )}
    </section>
  );
}

function GalleryItem({ item, onClick }) {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        ...styles.item,
        transform: hovered ? 'scale(1.03)' : 'scale(1)',
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!loaded && <PlaceholderImg label={item.file} />}
      <img
        src={IMG + item.file}
        alt={item.title}
        style={{ ...styles.itemImg, display: loaded ? 'block' : 'none' }}
        onLoad={() => setLoaded(true)}
      />
      <div style={styles.itemOverlayBase}>
        <div style={styles.overlayTitle}>{item.title}</div>
        <div style={styles.overlaySubtitle}>{item.subtitle}</div>
      </div>
      <div style={{ ...styles.itemOverlayHover, opacity: hovered ? 1 : 0 }}>
        <div style={styles.overlayClick}>нажмите для просмотра</div>
      </div>
    </div>
  );
}

function Lightbox({ item, onClose }) {
  const [loaded, setLoaded] = useState(false);

  React.useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div style={styles.lightbox} onClick={onClose}>
      <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
        <button style={styles.closeBtn} onClick={onClose}>✕</button>

        <div style={styles.lightboxImg}>
          {!loaded && (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#222' }}>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: 'rgba(192,192,192,0.3)', letterSpacing: '0.2em' }}>LOADING...</div>
            </div>
          )}
          <img
            src={IMG + item.file}
            alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: loaded ? 'block' : 'none' }}
            onLoad={() => setLoaded(true)}
          />
        </div>

        <div style={styles.lightboxInfo}>
          <div style={styles.lbTag}>BLADE & STEEL</div>
          <h3 style={styles.lbTitle}>{item.title}</h3>
          <div style={styles.lbSub}>{item.subtitle}</div>
          <div style={styles.lbDivider} />
          <div style={styles.lbToolsLabel}>ИСПОЛЬЗОВАННЫЕ СРЕДСТВА:</div>
          {item.tools.map((tool, i) => (
            <div key={i} style={styles.lbTool}>
              <span style={styles.lbBullet}>▸</span> {tool}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  section: {
    backgroundColor: '#1C1817',
    padding: '100px 0 120px',
    position: 'relative',
  },
  inner: {
    maxWidth: 1400,
    margin: '0 auto',
    padding: '0 60px',
  },
  header: {
    marginBottom: 48,
  },
  track: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: 16,
  },
  item: {
    position: 'relative',
    height: 420,
    cursor: 'pointer',
    transition: 'transform 0.3s ease',
    overflow: 'hidden',
  },
  itemImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  itemOverlayBase: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(26,26,27,0.85) 0%, rgba(26,26,27,0.1) 50%, transparent 100%)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    padding: 20,
  },
  overlayTitle: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 18,
    fontWeight: 700,
    color: '#E8E8E8',
    marginBottom: 4,
  },
  overlaySubtitle: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 10,
    color: '#FF7F00',
    letterSpacing: '0.1em',
  },
  itemOverlayHover: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(255,127,0,0.07)',
    display: 'flex',
    alignItems: 'flex-end',
    padding: 20,
    paddingBottom: 64,
    transition: 'opacity 0.3s ease',
  },
  overlayClick: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    color: 'rgba(192,192,192,0.6)',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
  },
  phLabel: {
    position: 'absolute',
    bottom: 8,
    left: '50%',
    transform: 'translateX(-50%)',
    fontFamily: "'JetBrains Mono',monospace",
    fontSize: 9,
    color: 'rgba(192,192,192,0.25)',
    letterSpacing: '0.1em',
  },
  lightbox: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.92)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backdropFilter: 'blur(8px)',
  },
  lightboxContent: {
    display: 'flex',
    maxWidth: 900,
    width: '100%',
    height: '80vh',
    maxHeight: 600,
    background: '#1A1A1B',
    border: '1px solid rgba(255,127,0,0.2)',
    position: 'relative',
    overflow: 'hidden',
  },
  closeBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    background: 'rgba(255,127,0,0.1)',
    border: '1px solid rgba(255,127,0,0.3)',
    color: '#FF7F00',
    width: 36,
    height: 36,
    cursor: 'pointer',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    fontFamily: "'JetBrains Mono', monospace",
  },
  lightboxImg: {
    flex: '0 0 60%',
    height: '100%',
    overflow: 'hidden',
  },
  lightboxInfo: {
    flex: 1,
    padding: '48px 32px',
    display: 'flex',
    flexDirection: 'column',
  },
  lbTag: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.3em',
    color: 'rgba(255,127,0,0.4)',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  lbTitle: {
    fontFamily: "'Roboto Slab', serif",
    fontSize: 28,
    fontWeight: 900,
    color: '#E8E8E8',
    marginBottom: 8,
  },
  lbSub: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: '#FF7F00',
    letterSpacing: '0.1em',
    marginBottom: 24,
  },
  lbDivider: {
    height: 1,
    background: 'rgba(192,192,192,0.1)',
    marginBottom: 24,
  },
  lbToolsLabel: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 9,
    letterSpacing: '0.25em',
    color: 'rgba(192,192,192,0.35)',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  lbTool: {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: 12,
    color: '#C0C0C0',
    marginBottom: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  lbBullet: {
    color: '#FF7F00',
    fontSize: 10,
  },
};
