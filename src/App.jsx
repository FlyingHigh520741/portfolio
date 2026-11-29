import { useRef, useState } from 'react';
import Hero3D from './Hero3D.jsx';
import photo from './assets/Daniel.jpg';
import { links, experience, projects, skills, education } from './data.js';

function Tilt({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
  };
  const onLeave = () => {
    ref.current.style.transform = '';
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const items = [
    ['#experiencia', 'Experiência'],
    ['#projetos', 'Projetos'],
    ['#competencias', 'Competências'],
    ['#contato', 'Contato'],
  ];
  return (
    <header className="nav">
      <a href="#topo" className="brand" aria-label="Início">
        <span className="brand-mark" aria-hidden="true">
          <i /><i /><i />
        </span>
        Daniel Novais
      </a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu" className={open ? 'open' : ''}>
        {items.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="topo">
      <div className="hero-copy">
        <p className="hello">
          <img src={photo} alt="" width="44" height="44" />
          Oi, eu sou o Daniel
        </p>
        <h1>Automatizo processos e transformo dados em decisões.</h1>
        <p className="lede">
          Analista de dados no Bradesco, na área de crédito. Trabalho com Python, Databricks, SQL e Power BI, e estudo
          Engenharia de Software na FIAP.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#projetos">Ver projetos</a>
          <a className="btn btn-ghost" href="#contato">Falar comigo</a>
        </div>
      </div>
      <Hero3D />
    </section>
  );
}

function About() {
  return (
    <section className="about" aria-labelledby="sobre-t">
      <Tilt className="photo-block" max={10}>
        <img src={photo} alt="Retrato de Daniel Vieira Novais" />
      </Tilt>
      <div>
        <h2 id="sobre-t">Sobre mim</h2>
        <p>
          Comecei no varejo, organizando estoque e criando processos de loja. Hoje desenvolvo automações em Python,
          sustento pipelines de dados no Databricks e construo dashboards em Power BI que ajudam gerentes a enxergar
          oportunidades em produtos de crédito.
        </p>
        <p>
          Tenho formação técnica em Informática pela ETEC Abdias do Nascimento e gosto de usar tecnologia para resolver
          problemas reais do dia a dia do negócio.
        </p>
        <ul className="facts">
          <li><strong>São Paulo</strong> Onde moro e trabalho</li>
          <li><strong>FIAP</strong> Engenharia de Software, até 2027</li>
          <li><strong>2 anos</strong> De Bradesco, em dados e crédito</li>
        </ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experiencia" className="section" aria-labelledby="exp-t">
      <h2 id="exp-t">Experiência</h2>
      <ol className="timeline">
        {experience.map((job, i) => (
          <li key={i} className={job.current ? 'current' : ''}>
            <div className="when">
              <span>{job.period}</span>
              {job.place && <span className="where">{job.place}</span>}
            </div>
            <div className="what">
              <h3>
                {job.role}
                <span className="company">{job.company}</span>
              </h3>
              {job.current && <span className="badge">Atual</span>}
              {job.highlight && (
                <div className="ai-card">
                  <p className="ai-kicker">Em andamento</p>
                  <h4>{job.highlight.title}</h4>
                  <p>{job.highlight.text}</p>
                  <ol className="stages" aria-label="Fases do projeto">
                    {job.highlight.stages.map((s, i) => (
                      <li
                        key={s}
                        className={i < job.highlight.current ? 'done' : i === job.highlight.current ? 'now' : ''}
                        aria-current={i === job.highlight.current ? 'step' : undefined}
                      >
                        {s}
                      </li>
                    ))}
                  </ol>
                  <p className="ai-note">{job.highlight.note}</p>
                </div>
              )}
              {job.metric && (
                <p className="metric">
                  <span className="from">{job.metric.from}</span>
                  <span className="arrow" aria-label="para">›</span>
                  <span className="to">{job.metric.to}</span>
                  <span className="metric-label">{job.metric.label}</span>
                </p>
              )}
              {job.points.length > 0 && (
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {job.tags && (
                <p className="tags">
                  {job.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className="section" aria-labelledby="proj-t">
      <h2 id="proj-t">Projetos</h2>
      <p className="section-lede">Trabalhos da FIAP e estudos pessoais. Todo o código está no GitHub.</p>
      <div className="projects">
        {projects.map((p) => (
          <Tilt
            key={p.title}
            className={`project c-${p.color}${p.featured ? ' featured' : ''}`}
            max={p.featured ? 3 : 5}
          >
            {p.phones ? (
              <div className="shot phones">
                {p.phones.map((src, i) => (
                  <img key={src} src={src} alt={`Tela ${i + 1} do app ${p.title}`} loading="lazy" />
                ))}
              </div>
            ) : (
              <div className="shot">
                <img src={p.img} alt={`Tela do projeto ${p.title}`} loading="lazy" />
              </div>
            )}
            <div className="project-body">
              <p className="kind">
                {p.kind}
                {p.featured && <span className="new">Mais recente</span>}
              </p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {p.details && (
                <ul className="details">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
              {p.note && <p className="note">{p.note}</p>}
              <p className="tags">
                {p.techs.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
              <p className="project-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="competencias" className="section" aria-labelledby="skills-t">
      <h2 id="skills-t">Competências</h2>
      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className={`skill-block c-${s.color}`}>
            <h3>{s.group}</h3>
            <ul>
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="sub-h2">Formação</h2>
      <ul className="education">
        {education.map((e) => (
          <li key={e.school}>
            <h3>{e.school}</h3>
            <p>{e.course}</p>
            <p className="period">{e.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contato-t">
      <h2 id="contato-t">Vamos conversar?</h2>
      <p>Estou aberto a projetos, oportunidades e trocas sobre dados e desenvolvimento.</p>
      <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
      <p className="socials">
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#experiencia">Pular para o conteúdo</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <p>Daniel Vieira Novais, {new Date().getFullYear()}. Feito com React e Three.js.</p>
      </footer>
    </>
  );
}
