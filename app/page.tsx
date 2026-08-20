import Image from 'next/image'
import { ArrowUpRight, BriefcaseBusiness, Database, Download, Github, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react'
import CursorAura from '@/components/CursorAura'
import ThemeToggle from '@/components/ThemeToggle'
import NeonDashboard from '@/components/NeonDashboard'

const skills=['Power BI','SQL','Python','Data Analysis','Data Visualization','KPI Reporting','Power Query','Data Validation','Business Intelligence','Process Improvement','ML Data Operations']
const experience=[
  {company:'Advance Weapon and Equipment’s India Ltd.',role:'Graduate Trainee — Finance & Accounts',date:'Mar 2025 — Mar 2026',text:'Managed finance workflows, billing, ledger maintenance, vendor reconciliation and financial reporting while supporting operational efficiency.'},
  {company:'GlobalLogic Technologies Pvt. Ltd.',role:'Associate Analyst',date:'Nov 2023 — Feb 2024',text:'Analyzed large-scale datasets for Google Generative AI initiatives, performed validation, mining, trend analysis and root-cause analysis, and improved ML data workflows.'}
]

export default function Home(){
 return <main>
  <CursorAura/>
  <div className="ambient"><span/><span/><span/><span/></div>
  <nav className="nav glass-card">
   <a className="brand" href="#home"><span>S</span>SHAURYA</a>
   <div className="navlinks"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div>
   <ThemeToggle/>
  </nav>

  <section className="hero" id="home">
   <div className="hero-copy">
    <div className="eyebrow"><Sparkles size={15}/> DATA • BI • AUTOMATION</div>
    <h1>Turning complex data into <span className="gradient-text">clear business decisions.</span></h1>
    <p>Data Analyst & Business Intelligence professional focused on analytics, reporting automation, AI data operations and process improvement.</p>
    <div className="hero-actions"><a className="btn primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn ghost" href="/Shaurya_Resume_2026.pdf" download>Resume <Download size={17}/></a></div>
    <div className="mini-stats"><div><b>Power BI</b><span>Dashboarding</span></div><div><b>SQL</b><span>Data workflows</span></div><div><b>Python</b><span>Automation</span></div></div>
   </div>
   <div className="hero-visual">
    <div className="portrait-shell glass-card"><div className="portrait-glow"></div><Image src="/profile.jpg" alt="Shaurya professional portrait" width={820} height={1100} priority/><div className="availability"><i/> OPEN TO OPPORTUNITIES</div></div>
    <div className="floating-code glass-card">SELECT insights<br/>FROM performance<br/><span>WHERE impact = 'high';</span></div>
   </div>
  </section>

  <section className="section" id="about">
   <div className="section-title"><small>01 / PROFILE</small><h2>Analytical thinking.<br/><span>Business impact.</span></h2></div>
   <div className="about-grid">
    <div className="about-copy glass-card"><p>I work at the intersection of data analysis, business intelligence, reporting automation and AI data operations. My focus is to transform large or messy datasets into reliable KPIs, visual stories and actionable recommendations for business teams.</p><div className="contact-strip"><span><MapPin size={16}/> Kanpur, India</span><span><Mail size={16}/> sshaurya1703@gmail.com</span></div></div>
    <div className="about-code glass-card"><pre><code><span>const</span> analyst = {'{'}{`\n  `}name: <b>'Shaurya'</b>,{`\n  `}focus: [<b>'BI'</b>, <b>'Analytics'</b>, <b>'Automation'</b>],{`\n  `}mindset: <b>'insight → action'</b>{`\n`}{'}'}</code></pre></div>
   </div>
  </section>

  <section className="section" id="experience">
   <div className="section-title"><small>02 / EXPERIENCE</small><h2>Professional <span>timeline.</span></h2></div>
   <div className="timeline">{experience.map((e,i)=><article className="timeline-item glass-card" key={e.company}><div className="timeline-index">0{i+1}</div><div><span className="date">{e.date}</span><h3>{e.role}</h3><h4>{e.company}</h4><p>{e.text}</p></div><BriefcaseBusiness className="timeline-icon"/></article>)}</div>
  </section>

  <section className="section projects" id="projects">
   <div className="section-title"><small>03 / SELECTED WORK</small><h2>Dashboards that <span>move.</span></h2></div>
   <div className="project-grid">
    <article className="project-card featured"><div className="project-copy"><span className="tag">POWER BI / ANALYTICS</span><h3>Swiggy Food Delivery Analytics</h3><p>An executive-style analytics experience focused on revenue, orders, customers, restaurants, delivery efficiency, retention and category performance.</p><div className="chips"><span>Revenue KPIs</span><span>Customer Retention</span><span>Delivery Analytics</span></div></div><NeonDashboard/></article>
    <article className="project-card glass-card"><div className="iconbox"><Database/></div><span className="tag">SQL + POWER BI</span><h3>Sales Operations Automation & Performance Analytics</h3><p>Automated SQL reporting workflows and Power BI KPI dashboards for sales performance, operational productivity, trend analysis and stakeholder visibility.</p><div className="project-footer"><span>Data cleaning • Power Query • Reporting</span><ArrowUpRight/></div></article>
    <article className="project-card glass-card image-card"><Image src="/dashboard-reference.png" alt="Dashboard project reference" fill sizes="(max-width: 900px) 100vw, 50vw"/><div className="image-overlay"><span className="tag">REFERENCE VISUAL</span><h3>Analytics-first visual system</h3><p>Your uploaded dashboard is used as the visual language reference for the neon motion dashboard above.</p></div></article>
   </div>
  </section>

  <section className="section" id="skills"><div className="section-title"><small>04 / TOOLKIT</small><h2>Skills with <span>signal.</span></h2></div><div className="skills-wrap">{skills.map((s,i)=><div className="skill-pill" style={{animationDelay:`${i*.07}s`}} key={s}>{s}</div>)}</div></section>

  <section className="section education"><div className="section-title"><small>05 / EDUCATION</small><h2>Foundation in <span>computing.</span></h2></div><div className="edu-card glass-card"><div><span>Bachelor of Computer Applications</span><h3>Dr. Virendra Swarup Institute of Computer Studies, Kanpur</h3><p>Chhatrapati Shahu Ji Maharaj University • 2023</p></div><div className="edu-meta">Java / C++<br/>Statistics<br/>SQL</div></div></section>

  <section className="section contact" id="contact"><div className="contact-card"><small>AVAILABLE FOR DATA & BI OPPORTUNITIES</small><h2>Have a problem hidden in data?<br/><span>Let’s make it visible.</span></h2><div className="contact-actions"><a className="btn primary" href="mailto:sshaurya1703@gmail.com">Email me <Mail size={17}/></a><a className="btn ghost" href="https://www.linkedin.com/in/sshaurya17" target="_blank" rel="noreferrer">LinkedIn <Linkedin size={17}/></a><a className="btn ghost" href="https://github.com/" target="_blank" rel="noreferrer">GitHub <Github size={17}/></a></div></div></section>
  <footer><span>© 2026 Shaurya</span><span>Built for data, motion & impact.</span></footer>
 </main>
}
