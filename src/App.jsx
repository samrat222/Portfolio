import { useMemo, useState } from 'react';
import { Icon } from './components/Icon';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { SectionHeader } from './components/SectionHeader';
import { useDarkMode } from './hooks/useDarkMode';
import {
  achievements,
  experience,
  highlights,
  profile,
  projectFilters,
  projects,
  skillGroups,
} from './data/portfolio';

const filterMap = {
  All: () => true,
  Mobile: (project) => project.stack.some((item) => item.includes('React Native') || item === 'Mobile UX'),
  Fintech: (project) => project.type.toLowerCase().includes('fintech') || project.stack.includes('Payments'),
  AI: (project) => project.stack.includes('AI'),
  Tooling: (project) => project.type.toLowerCase().includes('tooling') || project.stack.includes('npm CLI'),
  Web: (project) => project.stack.includes('React.js') || project.stack.includes('Web app'),
};

function App() {
  const [isDark, setIsDark] = useDarkMode();
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(
    () => projects.filter(filterMap[activeFilter]),
    [activeFilter],
  );

  return (
    <div className="site-bg min-h-screen overflow-hidden bg-cloud text-ink antialiased selection:bg-coral selection:text-white dark:bg-night dark:text-white">
      <FloatingTechIcons />
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((value) => !value)}
        resumeUrl={profile.resumeUrl}
      />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          visibleProjects={visibleProjects}
        />
        <Experience />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

function FloatingTechIcons() {
  const icons = [
    ['React Native', 'react', '00f5c8', 6, 16, '26vw', '-18vh', '-14vw', '24vh', '18vw', '36vh', 0, 34],
    ['React.js', 'react', '00f5c8', 82, 13, '-28vw', '22vh', '12vw', '30vh', '-18vw', '-18vh', 3, 39],
    ['Expo', 'expo', '00f5c8', 18, 36, '24vw', '26vh', '-13vw', '-28vh', '28vw', '-12vh', 7, 41],
    ['JavaScript', 'javascript', '00f5c8', 72, 39, '-34vw', '-20vh', '12vw', '26vh', '-24vw', '18vh', 1, 36],
    ['TypeScript', 'typescript', '00f5c8', 42, 18, '26vw', '34vh', '-28vw', '14vh', '16vw', '-26vh', 5, 43],
    ['Node.js', 'nodedotjs', '00f5c8', 8, 72, '36vw', '-28vh', '16vw', '20vh', '-12vw', '-34vh', 2, 40],
    ['Express.js', 'express', '00f5c8', 88, 68, '-36vw', '22vh', '-16vw', '-28vh', '14vw', '18vh', 6, 42],
    ['Prisma', 'prisma', '00f5c8', 34, 82, '26vw', '-38vh', '-18vw', '-13vh', '34vw', '14vh', 9, 45],
    ['REST APIs', 'swagger', '00f5c8', 61, 77, '-30vw', '-30vh', '18vw', '16vh', '-34vw', '-8vh', 4, 37],
    ['GitHub Actions', 'githubactions', '00f5c8', 51, 51, '34vw', '-24vh', '-30vw', '28vh', '18vw', '-34vh', 8, 46],
    ['Fastlane', 'fastlane', '00f5c8', 22, 90, '24vw', '-46vh', '-24vw', '-18vh', '32vw', '8vh', 11, 44],
    ['CircleCI', 'circleci', '00f5c8', 79, 91, '-34vw', '-46vh', '14vw', '-16vh', '-24vw', '10vh', 13, 41],
    ['Docker', 'docker', '00f5c8', 93, 31, '-42vw', '30vh', '-20vw', '-24vh', '8vw', '34vh', 10, 40],
    ['Detox', 'testinglibrary', '00f5c8', 5, 52, '34vw', '-26vh', '42vw', '22vh', '-4vw', '32vh', 14, 47],
    ['Jest', 'jest', '00f5c8', 67, 8, '-28vw', '28vh', '18vw', '38vh', '-38vw', '18vh', 12, 39],
    ['Firebase', 'firebase', '00f5c8', 28, 8, '38vw', '30vh', '-16vw', '42vh', '24vw', '14vh', 15, 43],
    ['Postman', 'postman', '00f5c8', 57, 93, '-24vw', '-40vh', '34vw', '-28vh', '-32vw', '6vh', 16, 44],
    ['Git', 'git', '00f5c8', 96, 83, '-46vw', '-34vh', '-22vw', '8vh', '-14vw', '-42vh', 18, 46],
    ['Java', 'openjdk', '00f5c8', 39, 63, '24vw', '-32vh', '-30vw', '-18vh', '32vw', '24vh', 19, 42],
    ['Python', 'python', '00f5c8', 14, 29, '42vw', '24vh', '12vw', '-30vh', '34vw', '36vh', 21, 45],
    ['C++', 'cplusplus', '00f5c8', 71, 59, '-34vw', '28vh', '20vw', '-34vh', '-42vw', '12vh', 23, 43],
  ];

  return (
    <div className="floating-tech-layer" aria-hidden="true">
      {icons.map(
        ([label, slug, color, left, top, x1, y1, x2, y2, x3, y3, delay, duration], index) => (
          <span
            key={label}
            className="floating-tech"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              '--x1': x1,
              '--y1': y1,
              '--x2': x2,
              '--y2': y2,
              '--x3': x3,
              '--y3': y3,
              '--rotate': `${index % 2 === 0 ? -18 - index : 14 + index}deg`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
            title={label}
          >
            <img
              src={`https://cdn.simpleicons.org/${slug}/${color}`}
              alt=""
              loading="lazy"
              style={{ animationDelay: `${index * 0.25}s` }}
            />
          </span>
        ),
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen px-5 pt-32 md:px-8">
      <div className="hero-gradient absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua to-transparent dark:via-coral" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 pb-20 md:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="eyebrow-chip mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:text-slate-100">
            <span className="h-2 w-2 rounded-full bg-coral shadow-[0_0_0_6px_rgba(251,113,133,0.16)]" />
            React Native, TypeScript, fintech and healthcare
          </p>
          <h1 className="gradient-title font-display text-5xl font-extrabold leading-[1.02] tracking-normal md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-600 dark:text-slate-300 md:text-2xl">
            I build polished mobile products with reliable architecture, fast release pipelines,
            and thoughtful user experience.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="button-primary">
              View case studies
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a href={profile.resumeUrl} download className="button-secondary">
              Download resume
              <Icon name="download" className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span>{profile.location}</span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <a className="link-hover" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <a className="link-hover" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="profile-card animate-float">
            <div className="profile-card-header">
              <div className="flex items-center gap-3">
                <span className="status-mark" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral dark:text-coral">
                    Current focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-300">
                    SDE 1 at Octopi-labs
                  </p>
                </div>
              </div>
              <span className="profile-badge">Available</span>
            </div>

            <div className="profile-statement">
              <span>Mobile systems</span>
              <strong>that stay fast, reliable, and calm under pressure.</strong>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="focus-chip">
                <Icon name="code" className="h-4 w-4" />
                React Native
              </div>
              <div className="focus-chip">
                <Icon name="spark" className="h-4 w-4" />
                Fintech UX
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item.label} className="metric-row">
                  <span className="font-display text-3xl font-semibold text-ink dark:text-white">
                    {item.value}
                  </span>
                  <span className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell">
      <Reveal>
        <SectionHeader
          eyebrow="About"
          title="A product-minded engineer with a mobile-first craft."
          description={profile.summary}
        />
      </Reveal>
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {[
          ['Architecture', 'Reusable TypeScript foundations for scalable React Native apps.'],
          ['Performance', 'Rendering and API handling improvements that keep screens responsive.'],
          ['Shipping', 'Automated Android and iOS releases with GitHub Actions and Fastlane.'],
        ].map(([title, text], index) => (
          <Reveal key={title} delay={index * 90} className="about-tile">
            <Icon name={index === 0 ? 'layers' : index === 1 ? 'spark' : 'code'} className="h-5 w-5" />
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <Reveal>
        <SectionHeader
          eyebrow="Tech Stack"
          title="Practical tools, organized by how products get shipped."
          description="The stack is intentionally focused: mobile interfaces, typed app logic, APIs, release automation, and verification."
        />
      </Reveal>
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-5">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 80} className="skill-card">
            <div className={`skill-orb skill-${group.tone}`} />
            <h3>{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects({ activeFilter, setActiveFilter, visibleProjects }) {
  return (
    <section id="projects" className="section-shell">
      <Reveal>
        <SectionHeader
          eyebrow="Featured Projects"
          title="Case-study style snapshots from shipped products and tools."
          description="Each card is framed around the product problem, the engineering response, and the measurable or practical result."
        />
      </Reveal>

      <Reveal className="mb-10 flex justify-center">
        <div className="filter-bar">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? 'filter-active' : ''}
            >
              {filter}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto grid w-full max-w-7xl gap-5 overflow-hidden lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <Reveal key={project.title} delay={index * 80} className="min-w-0">
            <article className={`project-card ${project.featured ? 'project-featured' : ''}`}>
              <div className="project-card-head mb-6 flex items-start justify-between gap-4 sm:mb-8">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral dark:text-coral sm:text-sm">
                    {project.type}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-ink dark:text-white sm:text-4xl">
                    {project.title}
                  </h3>
                </div>
                <span className="project-badge rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 dark:border-white/10 dark:text-slate-300">
                  Case study
                </span>
              </div>
              <ProjectBlock label="Problem" text={project.problem} />
              <ProjectBlock label="Solution" text={project.solution} />
              <ProjectBlock label="Impact" text={project.impact} />
              {project.links?.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      className="project-link"
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                      <Icon name="external" className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
              <div className="mt-7 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="stack-chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectBlock({ label, text }) {
  return (
    <div className="project-block mt-5 border-l border-slate-200 pl-4 dark:border-white/10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-shell">
      <Reveal>
        <SectionHeader
          eyebrow="Experience"
          title="A focused timeline at Octopi-labs."
          description="From intern to SDE 1, the work has centered on mobile product engineering, secure payment journeys, and faster shipping systems."
        />
      </Reveal>
      <div className="mx-auto max-w-5xl">
        {experience.map((job, index) => (
          <Reveal key={job.title} delay={index * 100} className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink dark:text-white">
                    {job.title}
                  </h3>
                  <p className="mt-1 font-medium text-pine dark:text-emerald-300">
                    {job.company} / {job.location}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                  {job.period}
                </span>
              </div>
              <ul className="mt-7 space-y-4">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-slate-600 dark:text-slate-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coral shadow-[0_0_0_5px_rgba(251,113,133,0.14)]" />
                    <span className="leading-7">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section-shell">
      <Reveal>
        <SectionHeader
          eyebrow="Achievements"
          title="Signals beyond day-to-day shipping."
          description="Open-source participation, coding competitions, and formal computer application education round out the engineering profile."
        />
      </Reveal>
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
        {achievements.map((item, index) => (
          <Reveal key={item} delay={index * 90} className="achievement-card">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{item}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-5 md:px-8 md:py-24">
      <Reveal className="contact-panel mx-auto max-w-6xl rounded-[1.6rem] p-6 text-white shadow-lift sm:rounded-[2rem] md:p-14">
        <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300 dark:text-pine">
              Contact
            </p>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-6xl">
              Let’s build something that feels considered.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/78 md:mt-6 md:text-lg md:leading-8">
              I’m open to product engineering conversations around React Native, mobile architecture,
              fintech workflows, healthcare apps, and CI/CD automation.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a className="contact-link" href={`mailto:${profile.email}`}>
              <Icon name="mail" className="h-5 w-5" />
              {profile.email}
            </a>
            <a className="contact-link" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" className="h-5 w-5" />
              {profile.phone}
            </a>
            <a className="contact-link" href={profile.linkedinUrl} rel="me noreferrer" target="_blank">
              <Icon name="external" className="h-5 w-5" />
              LinkedIn profile
            </a>
            <a className="contact-link" href={profile.resumeUrl} download>
              <Icon name="download" className="h-5 w-5" />
              Download resume
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default App;
