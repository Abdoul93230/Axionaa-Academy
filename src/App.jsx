import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useInView } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight, Play, Check, X, ChevronDown,
  Code2, Rocket, Users, TrendingUp, Zap,
  Globe, ShieldCheck, Briefcase, Star,
  BookOpen, Target, Award, Lightbulb,
} from 'lucide-react'
import './App.css'

// ── Inscription ouverte jusqu'à cette date (modifier pour prolonger/rouvrir) ──
const INSCRIPTION_DEADLINE = new Date('2026-08-14T23:59:59')

function useCountdown() {
  const calc = () => {
    const diff = INSCRIPTION_DEADLINE - Date.now()
    if (diff <= 0) return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      expired: false,
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000)  / 60000),
      seconds: Math.floor((diff % 60000)    / 1000),
    }
  }
  const [time, setTime] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

// ── Curseur ───────────────────────────────────────────────────────────────────
function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 300, damping: 28 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 28 })
  const [hovered, setHovered] = useState(false)
  useEffect(() => {
    const move = e => { cursorX.set(e.clientX); cursorY.set(e.clientY) }
    const over = e => { if (e.target.closest('button,a,[data-cursor]')) setHovered(true) }
    const out  = () => setHovered(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); window.removeEventListener('mouseout', out) }
  }, [cursorX, cursorY])
  return <motion.div className="custom-cursor" style={{ x: springX, y: springY, scale: hovered ? 2.2 : 1 }} transition={{ scale: { type: 'spring', stiffness: 300 } }} />
}

// ── Particules ────────────────────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i, x: Math.random() * 100, y: Math.random() * 100,
  size: Math.random() * 3 + 1, duration: Math.random() * 12 + 8,
  delay: Math.random() * 6, opacity: Math.random() * 0.35 + 0.07,
}))
function Particles() {
  return (
    <div className="particles-field">
      {PARTICLES.map(p => (
        <motion.div key={p.id} className="particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
          animate={{ y: [0, -28, 0], opacity: [p.opacity, p.opacity * 1.8, p.opacity] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ── Grid perspective ──────────────────────────────────────────────────────────
function PerspectiveGrid() {
  return (
    <div className="persp-grid-wrap">
      <motion.div className="persp-grid"
        animate={{ backgroundPositionY: ['0%', '100%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

// ── Compteur ──────────────────────────────────────────────────────────────────
function Counter({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState('0')
  useEffect(() => {
    if (!inView) return
    const match = value.match(/^(\d+)(.*)$/)
    if (!match) { setDisplay(value); return }
    const num = parseInt(match[1], 10)
    const suffix = match[2]
    let start = 0; const step = num / 40
    const timer = setInterval(() => {
      start += step
      if (start >= num) { setDisplay(`${num}${suffix}`); clearInterval(timer) }
      else setDisplay(`${Math.floor(start)}${suffix}`)
    }, 28)
    return () => clearInterval(timer)
  }, [inView, value])
  return <span ref={ref}>{display}</span>
}

// ── TiltCard ──────────────────────────────────────────────────────────────────
function TiltCard({ children, className, style, intensity = 10 }) {
  const ref = useRef(null)
  const rotX = useSpring(0, { stiffness: 260, damping: 22 })
  const rotY = useSpring(0, { stiffness: 260, damping: 22 })
  const onMove = useCallback(e => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    rotY.set(((e.clientX - rect.left) / rect.width  - 0.5) * intensity)
    rotX.set(-((e.clientY - rect.top)  / rect.height - 0.5) * (intensity * 0.7))
  }, [rotX, rotY, intensity])
  const onLeave = () => { rotX.set(0); rotY.set(0) }
  return (
    <motion.div ref={ref} className={className} style={{ ...style, rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      onMouseMove={onMove} onMouseLeave={onLeave} data-cursor>
      {children}
    </motion.div>
  )
}

// ── Logo ──────────────────────────────────────────────────────────────────────
function AxionaaLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg width="38" height="42" viewBox="-1 -3 38 42" fill="none">
        <defs>
          <linearGradient id="lg-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a4bff"/><stop offset="100%" stopColor="#00d4ff"/>
          </linearGradient>
          <linearGradient id="lg-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff"/><stop offset="100%" stopColor="#1a4bff"/>
          </linearGradient>
        </defs>
        <path d="M4 32 L14 6 L18 6 L10 32 Z" fill="url(#lg-blue)"/>
        <path d="M22 6 L26 6 L32 32 L26 32 Z" fill="url(#lg-cyan)"/>
        <path d="M7 22 Q18 10 30 18" stroke="url(#lg-blue)" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M30 8 L31 10.5 L33.5 10.5 L31.5 12 L32.3 14.5 L30 13 L27.7 14.5 L28.5 12 L26.5 10.5 L29 10.5 Z" fill="url(#lg-cyan)"/>
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 17, fontWeight: 900, letterSpacing: '-0.3px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>AXIONAA</div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '3px', background: 'linear-gradient(135deg,#1a4bff,#00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ACADEMY</div>
      </div>
    </div>
  )
}

function NavBar({ onCTA }) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <a className="nav-logo" href="#" style={{ textDecoration: 'none' }} onClick={close}><AxionaaLogo /></a>
          {/* Desktop links */}
          <ul className="nav-links">
            <li><a href="#" onClick={e => { e.preventDefault(); navigate('/programme') }}>Programme</a></li>
            {['Pour qui', 'Témoignages', 'Tarif', 'FAQ'].map(l => (
              <li key={l}><a href={`#${l.toLowerCase().replace(' ', '-')}`}>{l}</a></li>
            ))}
            <li>
              <a href="https://www.facebook.com/profile.php?id=61592287036792" target="_blank" rel="noopener noreferrer" className="nav-fb-link">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </li>
          </ul>
          <motion.button className="nav-cta" onClick={onCTA} whileHover={{ scale: 1.05 }} data-cursor>
            S'inscrire
          </motion.button>
          {/* Hamburger */}
          <button className="nav-burger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span className={`burger-line${menuOpen ? ' burger-line--open' : ''}`} />
            <span className={`burger-line${menuOpen ? ' burger-line--open' : ''}`} />
            <span className={`burger-line${menuOpen ? ' burger-line--open' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu"
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
            <ul className="mobile-menu-links">
              <li><a href="#" onClick={e => { e.preventDefault(); navigate('/programme'); close() }}>Programme complet</a></li>
              {['Pour qui', 'Témoignages', 'Tarif', 'FAQ'].map(l => (
                <li key={l}><a href={`#${l.toLowerCase().replace(' ', '-')}`} onClick={close}>{l}</a></li>
              ))}
              <li>
                <a href="https://www.facebook.com/profile.php?id=61592287036792" target="_blank" rel="noopener noreferrer" onClick={close}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  Suivre sur Facebook
                </a>
              </li>
            </ul>
            <button className="mobile-menu-cta btn-primary" onClick={() => { onCTA(); close() }}>
              S'inscrire — 25 000 FCFA <ArrowRight size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Sélecteur téléphone ───────────────────────────────────────────────────────
const COUNTRIES = [
  { flag: '🇳🇪', name: 'Niger',          dial: '+227', digits: 8,  fmt: [2,2,2,2] },
  { flag: '🇲🇱', name: 'Mali',           dial: '+223', digits: 8,  fmt: [2,2,2,2] },
  { flag: '🇸🇳', name: 'Sénégal',        dial: '+221', digits: 9,  fmt: [2,3,2,2] },
  { flag: '🇧🇫', name: 'Burkina Faso',   dial: '+226', digits: 8,  fmt: [2,2,2,2] },
  { flag: '🇨🇮', name: "Côte d'Ivoire", dial: '+225', digits: 10, fmt: [2,2,2,2,2] },
  { flag: '🇧🇯', name: 'Bénin',          dial: '+229', digits: 8,  fmt: [2,2,2,2] },
  { flag: '🇹🇬', name: 'Togo',           dial: '+228', digits: 8,  fmt: [2,2,2,2] },
  { flag: '🇬🇳', name: 'Guinée',         dial: '+224', digits: 9,  fmt: [3,3,3] },
  { flag: '🇫🇷', name: 'France',         dial: '+33',  digits: 9,  fmt: [1,2,2,2,2] },
]

function fmtPhone(digits, fmt) {
  let out = '', pos = 0
  for (let i = 0; i < fmt.length; i++) {
    const chunk = digits.slice(pos, pos + fmt[i])
    if (!chunk) break
    if (i > 0) out += ' '
    out += chunk
    pos += fmt[i]
  }
  return out
}

function PhoneInput({ onChange }) {
  const [open, setOpen]       = useState(false)
  const [country, setCountry] = useState(COUNTRIES[0])
  const [raw, setRaw]         = useState('')
  const wrapRef               = useRef(null)

  useEffect(() => {
    const handler = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleDigits = e => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, country.digits)
    setRaw(digits)
    onChange(digits ? `${country.dial} ${fmtPhone(digits, country.fmt)}` : '')
  }

  const selectCountry = c => {
    setCountry(c); setOpen(false); setRaw('')
    onChange('')
  }

  const formatted = fmtPhone(raw, country.fmt)
  const complete  = raw.length === country.digits
  const placeholder = country.fmt.map(n => 'X'.repeat(n)).join(' ')

  return (
    <div className="phone-wrap" ref={wrapRef}>
      <div className={`phone-field${complete ? ' phone-field--ok' : ''}`}>
        <button type="button" className="phone-dial-btn" onClick={() => setOpen(o => !o)} data-cursor>
          <span>{country.flag}</span>
          <span className="phone-dial-code">{country.dial}</span>
          <ChevronDown size={12} className={`phone-chevron${open ? ' phone-chevron--open' : ''}`} />
        </button>
        <div className="phone-sep" />
        <input
          className="phone-digits"
          type="tel"
          inputMode="numeric"
          placeholder={placeholder}
          value={formatted}
          onChange={handleDigits}
          required
        />
        <AnimatePresence>
          {complete && (
            <motion.span className="phone-ok"
              initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
              <Check size={14} />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="phone-dropdown"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}>
            {COUNTRIES.map(c => (
              <button key={c.dial} type="button"
                className={`phone-option${c.dial === country.dial ? ' phone-option--active' : ''}`}
                onClick={() => selectCountry(c)}>
                <span className="phone-opt-flag">{c.flag}</span>
                <span className="phone-opt-name">{c.name}</span>
                <span className="phone-opt-dial">{c.dial}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Formulaire d'inscription ──────────────────────────────────────────────────
function InscriptionForm() {
  const [prenom, setPrenom]   = useState('')
  const [nom,    setNom]      = useState('')
  const [tel,    setTel]      = useState('')
  const [status, setStatus]   = useState('idle')
  const [numero, setNumero]   = useState(null)

  const handleSubmit = async e => {
    e.preventDefault()
    if (!prenom.trim() || !nom.trim() || !tel.trim()) return
    setStatus('loading')
    try {
      const res  = await fetch(import.meta.env.VITE_APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({ prenom: prenom.trim(), nom: nom.trim(), tel: tel.trim() }),
      })
      const data = await res.json()
      if (data.success) {
        setNumero(data.numero)
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div className="form-success"
        initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}>
        <motion.div className="form-success-icon"
          animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.5 }}>
          ✅
        </motion.div>
        <div className="form-success-title">Inscription enregistrée !</div>
        <div className="form-success-sub">
          Vous êtes le <strong>#{numero}</strong> inscrit.<br />
          Nous vous contacterons sur le numéro fourni pour la suite.
        </div>
      </motion.div>
    )
  }

  return (
    <form className="inscription-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label className="form-label">Prénom</label>
          <input className="form-input" type="text" placeholder="Votre prénom"
            value={prenom} onChange={e => setPrenom(e.target.value)} required />
        </div>
        <div className="form-field">
          <label className="form-label">Nom</label>
          <input className="form-input" type="text" placeholder="Votre nom"
            value={nom} onChange={e => setNom(e.target.value)} required />
        </div>
      </div>
      <div className="form-field">
        <label className="form-label">Numéro de téléphone</label>
        <PhoneInput onChange={setTel} />
      </div>
      {status === 'error' && (
        <div className="form-error">Une erreur est survenue. Réessayez.</div>
      )}
      <motion.button type="submit" className="btn-primary"
        style={{ width: '100%', justifyContent: 'center', fontSize: 16, marginTop: 4 }}
        whileHover={{ scale: 1.03 }}
        disabled={status === 'loading'}
        data-cursor>
        {status === 'loading'
          ? 'Envoi en cours…'
          : <>Réserver ma place gratuitement <ArrowRight size={16} /></>
        }
      </motion.button>
      <p className="form-note">
        Aucun paiement en ligne — nous vous contacterons pour confirmer votre place. Le règlement de 25 000 FCFA se fait sur place à ADU avant le début de la formation.
      </p>
    </form>
  )
}

// ── Bloc tarif (compte à rebours + form ou message fermé) ────────────────────
function PricingBlock() {
  const { expired, days, hours, minutes, seconds } = useCountdown()
  const pad = n => String(n).padStart(2, '0')

  return (
    <motion.div className="pricing-layout"
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}>

      {/* ── Colonne gauche : prix + tranches ── */}
      <div className="pricing-left">
        <div className="pricing-glow" />

        {/* Tag : compte à rebours ou fermé */}
        {expired ? (
          <div className="pricing-tag pricing-tag--closed">🔒 Inscriptions fermées</div>
        ) : (
          <div className="pricing-tag pricing-tag--countdown">
            <span className="countdown-label">🔥 Offre de lancement — après : <s>150 000</s> FCFA</span>
            <span className="countdown">
              {days > 0 && <span className="cd-unit"><strong>{days}</strong><em>j</em></span>}
              <span className="cd-unit"><strong>{pad(hours)}</strong><em>h</em></span>
              <span className="cd-unit"><strong>{pad(minutes)}</strong><em>m</em></span>
              <span className="cd-unit"><strong>{pad(seconds)}</strong><em>s</em></span>
            </span>
          </div>
        )}

        <div className="pricing-venue">
          <img src="/ADU.png" alt="ADU" className="pricing-venue-logo" />
          <span>Formation dispensée à <strong>ADU</strong></span>
        </div>
        <div className="pricing-price"><span>FCFA</span> 55 000</div>
        <div className="pricing-orig">Payable en 2 temps · sans frais</div>
        <div className="pricing-tranches">
          {[
            { label: "Avant la formation",       amount: '25 000', note: 'Pour confirmer votre place — à ADU' },
            { label: 'Après votre 1er résultat', amount: '30 000', note: 'Payez quand vous avez livré' },
          ].map((t, i) => (
            <motion.div key={i} className="pricing-tranche"
              initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.1 }}>
              <div className="pricing-tranche-left">
                <div className="pricing-tranche-num">0{i + 1}</div>
                <div>
                  <div className="pricing-tranche-label">{t.label}</div>
                  <div className="pricing-tranche-note">{t.note}</div>
                </div>
              </div>
              <div className="pricing-tranche-amount">{t.amount} <span>FCFA</span></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Colonne droite : features + form ou message fermé ── */}
      <div className="pricing-right">
        <div className="pricing-chips">
          {[
            { icon: <Check size={13}/>, label: '1 mois intensif — présentiel à ADU' },
            { icon: <Check size={13}/>, label: '4 semaines structurées' },
            { icon: <Check size={13}/>, label: 'Projets réels à chaque phase' },
            { icon: <Check size={13}/>, label: 'MongoDB & stack moderne' },
            { icon: <Check size={13}/>, label: 'Module business (clients, devis)' },
            { icon: <Check size={13}/>, label: 'Attestation de formation délivrée' },
            { icon: <Check size={13}/>, label: 'Accès à vie aux ressources' },
            { icon: <Check size={13}/>, label: 'Support WhatsApp + Q&A live' },
          ].map((c, i) => (
            <motion.div key={i} className="pricing-chip"
              initial={{ opacity: 0, scale: 0.88 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: 0.05 + i * 0.05 }}>
              <span className="pricing-chip-icon">{c.icon}</span>{c.label}
            </motion.div>
          ))}
        </div>

        {expired ? (
          <motion.div className="pricing-closed"
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}>
            <div className="pricing-closed-icon">🔒</div>
            <div className="pricing-closed-title">Les inscriptions sont fermées</div>
            <div className="pricing-closed-sub">
              La prochaine session n'est pas encore annoncée.<br />
              Suivez-nous sur Facebook pour être informé en premier.
            </div>
            <motion.a
              href="https://www.facebook.com/profile.php?id=61592287036792"
              target="_blank" rel="noopener noreferrer"
              className="btn-primary" style={{ marginTop: 16, display: 'inline-flex', gap: 8 }}
              whileHover={{ scale: 1.04 }} data-cursor>
              Suivre sur Facebook <ArrowRight size={16} />
            </motion.a>
          </motion.div>
        ) : (
          <>
            <div className="pricing-form-sep"><span>Réservez votre place</span></div>
            <InscriptionForm />
          </>
        )}
      </div>

    </motion.div>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button className="faq-q" onClick={() => setOpen(o => !o)}>
        <span>{q}</span>
        <ChevronDown size={18} className={`faq-chevron${open ? ' faq-chevron--open' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="faq-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} style={{ overflow: 'hidden' }}>
            <p className="faq-a">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Data ──────────────────────────────────────────────────────────────────────
const PILLARS = [
  { num: '01', icon: Code2,     color: '#1a4bff', title: 'Maîtrise Technique',        desc: 'Des fondations solides aux applications fullstack — maîtrisez les outils qui font les vrais développeurs.', list: ['Web frontend & interfaces modernes', 'Logique backend & bases de données', 'Versionning & workflow pro', 'Projets réels livrable dès le mois 1'] },
  { num: '02', icon: Globe,     color: '#00d4ff', title: 'Livraison Professionnelle', desc: 'Déployez, sécurisez, maintenez. Un projet mis en ligne pour un vrai client.',               list: ['Hébergement cloud & nom de domaine', 'SSL, sécurité, performances', 'CI/CD & mises à jour', 'Maintenance & monitoring'] },
  { num: '03', icon: Briefcase, color: '#1a4bff', title: 'Compétences Business',      desc: 'Trouver des clients, rédiger un devis, signer un contrat, être payé à votre juste valeur.',  list: ['Prospection & closing client', 'Devis, contrats et facturation', 'Fixer ses tarifs avec confiance', 'Gérer plusieurs projets en parallèle'] },
  { num: '04', icon: Rocket,    color: '#00d4ff', title: 'Vision Entrepreneuriale',   desc: "De freelance à fondateur — les mêmes compétences, une ambition plus grande.",            list: ['De la prestation au produit SaaS', 'Valider une idée rapidement', 'Construire un MVP en quelques semaines', 'Scalabilité et croissance'] },
]

const WEEKS = [
  { num: '1', mois: 'Sem. 1', tag: 'Fondations',  tagColor: '#1a4bff', title: 'Construire des bases solides', desc: "Structure, logique, méthode — apprendre à penser comme un développeur professionnel dès le départ.", topics: ['Structure web', 'Mise en page', 'Logique JS', 'Interactions', 'Versionning'] },
  { num: '2', mois: 'Sem. 2', tag: 'Interfaces',  tagColor: '#00d4ff', title: 'Créer des interfaces modernes et réactives', desc: "Composants, état, navigation — construire des apps web dynamiques et professionnelles.", topics: ['Composants UI', 'État & logique', 'Navigation', 'Style avancé', 'Animations'] },
  { num: '3', mois: 'Sem. 3', tag: 'Fullstack',   tagColor: '#1a4bff', title: 'Connecter front et back, gérer les données', desc: "API, authentification, MongoDB — transformer une interface en vraie application prête à livrer.", topics: ['API REST', 'Auth & sessions', 'MongoDB', 'Stockage cloud', 'Temps réel'] },
  { num: '4', mois: 'Sem. 4', tag: 'Déploiement & Business', tagColor: '#00d4ff', title: 'Mettre en ligne, livrer, décrocher des clients', desc: "Héberger un projet réel, le sécuriser, constituer son portfolio et trouver ses premiers clients payants.", topics: ['Hébergement cloud', 'Domaine & SSL', 'Automatisation', 'Portfolio pro', 'Prospection'] },
]

const TESTIMONIALS = [
  { stars: 5, text: '"En 1 mois j\'ai construit mon portfolio, décroché mon premier client et facturé 150 000 FCFA. La méthode business est ce qui manquait à toutes les formations que j\'avais suivies."', name: 'Moussa K.', role: 'Freelance — Niamey', color: '#1a4bff' },
  { stars: 5, text: '"La partie déploiement m\'a débloqué. Je savais coder mais je n\'avais jamais mis un site en ligne pour un vrai client. Maintenant je livre des projets complets avec domaine et tout."', name: 'Aminata D.', role: 'Dev Frontend — Dakar', color: '#00d4ff' },
  { stars: 5, text: '"Ce qui m\'a le plus surpris c\'est la partie business. On apprend à écrire un devis, à négocier, à signer un contrat. Aucune autre formation ne fait ça."', name: 'Ibrahim T.', role: 'Freelance — Bamako', color: '#1a4bff' },
]

const FAQS = [
  { q: 'Faut-il avoir des bases en programmation ?', a: "Non. La formation démarre depuis zéro. Si vous avez un ordinateur fonctionnel et la motivation d'apprendre, c'est suffisant pour commencer." },
  { q: 'Quel matériel est nécessaire ?', a: "Un ordinateur en bon état de fonctionnement est indispensable — Windows, Mac ou Linux. Sans ordinateur personnel, il ne sera pas possible de suivre la formation dans de bonnes conditions." },
  { q: 'La formation est-elle en présentiel ou en ligne ?', a: "Les deux. Axionaa Academy propose un format hybride : des sessions en présentiel à ADU (Agence pour le Développement Urbain) pour les exercices pratiques et le suivi individuel, complétées par des ressources en ligne accessibles à tout moment." },
  { q: 'Combien de temps faut-il consacrer par jour ?', a: 'Comptez entre 3 et 4 heures par jour pour suivre le programme sur 1 mois intensif. Le rythme est conçu pour rester dense sans être épuisant.' },
  { q: 'Est-ce que je trouve vraiment des clients en 1 mois ?', a: 'La formation vous donne toutes les clés : profil LinkedIn, portfolio, scripts de prospection, pitch et closing. Le résultat dépend de votre engagement.' },
  { q: 'Y a-t-il un suivi après la formation ?', a: 'Oui. Vous rejoignez une communauté privée avec sessions Q&A hebdomadaires et support WhatsApp pour continuer à progresser après la formation.' },
]

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const navigate = useNavigate()
  const scrollToTarif = () => document.getElementById('tarif')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="app">
      <CustomCursor />
      <NavBar onCTA={scrollToTarif} />

      {/* ══ HERO — 2 colonnes ══ */}
      <section className="hero">
        <div className="hero-grid" />
        <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
        <Particles />
        <PerspectiveGrid />

        <div className="hero-cols container">
          {/* Gauche */}
          <div className="hero-left">
            <motion.div className="badge" style={{ alignSelf: 'flex-start' }}
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
              <Zap size={12} /> Promotion · 15 jours restants
            </motion.div>

            <div style={{ perspective: '700px' }}>
              {[
                { text: 'De zéro à', delay: 0.08 },
                { text: 'Freelance', delay: 0.2, grad: true },
                { text: 'Opérationnel', delay: 0.32, grad: true },
                { text: 'en 1 mois.', delay: 0.44 },
              ].map((line, i) => (
                <motion.div key={i}
                  className={`hero-h1-line${line.grad ? ' grad-text' : ''}`}
                  initial={{ opacity: 0, rotateX: 80, y: 24 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ duration: 0.7, delay: line.delay, ease: [0.23, 1, 0.32, 1] }}
                  style={{ display: 'block', transformOrigin: 'top center' }}
                >
                  {line.text}
                </motion.div>
              ))}
            </div>

            <motion.p className="hero-sub"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52 }}>
              La seule formation <strong>hybride</strong> (présentiel à ADU + en ligne) qui combine <strong>compétences techniques</strong> et <strong>méthode business</strong> pour créer, déployer et vendre des projets web — et décrocher vos premiers clients.
            </motion.p>

            <motion.div className="hero-actions"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62 }}>
              <motion.button className="btn-primary" onClick={scrollToTarif}
                whileHover={{ scale: 1.06, boxShadow: '0 0 70px rgba(0,212,255,0.5)' }}
                whileTap={{ scale: 0.97 }} data-cursor>
                Réserver ma place <ArrowRight size={18} />
              </motion.button>
              <motion.button className="btn-ghost" onClick={() => navigate('/programme')}
                whileHover={{ borderColor: 'rgba(0,212,255,0.5)' }} data-cursor>
                <Play size={15} /> Voir le programme
              </motion.button>
            </motion.div>

            <motion.div className="hero-social-proof"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
              <div className="hero-avatars">
                {[['#1a4bff','M'],['#00d4ff','A'],['#1a4bff','I'],['#00b8e0','S']].map(([bg,l],i) => (
                  <div key={i} className="hero-avatar" style={{ background: bg }}>{l}</div>
                ))}
              </div>
              <span className="hero-proof-text">Rejoignez <strong>+200 apprenants</strong> qui ont transformé leur carrière</span>
            </motion.div>
          </div>

          {/* Droite — carte flottante */}
          <motion.div className="hero-right"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}>

            <TiltCard className="hero-card" intensity={8}>
              <div className="hero-card-glow" />

              {/* Métriques */}
              <div className="hero-metrics">
                {[
                  { val: '2',   suf: '', label: 'Mois', sub: 'pour être opérationnel' },
                  { val: '8',  suf: '', label: 'Phases', sub: 'du mindset au SaaS' },
                  { val: '300', suf: 'K', label: 'FCFA/mois', sub: 'objectif atteignable' },
                ].map((m, i) => (
                  <div key={i} className="hero-metric">
                    <div className="hero-metric-val"><Counter value={`${m.val}${m.suf}`} /></div>
                    <div className="hero-metric-label">{m.label}</div>
                    <div className="hero-metric-sub">{m.sub}</div>
                  </div>
                ))}
              </div>

              <div className="hero-card-divider" />

              {/* Piliers preview */}
              <div className="hero-pillars-preview">
                <div className="hero-pillars-title">4 piliers · Une transformation complète</div>
                {PILLARS.map((p, i) => (
                  <motion.div key={i} className="hero-pillar-row"
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}>
                    <div className="hero-pillar-dot" style={{ background: p.color }} />
                    <p.icon size={13} color={p.color} />
                    <span>{p.title}</span>
                    <Check size={13} color={p.color} style={{ marginLeft: 'auto' }} />
                  </motion.div>
                ))}
              </div>

              <motion.div className="hero-card-cta" onClick={() => navigate('/programme')}
                whileHover={{ gap: '10px', color: '#fff' }} data-cursor>
                Voir le programme complet <ArrowRight size={14} />
              </motion.div>
            </TiltCard>

            {/* Badge flottant */}
            <motion.div className="hero-float-badge"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
              <TrendingUp size={14} color="#00d4ff" />
              <span>Premier client en 1 mois</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Chevron */}
        <motion.div className="hero-chevron"
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ChevronDown size={22} />
        </motion.div>
      </section>

      {/* ══ PROBLÈME — layout horizontal numéroté ══ */}
      <section className="problem" id="programme">
        <div className="container">
          <div className="problem-layout">
            {/* Label gauche fixe */}
            <motion.div className="problem-label-col"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="section-eyebrow"><Target size={13} /> Le problème</div>
              <h2 className="problem-heading">Pourquoi la<br />plupart<br /><span className="grad-text">n'y arrivent pas</span></h2>
              <p className="problem-intro">Ce n'est pas un manque de talent.<br />C'est un manque de méthode.</p>
              <motion.button className="btn-ghost" onClick={scrollToTarif}
                whileHover={{ borderColor: 'rgba(0,212,255,0.5)' }} data-cursor
                style={{ marginTop: 24 }}>
                La solution <ArrowRight size={14} />
              </motion.button>
            </motion.div>

            {/* Items droite */}
            <div className="problem-items">
              {[
                { n: '01', title: 'Trop de ressources, zéro méthode', desc: 'Des heures sur YouTube sans jamais savoir quoi apprendre ensuite ni dans quel ordre progresser.' },
                { n: '02', title: 'Des connaissances dispersées', desc: 'Vous suivez des tutoriels mais êtes incapable de construire seul un projet complet.' },
                { n: '03', title: 'Le déploiement, un mur invisible', desc: 'Vous créez des projets locaux mais ne savez pas les mettre en ligne pour de vrais clients.' },
                { n: '04', title: 'Zéro client, zéro revenu', desc: "La plupart des formations n'enseignent pas comment trouver des clients et être payé." },
              ].map((p, i) => (
                <motion.div key={i} className="problem-item"
                  initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                  whileHover={{ borderColor: 'rgba(255,107,107,0.25)', x: 4 }}>
                  <div className="problem-item-num">{p.n}</div>
                  <div>
                    <div className="problem-item-title">{p.title}</div>
                    <div className="problem-item-desc">{p.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PILIERS — featured + grille ══ */}
      <section className="solution">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge"><Lightbulb size={12} /> Notre approche</div>
            <h2>Quatre piliers pour une<br /><span className="grad-text">transformation complète</span></h2>
          </motion.div>

          {/* Pilier featured */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ transformPerspective: 800, marginBottom: 20 }}>
            <TiltCard className="pillar-featured" intensity={6}>
              <div className="pillar-featured-inner">
                <div className="pillar-featured-left">
                  <div className="pillar-num" style={{ color: '#1a4bff' }}>Pilier 01</div>
                  <div className="pillar-featured-icon">
                    <Code2 size={32} color="#1a4bff" />
                  </div>
                  <h3>Maîtrise Technique</h3>
                  <p>Développez des applications web modernes avec les standards actuels du marché. Pas des tutorials — des projets réels livrables.</p>
                  <div className="pillar-featured-tags">
                    {['Frontend', 'Backend', 'Base de données', 'APIs', 'Cloud', 'MongoDB'].map((t, i) => (
                      <span key={i} className="pillar-tag">{t}</span>
                    ))}
                  </div>
                </div>
                <div className="pillar-featured-right">
                  <div className="pillar-featured-card">
                    <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12, fontWeight: 600, letterSpacing: 1 }}>CE QUE VOUS MAÎTRISEZ</div>
                    {['Interfaces web modernes & responsives', 'Logique applicative avancée', 'Frameworks frontend réactifs', 'Backend & API professionnels', 'MongoDB — base de données NoSQL', 'Déploiement cloud & CI/CD'].map((l, i) => (
                      <motion.div key={i} className="pillar-featured-item"
                        initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07 }}>
                        <Check size={13} color="#1a4bff" />
                        <span>{l}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* 3 autres piliers */}
          <div className="pillars-grid">
            {PILLARS.slice(1).map((p, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                style={{ transformPerspective: 700 }}>
                <TiltCard className="pillar-card" style={{ borderColor: `${p.color}18` }}>
                  <div className="pillar-card-line" style={{ background: `linear-gradient(90deg, ${p.color}, transparent)` }} />
                  <div className="pillar-num" style={{ color: p.color }}>Pilier {p.num}</div>
                  <motion.div className="pillar-icon-wrap"
                    style={{ background: `${p.color}12`, border: `1px solid ${p.color}25` }}
                    whileHover={{ scale: 1.12, rotate: 6 }} transition={{ type: 'spring', stiffness: 400 }}>
                    <p.icon size={24} color={p.color} />
                  </motion.div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul className="pillar-list">
                    {p.list.map((l, j) => (
                      <motion.li key={j} initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        transition={{ delay: 0.3 + j * 0.06 }}>{l}</motion.li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PROGRAMME — 2 colonnes avec tabs ══ */}
      <section className="program" id="programme-detail">
        <div className="container">
          <div className="program-layout">
            {/* Gauche — titre fixe */}
            <motion.div className="program-left"
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="section-eyebrow"><BookOpen size={13} /> Curriculum</div>
              <h2 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 900, color: '#fff', letterSpacing: '-2px', lineHeight: 1.05, margin: '16px 0 20px' }}>
                8 phases,<br /><span className="grad-text">une carrière.</span>
              </h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: 15 }}>
                Un programme dense, structuré et orienté vers un seul objectif : votre premier client payant.
              </p>
              <motion.button className="btn-primary" onClick={() => navigate('/programme')}
                style={{ marginTop: 28, alignSelf: 'flex-start' }}
                whileHover={{ scale: 1.05 }} data-cursor>
                Programme complet <ArrowRight size={16} />
              </motion.button>
            </motion.div>

            {/* Droite — semaines */}
            <div className="program-weeks">
              {WEEKS.map((w, i) => (
                <motion.div key={i} className="week-card"
                  initial={{ opacity: 0, x: 40, rotateY: 8 }}
                  whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: i * 0.1 }}
                  style={{ transformPerspective: 700 }}
                  whileHover={{ borderColor: `${w.tagColor}40`, x: 4 }}>
                  <div className="week-num">
                    <span className="week-label">{w.mois}</span>
                    <span className="week-number" style={{ fontSize: 22 }}>{w.num}</span>
                    <span className="week-label" style={{ marginTop: 2 }}>sem.</span>
                  </div>
                  <div className="week-body">
                    <div className="week-tag" style={{ color: w.tagColor, background: `${w.tagColor}12`, border: `1px solid ${w.tagColor}30` }}>{w.tag}</div>
                    <h3>{w.title}</h3>
                    <div className="week-topics">
                      {w.topics.map((t, j) => <span key={j} className="week-topic">{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRANSFORMATION ══ */}
      <section className="transform">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge"><Award size={12} /> Avant / Après</div>
            <h2>Ce qui change<br /><span className="grad-text">en 1 mois</span></h2>
          </motion.div>
          <motion.div className="transform-grid"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="transform-side">
              <div className="transform-side-label" style={{ color: '#ff6b6b' }}>Avant</div>
              {['Perdu entre des dizaines de ressources','Incapable de finir un projet sans tutoriel','Zéro client, zéro revenu','Bloqué sur le déploiement','Ne sait pas comment se vendre'].map((b, i) => (
                <motion.div key={i} className="transform-item transform-item--before"
                  initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <X size={15} color="#ff6b6b" />{b}
                </motion.div>
              ))}
            </div>
            <div className="transform-arrow">
              <motion.div className="transform-arrow-icon"
                animate={{ scale: [1, 1.12, 1], boxShadow: ['0 0 40px rgba(0,212,255,0.3)', '0 0 70px rgba(0,212,255,0.6)', '0 0 40px rgba(0,212,255,0.3)'] }}
                transition={{ duration: 2.5, repeat: Infinity }}>
                <ArrowRight size={28} color="#fff" />
              </motion.div>
            </div>
            <div className="transform-side">
              <div className="transform-side-label" style={{ color: '#00d4ff' }}>Après</div>
              {['Méthode claire et parcours structuré',"Capable de construire n'importe quel projet",'Premier client dans le 1er mois','App en ligne avec domaine et SSL','Pitch et closing maîtrisés'].map((a, i) => (
                <motion.div key={i} className="transform-item transform-item--after"
                  initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                  <Check size={15} color="#00d4ff" />{a}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══ POUR QUI ══ */}
      <section className="forwhom" id="pour-qui">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge"><Users size={12} /> Pour qui</div>
            <h2>Cette formation<br /><span className="grad-text">est faite pour vous</span></h2>
          </motion.div>
          <div className="forwhom-grid">
            {[
              { emoji: '🎓', title: 'Le débutant motivé', desc: 'Vous voulez apprendre à développer mais ne savez pas par où commencer. La formation vous donne une méthode du premier jour au premier client.' },
              { emoji: '⚡', title: 'Celui qui a des bases', desc: "Vous avez déjà touché au web mais vous vous sentez bloqué. Passez du niveau «exercice» au niveau «projet livré à un vrai client»." },
              { emoji: '💼', title: 'Le futur freelance', desc: "Vous voulez travailler à votre compte dans le numérique et générer de vrais revenus. Vous avez un ordinateur fonctionnel et la motivation — on s'occupe du reste." },
            ].map((f, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
                style={{ transformPerspective: 700 }}>
                <TiltCard className="forwhom-card" intensity={10}>
                  <motion.div className="forwhom-emoji"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>
                    {f.emoji}
                  </motion.div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TÉMOIGNAGES — featured + 2 cartes ══ */}
      <section className="testimonials" id="témoignages">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge"><Star size={12} /> Témoignages</div>
            <h2>Ce que disent<br /><span className="grad-text">nos apprenants</span></h2>
          </motion.div>

          <div className="testi-layout">
            {/* Featured */}
            <motion.div
              initial={{ opacity: 0, x: -30, rotateY: -10 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{ transformPerspective: 800 }}>
              <TiltCard className="testi-featured" intensity={6}>
                <div className="testi-top-line" style={{ background: 'linear-gradient(90deg, #1a4bff, #00d4ff)' }} />
                <div className="testi-featured-stars">{'★'.repeat(5)}</div>
                <p className="testi-featured-text">{TESTIMONIALS[0].text}</p>
                <div className="testi-author">
                  <div className="testi-avatar" style={{ background: '#1a4bff', width: 48, height: 48, fontSize: 17 }}>M</div>
                  <div>
                    <div className="testi-name">{TESTIMONIALS[0].name}</div>
                    <div className="testi-role">{TESTIMONIALS[0].role}</div>
                  </div>
                </div>
                <div className="testi-featured-badge">150 000 FCFA · Premier mois</div>
              </TiltCard>
            </motion.div>

            {/* 2 autres */}
            <div className="testi-col">
              {TESTIMONIALS.slice(1).map((t, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: 30, rotateY: 10 }} whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: i * 0.15 }}
                  style={{ transformPerspective: 700 }}>
                  <TiltCard className="testi-card" intensity={8} style={{ borderColor: `${t.color}18` }}>
                    <div className="testi-top-line" style={{ background: `linear-gradient(90deg, ${t.color}, transparent)` }} />
                    <div className="testi-stars">{'★'.repeat(t.stars)}</div>
                    <p className="testi-text">{t.text}</p>
                    <div className="testi-author">
                      <div className="testi-avatar" style={{ background: t.color }}>{t.name[0]}</div>
                      <div><div className="testi-name">{t.name}</div><div className="testi-role">{t.role}</div></div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TARIF ══ */}
      <section className="pricing" id="tarif">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge"><Zap size={12} /> Offre de lancement</div>
            <h2>Un investissement,<br /><span className="grad-text">une carrière entière</span></h2>
          </motion.div>

          <PricingBlock />
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section className="faq" id="faq">
        <div className="container">
          <motion.div className="section-header"
            initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="badge">FAQ</div>
            <h2>Questions<br /><span className="grad-text">fréquentes</span></h2>
          </motion.div>
          <div className="faq-list">
            {FAQS.map((f, i) => <FaqItem key={i} {...f} />)}
          </div>
        </div>
      </section>

      {/* ══ CTA FINAL ══ */}
      <section className="cta-final">
        <div className="orb-cta" />
        <Particles />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 40, rotateX: 14 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ transformPerspective: 800 }}>
            <div className="badge" style={{ marginBottom: 16 }}><Rocket size={12} /> Dernières places disponibles</div>
            <h2>Votre carrière dans le<br /><span className="grad-text">numérique commence ici.</span></h2>
            <p>Rejoignez Axionaa Academy et transformez vos ambitions en résultats concrets en 1 mois — en présentiel à ADU et en ligne.</p>
            <motion.button className="btn-primary" onClick={scrollToTarif}
              whileHover={{ scale: 1.06, boxShadow: '0 0 80px rgba(0,212,255,0.55)' }}
              animate={{ boxShadow: ['0 0 40px rgba(0,212,255,0.25)', '0 0 60px rgba(0,212,255,0.45)', '0 0 40px rgba(0,212,255,0.25)'] }}
              transition={{ duration: 2.5, repeat: Infinity }} data-cursor>
              Démarrer maintenant <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-logo"><AxionaaLogo /></div>
          <span className="footer-copy">© 2025 · Learn. Build. Lead.</span>
          <div className="footer-partner">
            <span className="footer-partner-label">En partenariat avec</span>
            <img src="/ADU.png" alt="ADU" className="footer-partner-logo" />
          </div>
          <div className="footer-contacts">
            <motion.a href="mailto:axionaa.academy@gmail.com" className="footer-contact-link"
              whileHover={{ scale: 1.04 }} data-cursor>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              axionaa.academy@gmail.com
            </motion.a>
            <motion.a href="tel:+22793676939" className="footer-contact-link"
              whileHover={{ scale: 1.04 }} data-cursor>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +227 93 67 69 39
            </motion.a>
            <motion.a href="https://www.facebook.com/profile.php?id=61592287036792"
              target="_blank" rel="noopener noreferrer" className="footer-contact-link"
              whileHover={{ scale: 1.04 }} data-cursor>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              Facebook
            </motion.a>
          </div>
        </div>
      </footer>
    </div>
  )
}
