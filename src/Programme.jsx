import { useState, useRef, useEffect, useCallback } from 'react'
import {
  motion, useScroll, useTransform, AnimatePresence,
  useMotionValue, useSpring, useInView,
} from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Brain, Code2, Layers, CheckCircle2,
  Globe, TrendingUp, BarChart2, Rocket, ChevronDown, X,
} from 'lucide-react'
import './Programme.css'

// ── Logo ─────────────────────────────────────────────────────────────────────
function AxionaaLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg width="38" height="42" viewBox="-1 -3 38 42" fill="none">
        <defs>
          <linearGradient id="plg-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a4bff"/><stop offset="100%" stopColor="#00d4ff"/>
          </linearGradient>
          <linearGradient id="plg-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d4ff"/><stop offset="100%" stopColor="#1a4bff"/>
          </linearGradient>
        </defs>
        <path d="M4 32 L14 6 L18 6 L10 32 Z" fill="url(#plg-blue)"/>
        <path d="M22 6 L26 6 L32 32 L26 32 Z" fill="url(#plg-cyan)"/>
        <path d="M7 22 Q18 10 30 18" stroke="url(#plg-blue)" strokeWidth="3" strokeLinecap="round" fill="none"/>
        <path d="M30 8 L31 10.5 L33.5 10.5 L31.5 12 L32.3 14.5 L30 13 L27.7 14.5 L28.5 12 L26.5 10.5 L29 10.5 Z" fill="url(#plg-cyan)"/>
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontSize: 17, fontWeight: 900, letterSpacing: '-0.3px', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>AXIONAA</div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '3px', background: 'linear-gradient(135deg,#1a4bff,#00d4ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ACADEMY</div>
      </div>
    </div>
  )
}

// ── Données ───────────────────────────────────────────────────────────────────
const PHASES = [
  { num: 1, side: 'right', icon: Brain, color: '#1a4bff', tag: 'Mindset & Méthode', title: 'Penser comme un professionnel', duration: 'Sem. 1 — Jours 1–2', summary: 'Avant d\'écrire la première ligne de code, apprenez à analyser un besoin client et structurer un projet comme un vrai professionnel.', details: ['Analyser le besoin d\'un client réel','Transformer une idée en cahier des charges','Découper un projet en fonctionnalités','Planifier et estimer les délais','Adopter une méthode de travail professionnelle','Livrable : cahier des charges + feuille de route'], outcome: 'Vous pensez projet, pas exercice.' },
  { num: 2, side: 'left', icon: Code2, color: '#00d4ff', tag: 'Frontend', title: 'Construire une solution professionnelle', duration: 'Sem. 1–2 — Jours 3–10', summary: 'Concevez et construisez une interface moderne, intuitive et adaptée aux exigences d\'un vrai client — en présentiel à ADU et en ligne.', details: ['Structure web & mise en page moderne','CSS avancé : animations, responsive, mobile-first','Logique applicative JavaScript','Composants UI réutilisables','Design system & cohérence visuelle','UX : accessibilité et performance perçue'], outcome: 'Une interface que vous pouvez montrer à un client.' },
  { num: 3, side: 'right', icon: Layers, color: '#1a4bff', tag: 'Fullstack', title: 'Transformer une vitrine en application', duration: 'Sem. 2–3 — Jours 11–20', summary: 'Donnez vie à votre projet — authentification, base de données MongoDB, API, dashboard. Votre site devient une vraie application.', details: ['Framework frontend réactif & routing','Backend & API REST professionnels','MongoDB — base de données NoSQL moderne','Authentification & sessions sécurisées','Dashboard admin & gestion des données','Intégrations tierces (paiement, email, stockage…)'], outcome: 'Un produit complet, pas un exercice.' },
  { num: 4, side: 'left', icon: CheckCircle2, color: '#00d4ff', tag: 'Qualité & Livraison', title: 'Livrer un produit prêt pour un client', duration: 'Sem. 3 — Jours 21–23', summary: 'La différence entre un projet personnel et un produit vendable : qualité, sécurité, performance et préparation à la livraison.', details: ['Tests et débogage professionnels','Sécurité : HTTPS, validation, protection des données','Optimisation des performances','Documentation et guide utilisateur','Processus de recette client','Versionning & workflow collaboratif'], outcome: 'Un projet que vous livrez sans rougir.' },
  { num: 5, side: 'right', icon: Globe, color: '#1a4bff', tag: 'Déploiement', title: 'Publier et gérer en production', duration: 'Sem. 3–4 — Jours 24–26', summary: 'Mettez votre solution en ligne, configurez domaine et SSL, et assurez la maintenance post-livraison comme un professionnel.', details: ['Hébergement cloud & VPS','Nom de domaine & certificat SSL','Automatisation & déploiement continu','Monitoring et alertes','Mises à jour et maintenance planifiée','Support client post-livraison'], outcome: 'Votre projet est en ligne et tourne en autonomie.' },
  { num: 6, side: 'left', icon: TrendingUp, color: '#00d4ff', tag: 'Business & Vente', title: 'Apprendre à vendre ses compétences', duration: 'Sem. 4 — Jours 27–29', summary: 'Le cœur de la formation. Construire un portfolio, trouver des clients, conduire un entretien, signer un contrat et être payé.', details: ['Construire un portfolio qui convertit','Présence professionnelle en ligne','Identifier et approcher des prospects PME','Script de premier contact (DM, email, appel)','Conduire un entretien de découverte','Rédiger un devis, signer un contrat, être payé'], outcome: 'Vous avez votre premier rendez-vous client.' },
  { num: 7, side: 'right', icon: BarChart2, color: '#1a4bff', tag: 'Croissance', title: 'Développer une activité durable', duration: 'Sem. 4 — Jour 30', summary: 'Passer du premier client à une activité stable : fidélisation, montée en gamme, gestion de plusieurs projets simultanés.', details: ['Gérer plusieurs projets sans se noyer','Fidéliser et up-seller ses clients','Proposer maintenance et forfait mensuel','Augmenter ses tarifs avec confiance','Obtenir des recommandations','De freelance à micro-agence'], outcome: 'Une activité qui génère des revenus réguliers.' },
  { num: 8, side: 'left', icon: Rocket, color: '#00d4ff', tag: 'Entrepreneuriat', title: 'Préparer l\'avenir', duration: 'Sem. 4 — Jour 30', summary: 'Utiliser l\'expérience accumulée pour imaginer vos propres produits numériques — SaaS, plateforme ou agence digitale.', details: ['Identifier un besoin récurrent chez vos clients','De la prestation au produit réutilisable','Valider une idée de SaaS rapidement','Construire un MVP en quelques semaines','Modèles de revenus : abonnement, licence','Financer son premier produit numérique'], outcome: 'Vous avez une feuille de route pour votre premier SaaS.' },
]

// ── Curseur personnalisé ──────────────────────────────────────────────────────
function CustomCursor() {
  const cursorX  = useMotionValue(-100)
  const cursorY  = useMotionValue(-100)
  const springX  = useSpring(cursorX, { stiffness: 300, damping: 28 })
  const springY  = useSpring(cursorY, { stiffness: 300, damping: 28 })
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

  return (
    <motion.div
      className="custom-cursor"
      style={{ x: springX, y: springY, scale: hovered ? 2.2 : 1 }}
      transition={{ scale: { type: 'spring', stiffness: 300 } }}
    />
  )
}

// ── Particules flottantes ─────────────────────────────────────────────────────
const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 12 + 8,
  delay: Math.random() * 6,
  opacity: Math.random() * 0.5 + 0.1,
}))

function Particles() {
  return (
    <div className="particles-field">
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="particle"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
          animate={{ y: [0, -30, 0], opacity: [p.opacity, p.opacity * 1.8, p.opacity] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// ── Grid perspective 3D ───────────────────────────────────────────────────────
function PerspectiveGrid() {
  return (
    <div className="persp-grid-wrap">
      <motion.div
        className="persp-grid"
        animate={{ backgroundPositionY: ['0%', '100%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

// ── Compteur animé ────────────────────────────────────────────────────────────
function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const isNum = typeof to === 'number'
    if (!isNum) { setVal(to); return }
    let start = 0
    const step = to / 40
    const timer = setInterval(() => {
      start += step
      if (start >= to) { setVal(to); clearInterval(timer) }
      else setVal(Math.floor(start))
    }, 30)
    return () => clearInterval(timer)
  }, [inView, to])

  return <span ref={ref}>{val}{suffix}</span>
}

// ── Titre word-by-word flip ───────────────────────────────────────────────────
function FlipTitle({ children }) {
  const words = children.split(' ')
  return (
    <h1 className="prog-h1" style={{ perspective: '600px' }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', marginRight: '0.25em' }}
          initial={{ opacity: 0, rotateX: 90, y: 20 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
        >
          {w}
        </motion.span>
      ))}
    </h1>
  )
}

// ── Chip 3D tilt ──────────────────────────────────────────────────────────────
function Chip3D({ phase, onClick }) {
  const Icon = phase.icon
  const ref = useRef(null)
  const rotX = useSpring(0, { stiffness: 300, damping: 20 })
  const rotY = useSpring(0, { stiffness: 300, damping: 20 })

  const onMove = useCallback(e => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = (e.clientX - rect.left) / rect.width  - 0.5
    const cy = (e.clientY - rect.top)  / rect.height - 0.5
    rotY.set(cx * 14)
    rotX.set(-cy * 10)
  }, [rotX, rotY])

  const onLeave = () => { rotX.set(0); rotY.set(0) }

  return (
    <motion.div
      ref={ref}
      className="prog-chip"
      style={{ borderColor: `${phase.color}25`, rotateX: rotX, rotateY: rotY, transformPerspective: 600 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.04, boxShadow: `0 12px 40px ${phase.color}25` }}
      onClick={() => onClick(phase)}
      data-cursor
    >
      <div className="prog-chip-icon" style={{ background: `${phase.color}15` }}>
        <Icon size={13} color={phase.color} />
      </div>
      <div>
        <div className="prog-chip-num" style={{ color: phase.color }}>Phase {phase.num}</div>
        <div className="prog-chip-tag">{phase.tag}</div>
      </div>
      <ArrowRight size={13} style={{ marginLeft: 'auto', color: `${phase.color}60`, flexShrink: 0 }} />
    </motion.div>
  )
}

// ── Modale ────────────────────────────────────────────────────────────────────
function PhaseModal({ phase, onClose }) {
  const Icon = phase.icon
  return (
    <motion.div className="pm-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="pm-card"
        initial={{ opacity: 0, rotateX: 18, scale: 0.88, y: 40 }}
        animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
        exit={{ opacity: 0, rotateX: -10, scale: 0.94, y: 20 }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformPerspective: 900 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Ligne top colorée */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${phase.color}, transparent)`, borderRadius: '24px 24px 0 0' }} />
        <button className="pm-close" onClick={onClose}><X size={18} /></button>
        <div className="pm-top">
          <motion.div
            className="pm-icon-wrap"
            style={{ background: `${phase.color}18`, border: `1px solid ${phase.color}40` }}
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Icon size={28} color={phase.color} />
          </motion.div>
          <div>
            <div className="pm-tag" style={{ color: phase.color }}>Phase {phase.num} · {phase.tag}</div>
            <h2 className="pm-title">{phase.title}</h2>
            <div className="pm-duration">⏱ {phase.duration}</div>
          </div>
        </div>
        <p className="pm-summary">{phase.summary}</p>
        <div className="pm-section-label">Au programme</div>
        <ul className="pm-list">
          {phase.details.map((d, i) => (
            <motion.li key={i} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
              <span className="pm-bullet" style={{ background: phase.color }} />{d}
            </motion.li>
          ))}
        </ul>
        <motion.div
          className="pm-outcome"
          style={{ borderColor: `${phase.color}30`, background: `${phase.color}08` }}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        >
          <span style={{ color: phase.color }}>✦</span>
          <span>{phase.outcome}</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// ── Nœud phase avec tilt 3D ───────────────────────────────────────────────────
function PhaseNode({ phase, index, onClick }) {
  const rowRef  = useRef(null)
  const cardRef = useRef(null)
  const pathRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: rowRef, offset: ['start 90%', 'start 30%'] })
  const opacity  = useTransform(scrollYProgress, [0, 1], [0, 1])
  const rotY     = useTransform(scrollYProgress, [0, 1], [phase.side === 'right' ? 28 : -28, 0])
  const x        = useTransform(scrollYProgress, [0, 1], [phase.side === 'right' ? 50 : -50, 0])
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  // Tilt souris
  const tiltX = useSpring(0, { stiffness: 250, damping: 22 })
  const tiltY = useSpring(0, { stiffness: 250, damping: 22 })

  const onMove = useCallback(e => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const cx = (e.clientX - rect.left) / rect.width  - 0.5
    const cy = (e.clientY - rect.top)  / rect.height - 0.5
    tiltY.set(cx * 12)
    tiltX.set(-cy * 8)
  }, [tiltX, tiltY])
  const onLeave = () => { tiltX.set(0); tiltY.set(0) }

  // SVG path draw
  const pathLength = useTransform(scrollYProgress, [0.4, 1], [0, 1])

  const Icon = phase.icon
  const isRight = phase.side === 'right'

  return (
    <div ref={rowRef} className={`phase-row phase-row--${phase.side}`}>
      {index > 0 && (
        <motion.div className="phase-connector" style={{ scaleY: lineScale, originY: 0 }} />
      )}

      <motion.div
        className="phase-node"
        style={{ opacity, x, rotateY: rotY, transformPerspective: 900 }}
        onClick={() => onClick(phase)}
      >
        <div className="phase-num" style={{ color: phase.color, borderColor: `${phase.color}30`, background: `${phase.color}0d` }}>
          {String(phase.num).padStart(2, '0')}
        </div>

        <motion.div
          ref={cardRef}
          className="phase-card"
          style={{ borderColor: `${phase.color}20`, rotateX: tiltX, rotateY: tiltY, transformPerspective: 800 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          whileHover={{ borderColor: `${phase.color}55`, boxShadow: `0 20px 60px ${phase.color}20, 0 0 0 1px ${phase.color}15` }}
          data-cursor
        >
          <div className="phase-card-glow" style={{ background: `radial-gradient(circle at ${isRight ? '0%' : '100%'} 50%, ${phase.color}18 0%, transparent 70%)` }} />

          <div className="phase-card-top">
            <motion.div
              className="phase-icon"
              style={{ background: `${phase.color}15`, border: `1px solid ${phase.color}30` }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <Icon size={20} color={phase.color} />
            </motion.div>
            <div className="phase-tag" style={{ color: phase.color, background: `${phase.color}12`, border: `1px solid ${phase.color}25` }}>
              {phase.tag}
            </div>
            <div className="phase-duration">{phase.duration}</div>
          </div>

          <h3 className="phase-title">{phase.title}</h3>
          <p className="phase-summary">{phase.summary}</p>

          <motion.button
            className="phase-btn"
            style={{ color: phase.color, borderColor: `${phase.color}30` }}
            whileHover={{ scale: 1.05, x: 4 }}
          >
            Voir le détail <ChevronDown size={14} />
          </motion.button>

          <div className="phase-outcome">
            <span className="phase-outcome-dot" style={{ background: phase.color }} />
            <span>{phase.outcome}</span>
          </div>
        </motion.div>

        {/* Flèche SVG animée */}
        {index < PHASES.length - 1 && (
          <motion.div className={`phase-arrow phase-arrow--${phase.side}`} style={{ opacity }}>
            <svg width="60" height="40" viewBox="0 0 60 40" fill="none">
              <defs>
                <linearGradient id={`grad-${phase.num}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={phase.color} />
                  <stop offset="100%" stopColor={PHASES[index + 1]?.color || phase.color} />
                </linearGradient>
              </defs>
              <motion.path
                ref={pathRef}
                d={isRight ? 'M 0 0 C 20 0, 40 40, 60 40' : 'M 60 0 C 40 0, 20 40, 0 40'}
                stroke={`url(#grad-${phase.num})`}
                strokeWidth="2"
                fill="none"
                strokeDasharray="1"
                initial={{ pathLength: 0 }}
                style={{ pathLength }}
              />
            </svg>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Programme() {
  const navigate = useNavigate()
  const [activePhase, setActivePhase] = useState(null)

  return (
    <div className="prog-page">
      <CustomCursor />

      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <motion.button
            className="prog-back"
            onClick={() => navigate('/')}
            whileHover={{ x: -3 }}
            data-cursor
          >
            <ArrowLeft size={16} /> Retour
          </motion.button>
          <a className="nav-logo" href="/"><AxionaaLogo /></a>
          <motion.a
            className="nav-cta-link"
            href="/#tarif"
            whileHover={{ scale: 1.05 }}
            data-cursor
          >
            S'inscrire
          </motion.a>
        </div>
      </nav>

      {/* Hero */}
      <div className="prog-hero">
        <div className="orb orb-1" /><div className="orb orb-2" />
        <div className="hero-grid" />
        <Particles />
        <PerspectiveGrid />

        <div className="prog-hero-cols">
          {/* Gauche */}
          <div className="prog-hero-left">
            <motion.div
              className="badge"
              style={{ alignSelf: 'flex-start' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Rocket size={12} /> Curriculum officiel
            </motion.div>

            <div style={{ perspective: '600px' }}>
              {[
                { text: 'Le parcours', delay: 0.05 },
                { text: 'de zéro', delay: 0.2, grad: true },
                { text: 'à freelance.', delay: 0.35, grad: true },
              ].map((line, i) => (
                <motion.div
                  key={i}
                  className={`prog-h1-line${line.grad ? ' grad-text' : ''}`}
                  initial={{ opacity: 0, rotateX: 80, y: 24 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ duration: 0.65, delay: line.delay, ease: [0.23, 1, 0.32, 1] }}
                  style={{ display: 'block', transformOrigin: 'top center' }}
                >
                  {line.text}
                </motion.div>
              ))}
            </div>

            <motion.p
              className="prog-sub"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              Un cursus hybride (présentiel à ADU + en ligne) conçu autour du parcours réel d'un développeur freelance. 8 phases, 1 mois intensif, un ordinateur fonctionnel — et vous êtes opérationnel.
            </motion.p>

            <motion.div
              style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--muted)', fontSize: 13 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            >
              <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
                <ChevronDown size={15} />
              </motion.div>
              Scrollez pour explorer les 8 phases — 1 mois
            </motion.div>
          </div>

          {/* Droite */}
          <motion.div
            className="prog-hero-right"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Stats avec compteurs */}
            <div className="prog-stats">
              {[
                { val: 8,     suffix: '',    label: 'Phases',     sub: 'du mindset au SaaS' },
                { val: 30,    suffix: '',    label: 'Jours',      sub: 'pour être opérationnel' },
                { val: '300K',suffix: '',    label: 'FCFA/mois',  sub: 'objectif atteignable' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="prog-stat"
                  whileHover={{ scale: 1.05, background: 'rgba(0,212,255,0.06)' }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="prog-stat-val">
                    {typeof s.val === 'number'
                      ? <Counter to={s.val} suffix={s.suffix} />
                      : s.val
                    }
                  </div>
                  <div className="prog-stat-label">{s.label}</div>
                  <div className="prog-stat-sub">{s.sub}</div>
                </motion.div>
              ))}
            </div>

            {/* Chips 3D */}
            <div className="prog-chips-grid">
              {PHASES.map((p, i) => (
                <Chip3D key={i} phase={p} onClick={setActivePhase} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Roadmap */}
      <div className="prog-roadmap">
        <div className="prog-roadmap-inner">
          {/* Spine avec lumière qui descend */}
          <div className="roadmap-spine">
            <motion.div
              className="roadmap-spine-light"
              animate={{ top: ['0%', '100%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {PHASES.map((phase, i) => (
            <PhaseNode key={phase.num} phase={phase} index={i} onClick={setActivePhase} />
          ))}

          {/* Fin */}
          <motion.div
            className="roadmap-end"
            initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformPerspective: 800 }}
          >
            <div className="roadmap-end-glow" />
            <motion.div
              className="roadmap-end-icon"
              animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              🚀
            </motion.div>
            <div className="roadmap-end-title">Freelance Opérationnel</div>
            <div className="roadmap-end-sub">Vous êtes prêt à décrocher vos premiers clients</div>
            <motion.a
              href="/#tarif"
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 32px', marginTop: 20, background: 'var(--grad)', color: '#fff', borderRadius: '50px', fontWeight: 800, fontSize: 15, textDecoration: 'none' }}
              whileHover={{ scale: 1.06, boxShadow: '0 0 60px rgba(0,212,255,0.45)' }}
              data-cursor
            >
              Rejoindre la formation <ArrowRight size={16} />
            </motion.a>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activePhase && <PhaseModal phase={activePhase} onClose={() => setActivePhase(null)} />}
      </AnimatePresence>
    </div>
  )
}
