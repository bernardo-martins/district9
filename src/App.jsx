import React, { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, BookOpen, BrainCircuit, Check, CircleDollarSign, HeartPulse, Menu, Plane, Search, Trophy, X, Zap } from 'lucide-react'

const engagements = [
  { number: '01', title: 'Integrate AI', text: 'Add useful AI capabilities to the systems and tools your organization already uses.', points: ['AI assistants', 'Knowledge search and Q&A', 'Existing software integration', 'Private and local AI options'], icon: BrainCircuit },
  { number: '02', title: 'Automate work', text: 'Take repetitive steps out of everyday work, giving your team more time for the things that need their attention.', points: ['Document processing', 'Reporting automation', 'Administrative workflows', 'Data movement and validation'], icon: Zap },
  { number: '03', title: 'Solve problems', text: 'Build simple, focused software when the tools already available do not quite solve the problem.', points: ['Understand the problem and workflow', 'Build a useful first version', 'Try it with the people who will use it', 'See what is working and what is not'], icon: Search },
]

const sectors = [
  { name: 'Tourism', icon: Plane, text: 'Guest support, operational coordination, local knowledge, and service personalization.' },
  { name: 'Healthcare', icon: HeartPulse, text: 'Administrative workflows, structured knowledge, staff support, and clearer information access.' },
  { name: 'Sports', icon: Trophy, text: 'Performance information, team operations, training support, and connected data systems.' },
  { name: 'Finance', icon: CircleDollarSign, text: 'Document workflows, internal knowledge, reporting, analysis, and controlled decision support.' },
  { name: 'Education', icon: BookOpen, text: 'Active learning, content assistants, structured reasoning, feedback, and teacher support.' },
]

function Brand() {
  return <a className="brand brand-logo" href="#top" aria-label="District9 home"><span className="logo-grid" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</span><span className="logo-divider" /><span className="logo-word">district<sup>9</sup></span></a>
}

const clusterConfig = {
  particleCount: 92,
  categoryCount: 4,
  colors: ['#315f8a', '#b56b49', '#789845', '#765f9e'],
  cursorRadius: 175,
  captureThreshold: 0.38,
  idleMotionStrength: 10,
  attractionStrength: 0.022,
  repulsionStrength: 0.18,
  animationDamping: 0.84,
  clusteringStrength: 0.96,
  returnToScatterSpeed: 0.005,
  releaseStrength: 1.15,
  releaseRecoveryTime: 1100,
}

function ParticleCluster() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame
    let pointerInside = false
    const pointer = { x: -1000, y: -1000 }
    let seed = 9471
    const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
    const particles = Array.from({ length: clusterConfig.particleCount }, (_, index) => ({
      category: index % clusterConfig.categoryCount,
      xRatio: .08 + random() * .84,
      yRatio: .08 + random() * .84,
      x: 0, y: 0, vx: 0, vy: 0, activation: 0, captured: false, releasedUntil: 0,
      phase: random() * Math.PI * 2,
      secondaryPhase: random() * Math.PI * 2,
      driftScale: .65 + random() * .7,
      driftSpeed: .7 + random() * .65,
      driftBias: .7 + random() * .6,
      size: 1.8 + random() * 1.5,
    }))

    const clusterOffsets = [[-46,-38],[46,-34],[-43,42],[45,40]]

    function resize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles.forEach(particle => {
        if (!particle.x) { particle.x = particle.xRatio * width; particle.y = particle.yRatio * height }
      })
      if (reducedMotion) draw(0)
    }

    function draw(time) {
      context.clearRect(0, 0, width, height)
      particles.forEach(particle => {
        const originX = particle.xRatio * width
        const originY = particle.yRatio * height
        if (reducedMotion) { particle.x = originX; particle.y = originY }
        else {
          const dx = particle.x - pointer.x
          const dy = particle.y - pointer.y
          const distance = Math.hypot(dx, dy)
          const proximity = pointerInside ? Math.max(0, 1 - distance / clusterConfig.cursorRadius) : 0
          if (!particle.captured && time >= particle.releasedUntil && pointerInside && proximity >= clusterConfig.captureThreshold) particle.captured = true
          if (particle.captured && pointerInside) particle.activation += (1 - particle.activation) * .07
          else particle.activation = Math.max(0, particle.activation - clusterConfig.returnToScatterSpeed)
          if (!pointerInside && particle.activation === 0) particle.captured = false
          const cluster = clusterOffsets[particle.category]
          const clusterX = Math.max(30, Math.min(width - 30, pointer.x + cluster[0]))
          const clusterY = Math.max(30, Math.min(height - 30, pointer.y + cluster[1]))
          const influence = particle.activation * clusterConfig.clusteringStrength
          const primaryX = Math.cos(time * .00038 * particle.driftSpeed + particle.phase)
          const primaryY = Math.sin(time * .00031 / particle.driftSpeed + particle.phase)
          const secondaryX = Math.sin(time * .00017 * particle.driftBias + particle.secondaryPhase) * .48
          const secondaryY = Math.cos(time * .00021 / particle.driftBias + particle.secondaryPhase) * .42
          const idleX = (primaryX + secondaryX) * clusterConfig.idleMotionStrength * particle.driftScale
          const idleY = (primaryY + secondaryY) * clusterConfig.idleMotionStrength * particle.driftScale
          const targetX = originX * (1 - influence) + clusterX * influence + idleX
          const targetY = originY * (1 - influence) + clusterY * influence + idleY
          particle.vx += (targetX - particle.x) * clusterConfig.attractionStrength
          particle.vy += (targetY - particle.y) * clusterConfig.attractionStrength
          if (proximity > 0 && distance > 0) {
            particle.vx += (dx / distance) * proximity * clusterConfig.repulsionStrength
            particle.vy += (dy / distance) * proximity * clusterConfig.repulsionStrength
          }
          particle.vx *= clusterConfig.animationDamping
          particle.vy *= clusterConfig.animationDamping
          particle.x += particle.vx
          particle.y += particle.vy
        }
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fillStyle = clusterConfig.colors[particle.category]
        context.fill()
      })

      if (!reducedMotion) {
        for (let i = 0; i < particles.length; i += 1) {
          const first = particles[i]
          if (first.activation < .22) continue
          for (let j = i + 1; j < particles.length; j += 1) {
            const second = particles[j]
            if (first.category !== second.category || second.activation < .22) continue
            const distance = Math.hypot(first.x - second.x, first.y - second.y)
            if (distance > 68) continue
            const opacity = Math.min(first.activation, second.activation) * (1 - distance / 68) * .12
            context.beginPath()
            context.moveTo(first.x, first.y)
            context.lineTo(second.x, second.y)
            context.strokeStyle = `rgba(42, 43, 49, ${opacity})`
            context.lineWidth = .55
            context.stroke()
          }
        }
        if (pointerInside) {
          context.beginPath()
          context.arc(pointer.x, pointer.y, 25, 0, Math.PI * 2)
          context.strokeStyle = 'rgba(32, 34, 38, .2)'
          context.lineWidth = .7
          context.stroke()
        }
      }
    }

    function animate(time) {
      draw(time)
      frame = requestAnimationFrame(animate)
    }

    function move(event) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointerInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
    }
    function leave() { pointerInside = false }
    function releaseCluster(event) {
      const rect = canvas.getBoundingClientRect()
      const clickInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom
      if (!clickInside) return
      const now = performance.now()
      const captured = particles.filter(particle => particle.captured || particle.activation > .2)
      if (!captured.length) return
      captured.forEach(particle => {
        const dx = particle.x - pointer.x
        const dy = particle.y - pointer.y
        const distance = Math.max(12, Math.hypot(dx, dy))
        const variation = .72 + random() * .56
        particle.vx += (dx / distance) * clusterConfig.releaseStrength * variation
        particle.vy += (dy / distance) * clusterConfig.releaseStrength * variation
        particle.vx += (random() - .5) * .42
        particle.vy += (random() - .5) * .42
        particle.captured = false
        particle.activation = Math.min(particle.activation, .14)
        particle.releasedUntil = now + clusterConfig.releaseRecoveryTime + random() * 350
      })
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', releaseCluster, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('blur', leave)
    resize()
    if (!reducedMotion) frame = requestAnimationFrame(animate)

    return () => {
      observer.disconnect()
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', releaseCluster)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('blur', leave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div className="particle-cluster"><canvas ref={canvasRef} role="img" aria-label="Scattered information points organize into related clusters as you move through them" /><p><span /> Move through the field to reveal structure</p></div>
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><Brand /><span className="brand-position">Where AI meets real world problems</span><nav className={open ? 'open' : ''} onClick={() => setOpen(false)}><a href="#services">What we do</a><a href="#sectors">Sectors</a><a href="#about">About Bernardo</a></nav><a className="nav-cta" href="#contact">Let’s talk</a><button className="menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button></header>
}

function Hero() {
  return <section className="hero" id="top"><ParticleCluster /><div className="hero-copy"><p className="eyebrow">AI & AUTOMATION STUDIO · LISBON + VIENNA</p><h1>We put AI to work<br />in your <em>business.</em></h1><p className="hero-lead">We help teams connect AI to the tools they already use, take the busywork out of daily tasks, and build software when they need something made for them.</p><div className="hero-actions"><a className="button primary" href="#contact">Tell us what you need <ArrowRight size={18} /></a><a className="button quiet" href="#services">See how we can help <ArrowDown size={18} /></a></div></div></section>
}

function Services() {
  return <section className="services section-pad" id="services"><div className="section-top"><div><p className="kicker">WHAT WE DO</p><h2>AI. Automation. Solutions.</h2></div><p>Every project starts with a real need. We listen, figure out what would help, and build a practical way forward.</p></div><div className="engagement-grid">{engagements.map(({ number, title, text, points, icon: Icon }) => <article key={title}><div className="card-top"><span>{number}</span><Icon size={28} /></div><h3>{title}</h3><p>{text}</p><ul>{points.map(point => <li key={point}><Check size={14} />{point}</li>)}</ul></article>)}</div></section>
}

function Sectors() {
  return <section className="sectors section-pad" id="sectors"><div className="section-top light"><div><p className="kicker">FOCUS SECTORS</p><h2>Technology in context.</h2></div><p>We work in fields where good information and smooth coordination can make a real difference to people.</p></div><div className="sector-list">{sectors.map(({ name, icon: Icon, text }, i) => <article key={name}><span>0{i + 1}</span><Icon size={26} /><h3>{name}</h3><p>{text}</p><ArrowRight size={19} /></article>)}</div></section>
}

function Prototype() {
  return <><section className="prototype section-pad"><div><p className="kicker">CURRENT PROJECT · EDUCATION</p><h2>AI that supports the learning process.</h2><p>We’re working on an interactive learning platform that helps students make sense of their course material. It offers clear explanations, helpful hints, practice, and feedback, so students can learn at their own pace instead of jumping straight to an answer.</p><div className="tag-row"><span>Find answers in course material</span><span>Step by step guidance</span><span>Practice and feedback</span><span>Private AI options</span></div></div><div className="product-card"><div className="product-bar"><span /><span /><span /><small>LEARNING SYSTEM</small></div><div className="product-body"><div className="lesson"><small>YOUR TOPIC</small><b>How does photosynthesis work?</b><div className="progress"><i /></div><span>Lesson 3 of 5</span></div><div className="assistant"><small>LEARNING ASSISTANT</small><p>Before I explain, what do you think a plant needs from its environment?</p><div><button>Light</button><button>Water</button><button>Carbon dioxide</button></div></div><div className="product-input">Share what you think… <ArrowRight size={16} /></div></div></div></section><section className="founder section-pad" id="about"><div className="founder-photo"><img src={`${import.meta.env.BASE_URL}bernardo-martins.jpeg`} alt="Bernardo Martins, founder of District9" /></div><div className="founder-copy"><p className="kicker">A LITTLE ABOUT ME</p><h2>Technology starts with people.</h2><p>I’m Bernardo, the person behind District9. I like figuring out where technology can make someone’s day a little easier, then finding a practical way to make it happen.</p><p>I work on AI, automation, and custom software. I stay involved from our first conversation through to the finished project, so we can keep the work clear, useful, and grounded in what your team actually needs.</p><a className="button primary" href="#contact">Tell me about your project <ArrowRight size={18} /></a></div></section></>
}

function Contact() {
  const [state, setState] = useState('idle')
  async function submit(e) { e.preventDefault(); setState('sending'); const form=e.currentTarget; try { const r=await fetch('https://formsubmit.co/ajax/bernardomartins1999@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))}); if(!r.ok)throw new Error(); form.reset(); setState('sent') } catch { setState('error') } }
  return <section className="contact section-pad" id="contact"><div><p className="kicker">GET IN TOUCH</p><h2>What would you like to make easier?</h2><p>Tell us what is taking up too much time, or what you wish worked better. You don’t need to have it all figured out. We can talk through the options together.</p><small>Lisbon, Portugal · Vienna, Austria</small></div><form onSubmit={submit}><input className="honey" name="_honey" tabIndex="-1" /><label>Name<input name="name" placeholder="Your name" required /></label><label>Email<input type="email" name="email" placeholder="you@company.com" required /></label><label>Organization<input name="organization" placeholder="Company or organization" /></label><label>Message<textarea name="message" rows="5" placeholder="What are you hoping to improve?" required /></label><button disabled={state==='sending'}>{state==='sending'?'Sending…':'Send a message'} <ArrowRight size={18} /></button><p className={`form-status ${state}`} aria-live="polite">{state==='sent'&&'Thanks for getting in touch. We’ll get back to you soon.'}{state==='error'&&'Sorry, your message did not go through. Please try again.'}</p></form></section>
}

function Footer(){return <footer><Brand /><p className="footer-position">Where AI meets real world problems</p><span>© {new Date().getFullYear()}</span></footer>}
export default function App(){return <><Header/><main><Hero/><Services/><Sectors/><Prototype/><Contact/></main><Footer/></>}
