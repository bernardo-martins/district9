import {
  ArrowDown, ArrowRight, BrainCircuit, Check, CircuitBoard, Database,
  FileText, Gauge, Lightbulb, Menu, Network, Quote, X, Zap,
} from 'lucide-react'
import { useState } from 'react'

const services = [
  { number: '01', icon: Gauge, title: 'AI Process Discovery', text: 'Find where AI can create measurable value inside your operations.', tags: ['Workflow review', 'Bottleneck analysis', 'Opportunity assessment', 'Prototype roadmap'] },
  { number: '02', icon: Database, title: 'AI Assistants & Knowledge', text: 'Turn internal documents and expertise into useful, controlled tools.', tags: ['Document Q&A', 'Knowledge assistants', 'Retrieval systems', 'Private AI options'] },
  { number: '03', icon: Zap, title: 'Automation & Internal Tools', text: 'Reduce repetitive work with focused systems that fit the way your team works.', tags: ['Reporting automation', 'Document processing', 'Data workflows', 'Dashboards'] },
  { number: '04', icon: CircuitBoard, title: 'IoT & Connected Systems', text: 'Prototype practical ways to collect, process, and act on real-world data.', tags: ['Sensor prototypes', 'Monitoring systems', 'Device dashboards', 'Edge processing'] },
  { number: '05', icon: Network, title: 'Advanced Computing', text: 'Explore quantum and quantum-inspired methods with clear-eyed feasibility work.', tags: ['Optimization', 'Simulation ideas', 'Research prototypes', 'Feasibility studies'] },
]

const useCases = [
  ['01', 'Operations', 'Automate repetitive reporting, document handling, and internal processes.'],
  ['02', 'Knowledge', 'Give teams reliable access to answers across internal documentation.'],
  ['03', 'Education', 'Turn static learning content into interactive activities and feedback.'],
  ['04', 'Social impact', 'Make NGO training materials easier to access and understand.'],
  ['05', 'Industry', 'Collect and interpret data from devices, sensors, and equipment.'],
  ['06', 'Research', 'Test whether advanced computing methods fit a complex problem.'],
]

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="brand" href="#top" aria-label="District9 home"><span className="brand-mark">D9</span><span>DISTRICT9</span></a>
    <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'open' : ''} aria-label="Main navigation">
      <a href="#services" onClick={() => setOpen(false)}>Services</a>
      <a href="#approach" onClick={() => setOpen(false)}>Approach</a>
      <a href="#prototype" onClick={() => setOpen(false)}>Work</a>
      <a href="#about" onClick={() => setOpen(false)}>About</a>
    </nav>
    <a className="header-cta" href="#contact">Start a conversation <ArrowRight size={16} /></a>
  </header>
}

function SectionLabel({ children }) { return <div className="section-label"><span />{children}</div> }

function Hero() {
  return <section className="hero" id="top">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-copy">
      <div className="eyebrow"><span className="status-dot" /> Technology studio · Vienna, Austria</div>
      <h1>Technology that solves<br /><em>the right problems.</em></h1>
      <p>District9 helps organizations identify where AI, automation, IoT, and emerging technologies can improve real workflows — then builds simple, useful systems around those opportunities.</p>
      <div className="hero-actions">
        <a className="button primary" href="#contact">Start a conversation <ArrowRight size={18} /></a>
        <a className="button secondary" href="#services">Explore services <ArrowDown size={18} /></a>
      </div>
    </div>
    <div className="hero-visual" aria-label="A process flows from understanding through prototyping to measurable value">
      <div className="signal-card signal-top"><span>01</span><div><small>START HERE</small><strong>Understand the process</strong></div></div>
      <div className="signal-line"><i /><i /><i /></div>
      <div className="core"><div className="core-ring"><BrainCircuit size={44} strokeWidth={1.3} /></div><small>DISTRICT9 SYSTEM</small><strong>BUILD · TEST · LEARN</strong></div>
      <div className="signal-line down"><i /><i /><i /></div>
      <div className="signal-card signal-bottom"><span>03</span><div><small>OUTCOME</small><strong>Proven operational value</strong></div><Check size={18} /></div>
      <div className="metric metric-a"><small>REPETITION</small><b>↓</b></div>
      <div className="metric metric-b"><small>CLARITY</small><b>↑</b></div>
    </div>
  </section>
}

function Philosophy() {
  return <section className="philosophy section-pad">
    <SectionLabel>OUR POINT OF VIEW</SectionLabel>
    <div className="statement-grid">
      <h2>We don’t start<br />with technology.</h2>
      <div><p className="lead">We start with the process, the people, and the bottlenecks.</p><p>Many organizations know AI matters, but not where it belongs. We map how work actually happens, identify the tasks worth improving, and apply technology only where it creates practical value.</p></div>
    </div>
    <div className="principles">
      <div><span>01</span><h3>Understand first</h3><p>Learn the real workflow before prescribing a tool.</p></div>
      <div><span>02</span><h3>Prototype small</h3><p>Test the idea quickly with real users and constraints.</p></div>
      <div><span>03</span><h3>Prove the value</h3><p>Scale only when the result is useful and measurable.</p></div>
    </div>
  </section>
}

function Services() {
  return <section className="services section-pad" id="services">
    <SectionLabel>CAPABILITIES</SectionLabel>
    <div className="section-heading"><h2>Practical systems.<br /><em>Built around your work.</em></h2><p>From process discovery to working prototypes, we focus on technology that fits real-world operations.</p></div>
    <div className="service-list">{services.map(({ number, icon: Icon, title, text, tags }) => <article className="service" key={title}>
      <div className="service-num">{number}</div><Icon className="service-icon" size={30} strokeWidth={1.4} />
      <div className="service-main"><h3>{title}</h3><p>{text}</p></div>
      <ul>{tags.map(tag => <li key={tag}>{tag}</li>)}</ul><ArrowRight className="service-arrow" size={20} />
    </article>)}</div>
  </section>
}

function ProcessOptimization() {
  const steps = ['Map current workflows', 'Find repetitive and knowledge-heavy tasks', 'Separate useful applications from noise', 'Design and test a focused prototype', 'Integrate what works into daily operations']
  return <section className="optimization section-pad">
    <div className="optimization-copy"><SectionLabel>FROM AMBITION TO APPLICATION</SectionLabel><h2>Move from “we should use AI” to something specific.</h2><p>We help you identify the exact process, the exact constraint, and the smallest useful tool that can improve it.</p><a className="text-link" href="#contact">Discuss a process <ArrowRight size={17} /></a></div>
    <div className="step-list">{steps.map((step, i) => <div key={step}><span>{String(i + 1).padStart(2, '0')}</span><p>{step}</p><Check size={17} /></div>)}</div>
  </section>
}

function Prototype() {
  return <section className="prototype section-pad" id="prototype">
    <SectionLabel>FEATURED PROTOTYPE · EDUCATION</SectionLabel>
    <div className="prototype-grid">
      <div className="prototype-copy"><h2>From static lessons to<br /><em>active learning.</em></h2><p>An AI lesson assistant that lets teachers and learners interact with educational content through explanations, examples, quizzes, hints, and feedback.</p><div className="feature-chips">{['Load lesson content', 'Ask questions', 'Explain simply', 'Generate examples', 'Create practice', 'Check answers', 'Run locally'].map(x => <span key={x}><Check size={14} />{x}</span>)}</div><p className="prototype-note">One example of a broader capability: turning documents, knowledge, and workflows into useful interactive systems.</p></div>
      <div className="app-window">
        <div className="window-bar"><span /><span /><span /><small>LESSON ASSISTANT · LOCAL</small></div>
        <div className="window-body"><aside><b>Today’s lesson</b><div className="doc active"><FileText size={14} /> Photosynthesis</div><div className="doc"><FileText size={14} /> Cell structure</div><div className="local"><span className="status-dot" /> Local model ready</div></aside><main><div className="chat ai"><small>ASSISTANT</small><p>Photosynthesis is how plants turn light energy into chemical energy. Think of the leaf as a small solar-powered kitchen.</p></div><div className="chat user"><small>LEARNER</small><p>Can you give me a simple example?</p></div><div className="suggestions"><button>Give me an analogy</button><button>Quiz me</button></div><div className="input">Ask about this lesson… <ArrowRight size={16} /></div></main></div>
      </div>
    </div>
  </section>
}

function UseCases() {
  return <section className="use-cases section-pad"><SectionLabel>WHERE THIS WORKS</SectionLabel><div className="section-heading"><h2>Technology in context.</h2><p>Different sectors. The same discipline: understand the need, build the right-sized solution.</p></div><div className="case-grid">{useCases.map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
}

function Approach() {
  const steps = [['Understand', 'Observe the real process and its constraints.'], ['Identify', 'Find where technology can genuinely help.'], ['Prototype', 'Build the smallest version that tests the idea.'], ['Test', 'Put it in front of the people who will use it.'], ['Improve', 'Refine from evidence, not assumptions.'], ['Scale', 'Expand only when the value is clear.']]
  return <section className="approach section-pad" id="approach"><SectionLabel>HOW WE WORK</SectionLabel><div className="section-heading"><h2>Small steps.<br /><em>Clear evidence.</em></h2><p>We prefer useful prototypes over abstract transformation projects.</p></div><div className="timeline">{steps.map(([title, text], i) => <div key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></div>)}</div><blockquote><Quote size={25} /><p>“The goal is to prove value early and keep the system understandable.”</p></blockquote></section>
}

function About() {
  return <section className="about section-pad" id="about"><div className="about-card"><div className="portrait" aria-hidden="true"><div className="portrait-grid" /><span>BM</span><small>VIENNA · AT</small></div><div className="about-copy"><SectionLabel>ABOUT DISTRICT9</SectionLabel><h2>Technical depth.<br />Practical perspective.</h2><p>District9 is led by <strong>Bernardo Martins</strong>, a Portuguese AI and machine-learning engineer based in Vienna, Austria.</p><p>His work combines machine learning, software engineering, automation, and an interest in quantum technologies and IoT. District9 builds systems that help organizations improve real processes, use knowledge more effectively, and explore emerging technologies without unnecessary complexity.</p><div className="expertise"><span>Machine learning</span><span>Software engineering</span><span>Automation</span><span>IoT</span><span>Quantum technologies</span></div></div></div></section>
}

function Contact() {
  return <section className="contact section-pad" id="contact"><div className="contact-inner"><SectionLabel>LET’S TALK</SectionLabel><h2>Have a process worth<br /><em>improving?</em></h2><p>Tell us where work feels slow, repetitive, or harder than it needs to be. We’ll help you work out whether technology can make it better.</p><a className="email-link" href="mailto:bernardomartins1999@gmail.com">bernardomartins1999@gmail.com <ArrowRight size={24} /></a><div className="contact-meta"><span>Based in Vienna, Austria</span><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div></section>
}

function Footer() { return <footer><a className="brand" href="#top"><span className="brand-mark">D9</span><span>DISTRICT9</span></a><p>Practical technology for real-world organizations.</p><span>© {new Date().getFullYear()} District9</span></footer> }

export default function App() { return <><Header /><main><Hero /><Philosophy /><Services /><ProcessOptimization /><Prototype /><UseCases /><Approach /><About /><Contact /></main><Footer /></> }
