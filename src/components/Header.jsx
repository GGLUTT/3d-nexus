import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'About Club',       href: '#features' },
  { label: 'VIP Rooms',        href: '#features' },
  { label: 'Reviews',          href: '#reviews'  },
  { label: 'Book Now',         href: '#cta', highlight: true },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '12px 0' : '20px 0',
        background: scrolled ? 'rgba(9,9,11,0.75)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 5vw',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* ── Logo ─────────────────────────────────── */}
        <motion.a
          href="#"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
            pointerEvents: 'auto',
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt="Nexus Game Club"
              style={{ height: 56, width: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </motion.a>

        {/* ── Desktop nav ───────────────────────────── */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
          className="desktop-nav"
        >
          {navLinks.map((link, i) =>
            link.highlight ? (
              <a
                key={i}
                href={link.href}
                className="btn-primary pointer-events-auto"
                style={{ marginLeft: 12, padding: '9px 22px', fontSize: '0.9rem', borderRadius: 12, textDecoration: 'none' }}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={i}
                href={link.href}
                style={{
                  padding: '8px 16px',
                  color: '#9ca3af',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  borderRadius: 10,
                  transition: 'color 0.2s, background 0.2s',
                  pointerEvents: 'auto',
                }}
                onMouseEnter={e => { e.currentTarget.style.color='#fff'; e.currentTarget.style.background='rgba(255,255,255,0.06)' }}
                onMouseLeave={e => { e.currentTarget.style.color='#9ca3af'; e.currentTarget.style.background='transparent' }}
              >
                {link.label}
              </a>
            )
          )}
        </motion.nav>

        {/* ── Burger (mobile) ───────────────────────── */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            width: 40,
            height: 40,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            display: 'none',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            borderRadius: 10,
            pointerEvents: 'auto',
          }}
          className="burger-btn"
          aria-label="Menu"
        >
          <span style={{ width: 22, height: 2, background: '#fff', borderRadius: 2, display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
          <span style={{ width: 22, height: 2, background: '#fff', borderRadius: 2, display: 'block', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
          <span style={{ width: 22, height: 2, background: '#fff', borderRadius: 2, display: 'block', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
        </button>
      </div>

      {/* ── Mobile menu ───────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              overflow: 'hidden',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(9,9,11,0.95)',
              backdropFilter: 'blur(24px)',
            }}
          >
            <div style={{ padding: '16px 5vw', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '12px 16px',
                    borderRadius: 12,
                    textDecoration: 'none',
                    pointerEvents: 'auto',
                    ...(link.highlight ? {
                      background: 'linear-gradient(135deg,#7c3aed,#a855f7,#ec4899)',
                      color: '#fff',
                      fontWeight: 700,
                      textAlign: 'center',
                      marginTop: 8,
                    } : {
                      color: '#9ca3af',
                      fontWeight: 500,
                    })
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* responsive styles injected via style tag */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger-btn  { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
