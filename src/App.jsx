import React, { useState } from 'react';
import './styles.css';
import Hero from './components/Hero';
import Masters from './components/Masters';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Booking from './components/Booking';

const IMG = process.env.PUBLIC_URL + '/images/';

export default function App() {
  const [masterBg, setMasterBg] = useState(null);
  const [bgLoaded, setBgLoaded] = useState(false);

  const handleMasterBg = (file) => {
    if (file) {
      setMasterBg(file);
      setBgLoaded(false);
    } else {
      setMasterBg(null);
    }
  };

  return (
    <div style={styles.app}>
      {/* Dynamic master background — behind everything */}
      {masterBg && (
        <div style={styles.masterBgWrap}>
          <img
            src={IMG + masterBg}
            alt=""
            style={{
              ...styles.masterBg,
              opacity: bgLoaded ? 0.12 : 0,
            }}
            onLoad={() => setBgLoaded(true)}
          />
          <div style={styles.masterBgOverlay} />
        </div>
      )}

      <Hero />
      <Masters onBgChange={handleMasterBg} />
      <Services />
      <Gallery />
      <Booking />

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.8; transform: scaleY(1); }
          50% { opacity: 0.3; transform: scaleY(0.6); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  app: {
    position: 'relative',
    minHeight: '100vh',
    backgroundColor: '#1A1A1B',
  },
  masterBgWrap: {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    pointerEvents: 'none',
    overflow: 'hidden',
  },
  masterBg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'opacity 0.6s ease',
    filter: 'blur(8px) saturate(0.5)',
    transform: 'scale(1.1)',
  },
  masterBgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at center, rgba(26,26,27,0.6) 0%, rgba(26,26,27,0.95) 100%)',
  },
};
