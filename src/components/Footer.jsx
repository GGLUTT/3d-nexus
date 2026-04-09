const footerLinks = {
  'Club':        ['About Us','VIP Rooms','Snack Bar','FAQ'],
  'Quick Links': ['Pricing','Book Now','Promotions','Contact'],
}

const socials = [
  {
    name: 'X / Twitter',
    color: '#fff',
    icon: <svg style={{width:18,height:18}} fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.738-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  },
  {
    name: 'Discord',
    color: '#818cf8',
    icon: <svg style={{width:18,height:18}} fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026c.462-.62.874-1.275 1.226-1.963.021-.04.001-.088-.041-.104a13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/></svg>,
  },
  {
    name: 'YouTube',
    color: '#f87171',
    icon: <svg style={{width:18,height:18}} fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
  },
  {
    name: 'Instagram',
    color: '#f472b6',
    icon: <svg style={{width:18,height:18}} fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>,
  },
]

export default function Footer() {
  return (
    <footer className="footer-base">
      {/* Top glow line */}
      <div className="glow-line" />

      {/* Main content */}
      <div style={{ maxWidth:1200, margin:'0 auto', padding:'60px 5vw' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr',
            gap: '40px 48px',
          }}
        >
          {/* Brand column */}
          <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
            {/* Logo */}
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Nexus Game Club"
              style={{ height: 64, width: 'auto', objectFit: 'contain', display: 'block' }}
            />

            <p style={{color:'#6b7280', fontSize:'0.88rem', lineHeight:1.7, maxWidth:280}}>
              Your ideal space to dive into the world of PlayStation gaming and relax with friends. Top-tier games, drinks, and comfort await you.
            </p>

            {/* Socials */}
            <div style={{display:'flex', gap:10}}>
              {socials.map(s => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  style={{
                    width:36, height:36, borderRadius:10, border:'1px solid rgba(255,255,255,0.08)',
                    background:'rgba(255,255,255,0.03)', display:'flex', alignItems:'center',
                    justifyContent:'center', color:'#6b7280', textDecoration:'none',
                    transition:'color 0.2s, transform 0.2s, border-color 0.2s',
                    pointerEvents:'auto'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color=s.color; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.15)' }}
                  onMouseLeave={e => { e.currentTarget.style.color='#6b7280'; e.currentTarget.style.transform='none'; e.currentTarget.style.borderColor='rgba(255,255,255,0.08)' }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat} style={{display:'flex', flexDirection:'column', gap:14}}>
              <h4 style={{color:'#fff', fontWeight:700, fontSize:'0.82rem', textTransform:'uppercase', letterSpacing:'0.15em'}}>{cat}</h4>
              <ul style={{listStyle:'none', display:'flex', flexDirection:'column', gap:10}}>
                {links.map(l => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{color:'#6b7280', fontSize:'0.88rem', textDecoration:'none', transition:'color 0.2s'}}
                      onMouseEnter={e => e.currentTarget.style.color='#a855f7'}
                      onMouseLeave={e => e.currentTarget.style.color='#6b7280'}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{borderTop:'1px solid rgba(255,255,255,0.05)'}}>
        <div
          style={{
            maxWidth:1200, margin:'0 auto', padding:'20px 5vw',
            display:'flex', flexWrap:'wrap', alignItems:'center',
            justifyContent:'space-between', gap:16
          }}
        >
          <p style={{color:'#374151', fontSize:'0.78rem'}}>© 2025 Nexus Club. All rights reserved.</p>

          <div style={{display:'flex', gap:20}}>
            {['Privacy Policy','Terms of Service'].map(t => (
              <a key={t} href="#" style={{color:'#374151', fontSize:'0.78rem', textDecoration:'none', transition:'color 0.2s', pointerEvents:'auto'}}
                onMouseEnter={e => e.currentTarget.style.color='#9ca3af'}
                onMouseLeave={e => e.currentTarget.style.color='#374151'}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
