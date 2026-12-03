import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Atom, BriefcaseBusiness, Check,
  ChevronDown, ChevronRight, CircuitBoard, Code2, Cpu, GraduationCap,
  Layers3, Lightbulb, Map as MapIcon, Menu, Radio, Route, Sparkles,
  Target, X,
} from 'lucide-react'

const milestones = [
  {
    id: 'origin', number: '01', name: 'Origin', subtitle: 'Where it started', period: 'THEN',
    icon: Lightbulb, color: 'blue', mapY: 218,
    intro: 'I chose to pursue engineering because I’ve always known that I was going to make things. The feeling that comes after finishing a project I’ve put hours into (like this one) is one I will never stop chasing. Beyond that, engineering is what will provide me with the ability to impact others’ lives, and improve them. This semester, I’ve gotten to explore aspects of engineering in class as well as participate in more rigorous environments through research, and through it all my love for engineering has only grown. So, overall, my engineering vision hasn’t changed, and my experiences in engineering classes this semester have only reinforced it.',
    tags: ['Motivation', 'EGR 101 reflection', 'Problem solving'], section: 'HOW HAS MY VISION CHANGED?',
    points: ['What is engineering?', 'Learning about the different majors in 101', 'Communication skills'],
    signal: 'Since I was a kid, I’ve loved making things.',
  },
  {
    id: 'exploration', number: '02', name: 'Exploration', subtitle: 'Finding my direction', period: 'NOW',
    icon: CircuitBoard, color: 'violet', mapY: 102,
    intro: 'Computer engineering is the most exciting prospect for me to explore my passion while being able to make an impact. The overlap between hardware and software allows computer engineering to be an incredibly diverse field, and many of the sects interest me. Embedded systems being one of the coolest, since I’ve been using microcontrollers I am very interested in learning about their architecture, how they work, and how they can impact the future.This aligns with my goals because I want to work to bring computing power to be smaller, faster, and cheaper so that important technologies can be accessed by more people. ',
    tags: ['Computer engineering', 'Hardware + software', 'Embedded systems'], section: 'WHY CME?',
    points: ['Build a strong base in mathematics, programming, circuits, and systems', 'Test ideas carefully and troubleshoot when the first attempt fails', 'Communicate clearly and collaborate across different areas of expertise'],
    signal: 'Computer engineering is where I find the coolest parts of computation.',
  },
  {
    id: 'development', number: '03', name: 'Development', subtitle: 'Building my foundation', period: 'NEXT',
    icon: Cpu, color: 'cyan', mapY: 218,
    intro: 'To be successful in computer engineering, I know I will have to dedicate myself to the process of learning, and it has to be hands-on. I’ve always been good at learning the theory behind things, especially in areas like physics, but to become a strong computer engineer I will have to go hands-on and learn through my own experiences (mainly mistakes) to build the intuition and knowledge required to make an impact Successful students in computer engineering know how to learn from their mistakes and keep the motivation up to come out the other side with products they can be proud of.Thus far through the semester I’ve already gotten some opportunity to learn through experience, and I know that they will only get more challenging. So, I have to remember to keep my growth mindset and make sure I always know why I keep going. There are several ways to see success in the end, but as I define it I want to have some interesting and novel projects I can call my own to confidently say I know what it is like to be a computer engineer.',
    tags: ['Technical skills', 'Academic growth', 'Projects + teamwork'], section: 'MY DEVELOPMENT PLAN',
    points: ['Practice programming, math, circuit analysis, and computer systems', 'Create projects', 'Learn to fail'],
    signal: 'What does a successful computer engineering student look like?',
  },
  {
    id: 'deployment', number: '04', name: 'Deployment', subtitle: 'Entering the profession', period: 'AFTER GRAD',
    icon: BriefcaseBusiness, color: 'amber', mapY: 103,
    intro: 'There are several ways to be a successful computer engineer, but at their core they all involve making a real difference in the field. I want to make a difference by contributing to real, novel research regarding something in the field (while I like the prospect of embedded systems, who’s to say what I will end up doing). Upon graduation, I hope to be going off to graduate school with the aim of getting a PhD ultimately. I want to find somewhere where interesting work is being done that I can contribute to. ',
    tags: ['First role', 'Team + industry', 'Meaningful work'], section: 'MY FIRST POST-GRAD MILESTONES',
    points: ['Join a collaborative team and contribute to a real engineering project', 'Keep developing practical skills through hands-on work', 'Measure my own success'],
    signal: 'Post-grad life...',
  },
  {
    id: 'destination', number: '05', name: 'Destination', subtitle: 'Looking further ahead', period: '5–10 YEARS',
    icon: Target, color: 'rose', mapY: 121,
    intro: 'Years after graduation, I hope to have started making progress making a difference in the field through my research, and hopefully I will have some accredited publications under my name. Hopefully I won’t be slowing down, and I will continue to research the areas that fascinate me and let me make a difference in the lives of others. If I also become a professor or some other kind of related educator as well, that would be great as I can spread my passion for computer engineering to others as well through instruction. ',
    tags: ['Long-term vision', 'Specialization', 'Impact'], section: 'MY LONG-TERM DIRECTION',
    points: ['Develop deeper expertise in computer engineering systems', 'Large projects', 'Educate others and share knowledge'],
    signal: 'Surely I will do something useful with my life, right?',
  },
]

const disciplines = [
  { title: 'Embedded systems', icon: CircuitBoard, note: 'Software working close to sensors, processors, and devices.' },
  { title: 'Computer architecture', icon: Layers3, note: 'How processors, memory, and systems fit together.' },
  { title: 'Digital electronics', icon: Radio, note: 'Logic, circuits, and the building blocks of computing.' },
  { title: 'Software development', icon: Code2, note: 'Designing programs and systems that solve real problems.' },
]

const routePath = 'M105 218 H132 L148 202 V174 L160 162 H194 L206 150 V132 L236 102 H260 H286 L300 116 V136 L314 150 H348 L360 162 V182 L396 218 H450 H476 L492 202 V182 L512 162 H550 L566 146 V128 L591 103 H640 H660 L676 119 V137 L694 155 H730 L746 171 V191 L773 218 H830 H850 L866 202 V179 L890 155 H922 L938 139 V121 H960'

function readPage() {
  const id = window.location.pathname.match(/^\/journey\/([^/]+)/)?.[1]
  return milestones.some((item) => item.id === id) ? id : 'overview'
}

function App() {
  const [page, setPage] = useState(readPage)
  const [mapSelection, setMapSelection] = useState('development')
  const [menuOpen, setMenuOpen] = useState(false)
  const [discipline, setDiscipline] = useState(0)
  const currentId = page === 'overview' ? mapSelection : page
  const current = useMemo(() => milestones.find((item) => item.id === currentId), [currentId])
  const activeIndex = milestones.findIndex((item) => item.id === current.id)

  useEffect(() => {
    const syncPage = () => setPage(readPage())
    window.addEventListener('popstate', syncPage)
    return () => window.removeEventListener('popstate', syncPage)
  }, [])

  function navigateTo(id) {
    if (id !== 'overview') setMapSelection(id)
    const url = id === 'overview' ? '/' : `/journey/${id}`
    window.history.pushState({}, '', url)
    setPage(id)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function openMilestone(id) {
    setMapSelection(id)
    navigateTo(id)
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-a" /><div className="ambient ambient-b" />
      <header className="topbar">
        <button className="brand" onClick={() => navigateTo('overview')} aria-label="NEXUS overview">
          <span className="brand-mark"><Atom size={19} strokeWidth={1.8} /></span>
          <span className="brand-copy"><b>NEXUS</b><small>ENGINEERING JOURNEY SYSTEM</small></span>
        </button>
        <div className="top-center"><span className="status-dot" /> PERSONAL NAVIGATION SYSTEM <span className="top-separator">/</span> EGR 101</div>
        <div className="top-right"><span className="version-label">SYS.01 <i>·</i> 2026</span><button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button></div>
      </header>

      <div className="workspace" id="top">
        <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
          <button className={`overview-link ${page === 'overview' ? 'active' : ''}`} onClick={() => navigateTo('overview')}><MapIcon size={15} /> JOURNEY OVERVIEW {page === 'overview' && <ChevronRight size={14} />}</button>
          <div className="side-label">JOURNEY INDEX <span>05 NODES</span></div>
          <nav className="milestone-nav" aria-label="Journey milestones">
            {milestones.map((item, index) => {
              const Icon = item.icon
              const isActive = page === item.id
              const isDone = page !== 'overview' && index < activeIndex
              return <button className={`nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`} key={item.id} onClick={() => openMilestone(item.id)} aria-current={isActive ? 'page' : undefined}>
                <span className={`nav-icon ${item.color}`}><Icon size={17} strokeWidth={1.8} /></span>
                <span className="nav-copy"><span className="nav-title"><i>{item.number}</i>{item.name}</span><small>{item.subtitle}</small></span>
                {isDone ? <Check className="nav-check" size={14} /> : isActive ? <ChevronRight className="nav-chevron" size={15} /> : null}
                {index < milestones.length - 1 && <span className="nav-connector" />}
              </button>
            })}
          </nav>
          <div className="side-bottom">
            <div className="progress-label"><span>{page === 'overview' ? 'MAP OVERVIEW' : 'CURRENT STAGE'}</span><b>{page === 'overview' ? '05' : `${String(activeIndex + 1).padStart(2, '0')} / 05`}</b></div>
            <div className="progress-track"><span style={{ width: `${page === 'overview' ? 100 : (activeIndex + 1) * 20}%` }} /></div>
            <p>{page === 'overview' ? 'Five stages. One evolving direction.' : current.subtitle}</p>
          </div>
        </aside>

        <main className="main-content">
          <section className={`hero-row ${page !== 'overview' ? 'page-hero' : ''}`}>
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> {page === 'overview' ? 'PERSONAL ENGINEERING ROADMAP' : <><button className="crumb-link" onClick={() => navigateTo('overview')}>JOURNEY OVERVIEW</button><span className="crumb-slash">/</span> STAGE {current.number}</>}</div>
              {page === 'overview' ? <><h1>Engineering <em>Roadmap</em></h1><p className="hero-sub">A map of where I’ve been, what I’m learning, and where I want to go.</p></> : <><h1>{current.name}<em>.</em></h1><p className="hero-sub">{current.subtitle} <span className="hero-separator">·</span> {current.period}</p></>}
            </div>
            <div className="hero-coordinates"><span>{page === 'overview' ? 'PATHWAY' : 'JOURNEY COORDINATES'}</span><b>{page === 'overview' ? <>2026 <i>—</i> 2036</> : <>NODE {current.number}</>}</b><small>{page === 'overview' ? 'AN OPEN-ENDED ROUTE' : 'COMPUTER ENGINEERING'}</small></div>
          </section>

          {page === 'overview' ? <JourneyAtlas selectedId={mapSelection} onSelect={openMilestone} activeIndex={milestones.findIndex((item) => item.id === mapSelection)} /> : <MilestonePage current={current} activeIndex={activeIndex} onNavigate={navigateTo} discipline={discipline} setDiscipline={setDiscipline} />}

          <footer className="page-footer"><span>NEXUS <i>·</i> PERSONAL CAREER NAVIGATION</span><span>DESIGNED TO EVOLVE <span className="footer-cross">✳</span></span></footer>
        </main>
      </div>
    </div>
  )
}

function JourneyAtlas({ selectedId, onSelect, activeIndex }) {
  return <section className="map-card atlas-card" aria-label="Interactive engineering journey atlas">
    <div className="map-toolbar"><div className="map-title"><Route size={15} /><span>ENGINEERING JOURNEY ATLAS</span><span className="map-count">/ 05 WAYPOINTS</span></div><div className="map-hint"><span className="hint-dot" /> SELECT A NODE TO OPEN ITS PAGE</div></div>
    <div className="journey-map atlas-map">
      <div className="map-grid" /><div className="terrain-glow" />
      <svg className="pcb-traces" viewBox="0 0 1000 310" preserveAspectRatio="none" aria-hidden="true">
        <g className="trace-bus">
          <path d="M0 44 H72 V62 H174 V76 H216 M0 55 H59 V73 H162 V88 H210"/>
          <path d="M285 38 H346 V54 H410 V72 H468 M286 50 H330 V67 H397 V84 H457"/>
          <path d="M681 39 H733 V56 H792 V72 H1000 M687 51 H745 V69 H805 V86 H1000"/>
          <path d="M105 267 V290 H55 V304 H0 M260 151 V183 H222 V199 H181"/>
          <path d="M450 267 V290 H506 V304 H571 M640 152 V181 H698 V198 H744 M830 267 V290 H905 V304 H1000"/>
        </g>
        <g className="trace-vias"><circle cx="72" cy="44" r="4"/><circle cx="174" cy="62" r="4"/><circle cx="346" cy="38" r="4"/><circle cx="410" cy="54" r="4"/><circle cx="733" cy="39" r="4"/><circle cx="792" cy="56" r="4"/><circle cx="55" cy="290" r="4"/><circle cx="222" cy="183" r="4"/><circle cx="506" cy="290" r="4"/><circle cx="698" cy="181" r="4"/><circle cx="905" cy="290" r="4"/></g>
        <g className="trace-holes"><circle cx="72" cy="44" r="1.5"/><circle cx="174" cy="62" r="1.5"/><circle cx="346" cy="38" r="1.5"/><circle cx="410" cy="54" r="1.5"/><circle cx="733" cy="39" r="1.5"/><circle cx="792" cy="56" r="1.5"/><circle cx="55" cy="290" r="1.5"/><circle cx="222" cy="183" r="1.5"/><circle cx="506" cy="290" r="1.5"/><circle cx="698" cy="181" r="1.5"/><circle cx="905" cy="290" r="1.5"/></g>
      </svg>
      <svg className="terrain-contours" viewBox="0 0 1000 310" preserveAspectRatio="none" aria-hidden="true">
        <g className="contour-group contour-a"><rect x="45" y="241" width="120" height="52" rx="5"/><rect x="54" y="247" width="102" height="40" rx="4"/><rect x="65" y="253" width="80" height="28" rx="3"/><rect x="76" y="259" width="58" height="16" rx="2"/></g>
        <g className="contour-group contour-b"><rect x="200" y="125" width="120" height="52" rx="5"/><rect x="209" y="131" width="102" height="40" rx="4"/><rect x="220" y="137" width="80" height="28" rx="3"/><rect x="231" y="143" width="58" height="16" rx="2"/></g>
        <g className="contour-group contour-c"><rect x="390" y="241" width="120" height="52" rx="5"/><rect x="399" y="247" width="102" height="40" rx="4"/><rect x="410" y="253" width="80" height="28" rx="3"/><rect x="421" y="259" width="58" height="16" rx="2"/></g>
        <g className="contour-group contour-d"><rect x="580" y="126" width="120" height="52" rx="5"/><rect x="589" y="132" width="102" height="40" rx="4"/><rect x="600" y="138" width="80" height="28" rx="3"/><rect x="611" y="144" width="58" height="16" rx="2"/></g>
        <g className="contour-group contour-e"><rect x="770" y="241" width="120" height="52" rx="5"/><rect x="779" y="247" width="102" height="40" rx="4"/><rect x="790" y="253" width="80" height="28" rx="3"/><rect x="801" y="259" width="58" height="16" rx="2"/></g>
        <path className="ridge-line" d="M0 245 C78 224 90 292 174 273 S241 119 321 139 S402 292 494 274 S565 115 650 140 S737 291 827 272 S912 155 1000 176" />
        <path className="ridge-line ridge-line-faint" d="M0 258 C78 237 90 305 174 286 S241 132 321 152 S402 305 494 287 S565 128 650 153 S737 304 827 285 S912 168 1000 189" />
      </svg>
      <svg className="map-depth" viewBox="0 0 1000 310" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="stem" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#80eaff" stopOpacity=".65"/><stop offset="1" stopColor="#80eaff" stopOpacity=".04"/></linearGradient><linearGradient id="route" x1="0" x2="1"><stop stopColor="#71a7ff"/><stop offset=".48" stopColor="#59e1f1"/><stop offset="1" stopColor="#f39dcd"/></linearGradient></defs>
        <g className="platforms">{milestones.map((item, index) => { const x = [105, 260, 450, 640, 830][index]; const floor = item.mapY + 49; return <g key={item.id} className={`platform-package package-${item.color}`}><ellipse className="platform-shadow" cx={x} cy={floor + 8} rx="38" ry="9"/><rect className="package-side" x={x - 34} y={floor - 11} width="68" height="21" rx="4"/><rect className="package-top" x={x - 32} y={floor - 16} width="64" height="20" rx="3"/><rect className="package-die" x={x - 19} y={floor - 11} width="38" height="10" rx="1.5"/><path className="package-pins" d={`M${x-25} ${floor-16} v-4 h5 M${x-10} ${floor-16} v-4 h5 M${x+5} ${floor-16} v-4 h5 M${x+20} ${floor-16} v-4 h5 M${x-25} ${floor+4} v4 h5 M${x-10} ${floor+4} v4 h5 M${x+5} ${floor+4} v4 h5 M${x+20} ${floor+4} v4 h5`}/><path className="depth-stem" d={`M${x} ${item.mapY + 19} L${x} ${floor - 5}`} stroke="url(#stem)"/><circle className="stem-pin" cx={x} cy={floor - 5} r="2"/></g> })}</g>
        <path className="route-base" d={routePath} />
        <path className="route-progress" pathLength="100" style={{ strokeDasharray: `${(activeIndex / 4) * 100} 100` }} d={routePath} />
        <circle className="route-beacon" r="3"><animateMotion dur="8s" repeatCount="indefinite" path={routePath} /></circle>
      </svg>
      <div className="board-mark"><Cpu size={13}/><span>CONTROLLER</span><b>CE-01</b></div>
      <div className="map-dest-label"><span>DESTINATION VECTOR</span><b>MY FUTURE</b><ArrowUpRight size={14} /></div>
      {milestones.map((item, index) => {
        const Icon = item.icon
        const isActive = selectedId === item.id
        const isPast = index < activeIndex
        return <button key={item.id} className={`map-node node-${index + 1} ${item.color} ${isActive ? 'selected' : ''} ${isPast ? 'node-done' : ''}`} onClick={() => onSelect(item.id)} aria-label={`Open stage ${item.number}: ${item.name}`}>
          <span className="node-halo"/><span className="node-core"><Icon size={19} strokeWidth={1.7}/></span><span className="node-caption"><i>{item.number} / {item.period}</i><b>{item.name}</b></span>
        </button>
      })}
      <div className="map-axis axis-one">PAST</div><div className="map-axis axis-two">IN PROGRESS</div><div className="map-axis axis-three">FUTURE</div>
      <div className="map-coord coord-a">BOARD: CE-01<br/>BUS: 32-BIT</div><div className="map-coord coord-b">ATLAS // 01</div>
      <div className="map-scale"><span>LOW SIGNAL</span><i/><i/><i/><i/><span>HIGH SIGNAL</span></div>
    </div>
    <div className="map-footer"><span><span className="legend-dot"/> PERSONAL PATHWAY</span><span><span className="legend-line"/> TRANSFERABLE SKILLS</span><span className="map-foot-note">THE ROUTE CAN CHANGE AS I DO <Sparkles size={12}/></span></div>
  </section>
}

function MilestonePage({ current, activeIndex, onNavigate, discipline, setDiscipline }) {
  const Icon = current.icon
  return <motion.section className="milestone-page" key={current.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .24 }}>
    <div className="page-landscape">
      <div className="landscape-grid"/><div className={`landscape-orb ${current.color}`}><Icon size={31}/></div>
      <div className="landscape-rings"><i/><i/><i/><i/></div>
      <div className="landscape-coordinate"><span>WAYPOINT</span><b>{current.number}<i> / 05</i></b></div>
      <div className="landscape-copy"><span>{current.period} · ENGINEERING JOURNEY</span><strong>{current.name}</strong><small>{current.signal}</small></div>
      <div className="landscape-elevation"><span>ATLAS LAYER</span><b>{String(activeIndex + 1).padStart(2, '0')}</b><span>VECTOR STABLE</span></div>
    </div>
    <div className="page-content-grid">
      <article className="answer-panel">
        <div className="answer-panel-top"><span><GraduationCap size={14}/> MY RESPONSE</span></div>
        <h2>{current.section}</h2>
        <p className="page-answer">{current.intro}</p>
        <div className="tag-row">{current.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="checkpoint-heading"><span>KEY MILESTONES</span><span>///</span></div>
        <ul className="checkpoint-list">{current.points.map((point, index) => <li key={point}><span className="check-square">0{index + 1}</span>{point}</li>)}</ul>
      </article>
      <aside className="field-panel">
        {current.id === 'exploration' ? <>
          <div className="field-panel-head"><div><div className="eyebrow small"><span className="eyebrow-line"/> FIELD SCAN</div><h3>Computer engineering</h3></div><span className="scan-icon"><Cpu size={17}/></span></div>
          <p className="explore-desc">A field at the intersection of hardware and software. Select a pathway to see where it leads.</p>
          <div className="discipline-list">{disciplines.map((item, index) => { const SubIcon = item.icon; return <button key={item.title} className={`discipline-item ${discipline === index ? 'discipline-active' : ''}`} onClick={() => setDiscipline(index)}><span className="discipline-icon"><SubIcon size={15}/></span><span>{item.title}</span><ChevronDown className={discipline === index ? 'chevron-open' : ''} size={14}/></button> })}</div>
          <AnimatePresence mode="wait"><motion.div key={discipline} className="discipline-detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .15 }}><span className="detail-pip"/>{disciplines[discipline].note}</motion.div></AnimatePresence>
        </> : <>
          <div className="field-panel-head"><div><div className="eyebrow small"><span className="eyebrow-line"/> FIELD NOTE</div><h3>{current.subtitle}</h3></div><span className={`scan-icon ${current.color}`}><Icon size={17}/></span></div>
          <p className="field-note-copy">{current.signal}</p>
          <div className="mini-route"><div className="mini-route-line"/><div className="mini-route-nodes">{milestones.map((item, index) => <button key={item.id} className={`${index < activeIndex ? 'passed' : ''} ${item.id === current.id ? 'current' : ''}`} onClick={() => onNavigate(item.id)} aria-label={`Go to ${item.name}`}><span>{item.number}</span></button>)}</div></div>
          <div className="mini-route-labels"><span>ORIGIN</span><span>DESTINATION</span></div>
          <div className="field-stat"><span>JOURNEY POSITION</span><b>{String(activeIndex + 1).padStart(2, '0')} <i>/ 05</i></b></div>
        </>}
        <div className="field-panel-bottom"><Sparkles size={14}/><span>COMPUTER ENGINEERING IS AWESOME</span></div>
      </aside>
    </div>
    <div className="page-navigation"><button className="page-nav-button" onClick={() => onNavigate('overview')}><MapIcon size={14}/> BACK TO ATLAS</button><span className="page-nav-count">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> 05</span><div className="page-nav-arrows"><button className="page-nav-button" onClick={() => onNavigate(milestones[Math.max(0, activeIndex - 1)].id)} disabled={activeIndex === 0}><ArrowLeft size={14}/> PREVIOUS</button><button className="page-nav-button next" onClick={() => onNavigate(milestones[Math.min(4, activeIndex + 1)].id)} disabled={activeIndex === 4}>NEXT <ArrowRight size={14}/></button></div></div>
  </motion.section>
}

export default App
