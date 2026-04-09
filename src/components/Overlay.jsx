import { motion } from 'framer-motion'

/* ── Animation variants ────────────────────────── */
const fadeUp = {
  initial:     { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, amount: 0.15 },
  transition:  { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}
const child = {
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
}

/* ── Data ──────────────────────────────────────── */
const features = [
  {
    icon: <svg style={{width:24,height:24}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>,
    bg:     'rgba(59,130,246,0.1)',
    border: 'rgba(59,130,246,0.25)',
    hoverBorder: 'rgba(59,130,246,0.55)',
    color:  '#60a5fa',
    label:  'PS5 & 4K Gaming',
    desc:   'State-of-the-art PlayStation 5 consoles and massive 4K screens for maximum immersion.',
  },
  {
    icon: <svg style={{width:24,height:24}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>,
    bg:     'rgba(168,85,247,0.08)',
    border: 'rgba(168,85,247,0.25)',
    hoverBorder: 'rgba(168,85,247,0.55)',
    color:  '#c084fc',
    label:  'VIP Rooms',
    desc:   'Private soundproof zones for you and your friends with comfortable sofas.',
  },
  {
    icon: <svg style={{width:24,height:24}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
    bg:     'rgba(168,85,247,0.1)',
    border: 'rgba(168,85,247,0.25)',
    hoverBorder: 'rgba(168,85,247,0.55)',
    color:  '#c084fc',
    label:  'Chillout & Bar',
    desc:   'Cool drinks, tasty snacks, and premium hookahs served right to your gaming spot.',
  },
]

const stats = [
  { value: '50+', label: 'Top Games', sub: 'Hits already installed', color: '#60a5fa' },
  { value: '20+', label: 'PS5 Arenas',  sub: 'No queues or waiting',  color: '#c084fc' },
  { value: '4.9★', label: 'Rating',     sub: 'Based on 2,847 reviews', color: '#facc15' },
]

const reviews = [
  { name:'Mortal_Kombat_Fan', tag:'Fighting Game Fan',     av:'M', grad:'linear-gradient(135deg,#7c3aed,#ec4899)', stars:5, text:'Awesome place! We come with friends every weekend to play Mortal Kombat. The vibe is fire, controllers are in perfect condition, everything is flawless.' },
  { name:'FIFA_Pro',  tag:'Tournament Player',av:'F', grad:'linear-gradient(135deg,#06b6d4,#3b82f6)', stars:5, text:'Great screens, absolutely no input lag. VIP rooms are top-tier for a group. Plus, the bar is super convenient, you don\'t get distracted.' },
  { name:'Cyber_Girl',tag:'Gamer',  av:'C', grad:'linear-gradient(135deg,#f97316,#ef4444)', stars:5, text:'Beautiful neon lighting, great for photos and even better for playing. The club is always clean and the staff is super friendly.' },
]

function Stars({ n = 5 }) {
  return (
    <div style={{ display:'flex', gap:2 }}>
      {Array.from({length:n}).map((_,i) => (
        <svg key={i} style={{width:16,height:16,color:'#facc15'}} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────────── */
export default function Overlay() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          SEC 1 — HERO
      ═══════════════════════════════════════════ */}
      <section
        id="hero"
        className="section-base"
        style={{ justifyContent: 'flex-start' }}
      >
        {/* glow blobs */}
        <div className="blob" style={{ width:600, height:600, top:'10%', left:'-15%', background:'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)', animation:'blob-float 8s ease-in-out infinite' }} />
        <div className="blob" style={{ width:300, height:300, top:'40%', left:'20%', background:'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)', animation:'blob-float 11s ease-in-out infinite reverse' }} />

        <div style={{ maxWidth: 680, width:'100%', position:'relative', zIndex:1 }}>
          <motion.div
            initial={{ opacity:0, y:40 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.8, ease:[0.22,1,0.36,1] }}
            style={{ display:'flex', flexDirection:'column', gap:36 }}
          >
            {/* Badge */}
            <div className="badge" style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.3)', color:'#93c5fd', alignSelf:'flex-start' }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'#3b82f6', animation:'pulse-dot 2s ease-in-out infinite', flexShrink:0, display:'inline-block' }} />
              Premium PlayStation Club
            </div>

            {/* Heading */}
            <div>
              <h1
                className="font-orbitron"
                style={{ fontWeight:900, lineHeight:1, marginBottom:0 }}
              >
                <span
                  className="text-grad-purple"
                  style={{ display:'block', fontSize:'clamp(3.8rem, 9vw, 8rem)', marginBottom:2 }}
                >NEXUS</span>
                <span
                  style={{ display:'block', color:'rgba(255,255,255,0.85)', fontSize:'clamp(1.6rem, 3.8vw, 3.4rem)', fontWeight:700, letterSpacing:'0.08em' }}
                >GAME CLUB</span>
                <span
                  style={{
                    display:'block',
                    fontSize:'clamp(0.7rem, 1.5vw, 1.1rem)',
                    color:'transparent',
                    WebkitTextStroke:'1px rgba(99,179,237,0.55)',
                    letterSpacing:'0.3em',
                    marginTop:8,
                    fontWeight:400,
                  }}
                >PS5 LOUNGE</span>
              </h1>
            </div>

            {/* Subtitle */}
            <p style={{ fontSize:'clamp(1rem,1.6vw,1.25rem)', color:'#d1d5db', lineHeight:1.7, maxWidth:540 }}>
              Your ultimate space to dive into the world of gaming.{' '}
              <span style={{ color:'#93c5fd', fontWeight:700 }}>
                The best games, VIP rooms, bar and atmosphere.
              </span>
            </p>

            {/* Buttons */}
            <div style={{ display:'flex', gap:14, flexWrap:'wrap' }}>
              <button className="btn-primary pointer-events-auto">
                <svg style={{width:20,height:20,flexShrink:0}} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Book a Spot
              </button>
              <button className="btn-ghost pointer-events-auto">
                Prices & Rooms
              </button>
            </div>

            {/* Trust row */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:'12px 24px', paddingTop:4 }}>
              {[['🚀','Fast Internet'], ['🛋️','Comfort Zones'], ['🍹','Bar & Hookah'], ['🎮','New Games']].map(([ic, tx]) => (
                <div key={tx} style={{ display:'flex', alignItems:'center', gap:8, fontSize:'0.85rem', color:'#9ca3af' }}>
                  <span>{ic}</span><span>{tx}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>


      </section>

      {/* ═══════════════════════════════════════════
          SEC 2 — FEATURES / GTA RP
      ═══════════════════════════════════════════ */}
      <section
        id="features"
        className="section-base"
        style={{ justifyContent:'flex-end' }}
      >
        {/* right glow */}
        <div className="blob" style={{ width:700, height:700, top:'20%', right:'-20%', background:'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)', animation:'blob-float 9s ease-in-out infinite' }} />

        <div style={{ maxWidth:620, width:'100%', position:'relative', zIndex:1 }}>
          <motion.div {...fadeUp} style={{ display:'flex', flexDirection:'column', gap:36, textAlign:'right', alignItems:'flex-end' }}>

            {/* Badge */}
            <div className="badge" style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.3)', color:'#60a5fa' }}>
              Your Chill Zone
            </div>

            {/* Heading */}
            <div>
              <h2
                className="font-orbitron"
                style={{ fontWeight:900, lineHeight:1.1, fontSize:'clamp(2.4rem,5.5vw,5rem)' }}
              >
                <span style={{ display:'block', color:'#fff', marginBottom:6 }}>Created for</span>
                <span className="text-grad-cyan" style={{ display:'block', color:'#3b82f6', WebkitTextFillColor:'#3b82f6' }}>GAMERS</span>
              </h2>
            </div>

            <p style={{ fontSize:'clamp(0.95rem,1.4vw,1.15rem)', color:'#d1d5db', lineHeight:1.7 }}>
              When you just want to relax or crush your friends in FIFA, you need a space with the right vibe.{' '}
              <span style={{ color:'#60a5fa', fontWeight:700 }}>Neon lights, cozy sofas</span> and cold drinks are waiting for you.
            </p>

            {/* Feature cards */}
            <div style={{ display:'flex', flexDirection:'column', gap:12, width:'100%' }}>
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  {...fadeUp}
                  transition={{ duration:0.6, delay: i*0.1, ease:[0.22,1,0.36,1] }}
                  whileHover={{ y: -6 }}
                  className="glass feature-card"
                  style={{ background:f.bg, borderColor:f.border }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = f.hoverBorder}
                  onMouseLeave={e => e.currentTarget.style.borderColor = f.border}
                >
                  <div style={{ textAlign:'right', flex:1 }}>
                    <div style={{ color:'#fff', fontWeight:700, fontSize:'1rem', marginBottom:4 }}>{f.label}</div>
                    <div style={{ color:'#9ca3af', fontSize:'0.85rem', lineHeight:1.5 }}>{f.desc}</div>
                  </div>
                  <div style={{ width:52, height:52, flexShrink:0, borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(255,255,255,0.06)', color:f.color }}>
                    {f.icon}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Specs strip */}
            <div style={{ display:'flex', gap:32, paddingTop:8 }}>
              {[['24/7','Working Hours'],['Wi-Fi 6','Internet'],['50+','Top Hits']].map(([val, lab]) => (
                <div key={lab} style={{ textAlign:'right' }}>
                  <div className="font-orbitron" style={{ color:'#fff', fontWeight:800, fontSize:'1.1rem' }}>{val}</div>
                  <div style={{ color:'#6b7280', fontSize:'0.7rem', textTransform:'uppercase', letterSpacing:'0.12em', marginTop:2 }}>{lab}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          GALLERY — VISUAL SHOWCASE
      ═══════════════════════════════════════════ */}
      <section style={{ position:'relative', padding:'100px 6vw', overflow:'hidden' }}>
        <div className="blob" style={{ width:800, height:800, top:'50%', left:'50%', transform:'translate(-50%,-50%)', background:'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', pointerEvents:'none' }} />

        <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', flexDirection:'column', gap:52 }}>

          <motion.div {...fadeUp} style={{ display:'flex', flexDirection:'column', gap:14, alignItems:'center', textAlign:'center' }}>
            <div className="badge" style={{ background:'rgba(168,85,247,0.1)', border:'1px solid rgba(168,85,247,0.3)', color:'#c084fc' }}>
              Our Space
            </div>
            <h2 className="font-orbitron" style={{ fontWeight:900, fontSize:'clamp(2rem,5vw,4rem)', color:'#fff', lineHeight:1.1 }}>
              The Setup.{' '}
              <span className="text-grad-purple">The Vibe.</span>
            </h2>
            <p style={{ color:'#6b7280', fontSize:'clamp(0.9rem,1.3vw,1.05rem)', maxWidth:460, lineHeight:1.7 }}>
              Every corner built for one thing — the perfect gaming experience.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.4fr 1fr',
              gridTemplateRows: '270px 270px',
              gap: 14,
            }}
          >
            {[
              { src:`${import.meta.env.BASE_URL}phone.png`, label:'Nexus Club App',title:'Book via Mobile', row:'1 / 3', col:'1 / 2', accent:'#a855f7' },
              { src:`${import.meta.env.BASE_URL}mac.png`,   label:'Workstation',   title:'Mac Zone',        row:'1 / 2', col:'2 / 3', accent:'#60a5fa' },
              { src:`${import.meta.env.BASE_URL}pc.png`,    label:'CS:GO & FPS',  title:'Gaming Screens',  row:'2 / 3', col:'2 / 3', accent:'#f97316' },
            ].map(({ src, label, title, row, col, accent }) => (
              <div
                key={src}
                style={{
                  gridRow: row, gridColumn: col,
                  borderRadius: 24, overflow: 'hidden',
                  position: 'relative', cursor: 'pointer',
                  border: '1px solid rgba(255,255,255,0.06)',
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)',
                  transition: 'transform 0.15s ease, border-color 0.3s',
                  willChange: 'transform',
                }}
                onMouseMove={e => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const x = (e.clientX - rect.left) / rect.width  - 0.5
                  const y = (e.clientY - rect.top)  / rect.height - 0.5
                  e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.025)`
                  e.currentTarget.style.borderColor = `${accent}66`
                  e.currentTarget.style.transition = 'border-color 0.1s'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.transition = 'transform 0.5s ease, border-color 0.3s'
                }}
              >
                <img
                  src={src}
                  alt={title}
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block', pointerEvents:'none' }}
                />
                {/* bottom gradient */}
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.05) 55%, transparent 100%)', pointerEvents:'none' }} />
                {/* top-right corner glow */}
                <div style={{ position:'absolute', top:0, right:0, width:100, height:100, background:`radial-gradient(circle at top right, ${accent}28 0%, transparent 70%)`, pointerEvents:'none' }} />
                {/* label */}
                <div style={{ position:'absolute', bottom:22, left:22, pointerEvents:'none' }}>
                  <div style={{ fontSize:'0.65rem', color:accent, textTransform:'uppercase', letterSpacing:'0.25em', fontWeight:700, marginBottom:5 }}>{label}</div>
                  <div className="font-orbitron" style={{ color:'#fff', fontWeight:800, fontSize:'1rem' }}>{title}</div>
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SEC 3 — RAGE-QUIT + CTA
      ═══════════════════════════════════════════ */}
      <section
        id="reviews"
        className="section-base"
        style={{ justifyContent:'center' }}
      >
        {/* center glow */}
        <div className="blob" style={{ width:900, height:900, top:'50%', left:'50%', transform:'translate(-50%,-50%)', background:'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 60%)', pointerEvents:'none' }} />

        <div style={{ maxWidth:1100, width:'100%', position:'relative', zIndex:1, display:'flex', flexDirection:'column', gap:72, alignItems:'center' }}>

          {/* Hero text */}
          <motion.div {...fadeUp} style={{ textAlign:'center', display:'flex', flexDirection:'column', gap:20, alignItems:'center' }}>
            <div className="badge" style={{ background:'rgba(249,115,22,0.1)', border:'1px solid rgba(249,115,22,0.3)', color:'#fdba74' }}>
              <svg style={{width:14,height:14}} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd"/>
              </svg>
              MAXIMUM Atmosphere
            </div>

            <h2
              className="font-orbitron"
              style={{ fontWeight:900, lineHeight:1, fontSize:'clamp(2.8rem, 7vw, 6rem)' }}
            >
              <span className="text-grad-fire" style={{ display:'block' }}>THE PLACE WHERE</span>
              <span style={{ display:'block', color:'#fff', fontSize:'0.45em', marginTop:16 }}>TIME STOPS</span>
            </h2>

            <p style={{ fontSize:'clamp(0.95rem,1.4vw,1.15rem)', color:'#d1d5db', maxWidth:640, lineHeight:1.7 }}>
              Forget your worries. Grab a controller and dive into the game. Are you ready for the next round?{' '}
              <span style={{ color:'#fb923c', fontWeight:700 }}>Gather your squad.</span>
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeUp} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px,1fr))', gap:16, width:'100%', maxWidth:780 }}>
            {stats.map((s, i) => (
              <div
                key={i}
                className="glass stat-card"
                style={{ border:'1px solid rgba(255,255,255,0.07)' }}
              >
                <div className="font-orbitron" style={{ fontSize:'clamp(2.5rem,5vw,3.5rem)', fontWeight:900, color:s.color, marginBottom:8 }}>{s.value}</div>
                <div style={{ color:'#fff', fontWeight:700, marginBottom:4 }}>{s.label}</div>
                <div style={{ color:'#6b7280', fontSize:'0.82rem' }}>{s.sub}</div>
              </div>
            ))}
          </motion.div>

          {/* Reviews */}
          <motion.div {...fadeUp} style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:16, width:'100%' }}>
            {reviews.map((r, i) => (
              <div
                key={i}
                className="glass review-card"
                style={{ border:'1px solid rgba(255,255,255,0.07)', display:'flex', flexDirection:'column', gap:14 }}
              >
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:42, height:42, borderRadius:12, background:r.grad, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'1rem', color:'#fff', flexShrink:0 }}>
                    {r.av}
                  </div>
                  <div>
                    <div style={{ color:'#fff', fontWeight:700, fontSize:'0.9rem' }}>{r.name}</div>
                    <div style={{ color:'#6b7280', fontSize:'0.78rem' }}>{r.tag}</div>
                  </div>
                </div>
                <Stars n={r.stars} />
                <p style={{ color:'#d1d5db', fontSize:'0.88rem', lineHeight:1.65 }}>"{r.text}"</p>
              </div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div {...fadeUp} id="cta" style={{ textAlign:'center', display:'flex', flexDirection:'column', gap:18, alignItems:'center' }}>
            <button
              className="btn-primary pointer-events-auto animate-glow"
              style={{ fontSize:'1.15rem', padding:'16px 40px', fontFamily:"'Orbitron', monospace" }}
            >
              Book Your Spot
              <span style={{ fontSize:'0.82rem', fontWeight:400, opacity:0.7, fontFamily:"'Outfit', sans-serif", marginLeft: 8 }}>(Grab the best sofas)</span>
            </button>

            <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'8px 20px', fontSize:'0.85rem', color:'#6b7280' }}>
              <span><span style={{color:'#facc15'}}>★★★★★</span> 4.9 / 5.0</span>
              <span>·</span>
              <span>🕒 Open 24/7</span>
              <span>·</span>
              <span>🍻 Bar & Kitchen</span>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  )
}
