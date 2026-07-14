import { useState } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

const journey = [
  { date: 'Jun 2025 - Present', title: 'Software Engineer', company: 'INNORaft', icon: '⚡', type: 'experience', tags: ['Full Stack', 'Product Development'], current: true, description: 'Developing scalable web applications, building product features, optimizing performance, and collaborating with cross-functional teams.' },
  { date: 'Mar 2025 - Present', title: 'Software Engineer', company: 'SentientGeeks', icon: '🚀', type: 'experience', tags: ['Laravel', 'Multi-tenant SaaS'], current: true, description: 'Building enterprise SaaS applications with Laravel, REST APIs, third-party integrations, and multi-tenant architecture.' },
  { date: 'Jul 2023 - Feb 2025', title: 'Junior Web Developer', company: 'Matainja Technology', icon: '🛠️', type: 'experience', tags: ['Laravel', 'PostgreSQL', 'REST APIs'], description: 'Developed web applications and RESTful APIs, managed PostgreSQL data, fixed bugs, and shipped features for client projects.' },
  { date: 'Apr 2023 - Jun 2023', title: 'Software Engineer', company: 'Indian Cyber Security Solutions', icon: '🔐', type: 'experience', tags: ['HTML', 'CSS', 'JavaScript'], description: 'Built responsive interfaces, maintained websites, and developed practical frontend and secure-coding skills.' },
  { date: '2019 - 2023', title: 'Bachelor of Science in Computer Science', company: 'Maulana Abul Kalam Azad University of Technology', icon: '🎓', type: 'education', tags: ['CGPA 9.03 / 10'] },
  { date: '2017 - 2019', title: 'Higher Secondary (Class XII)', company: 'Higher Secondary School', icon: '📘', type: 'education', tags: ['Science Stream'] },
  { date: '2016', title: 'Secondary (Class X)', company: 'Secondary School', icon: '📚', type: 'education', tags: ['General Education'] },
]

const certifications = [
  { icon: '🐍', name: 'Python Problem Solving', issuer: 'HackerRank', level: 'Intermediate', date: '2022' },
  { icon: '💬', name: 'Softskill Certification', issuer: 'Professional Development', level: 'Intermediate', date: '2023' },
]

const colours = {
  experience: { name: 'Experience', line: 'from-violet-500 to-fuchsia-500', dot: 'bg-violet-500', badge: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200', border: 'border-l-violet-500', date: 'text-violet-600 dark:text-violet-300' },
  education: { name: 'Education', line: 'from-sky-500 to-cyan-400', dot: 'bg-sky-500', badge: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-200', border: 'border-l-sky-500', date: 'text-sky-600 dark:text-sky-300' },
}

function JourneyCard({ item, index }) {
  const ref = useScrollAnimation('fade-in-up', index * 85)
  const [expanded, setExpanded] = useState(false)
  const colour = colours[item.type]

  return <article ref={ref} className="journey-card relative pl-12 sm:pl-16">
    <span className={`journey-node ${colour.dot}`} aria-hidden="true">{item.icon}</span>
    <div className={`overflow-hidden rounded-xl border border-slate-200 border-l-4 ${colour.border} bg-white/85 shadow-sm transition duration-300 hover:shadow-lg hover:shadow-violet-500/10 dark:border-slate-800 dark:bg-slate-900/85`}>
      <button type="button" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} className="flex w-full items-start justify-between gap-3 p-4 text-left sm:p-5">
        <div><div className="mb-2 flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${colour.badge}`}>{colour.name}</span>{item.current && <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200">Current</span>}</div><h3 className="font-black text-slate-900 dark:text-white sm:text-lg">{item.title}</h3><p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{item.company}</p></div>
        <span className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-lg font-bold text-slate-600 transition-transform dark:bg-slate-800 dark:text-slate-300 ${expanded ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
      </button>
      <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><div className="border-t border-slate-100 px-4 pb-4 pt-4 dark:border-slate-800 sm:px-5 sm:pb-5"><p className={`text-xs font-bold uppercase tracking-wider ${colour.date}`}>{item.date}</p>{item.description && <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>}<div className="mt-4 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{tag}</span>)}</div></div></div></div>
    </div>
  </article>
}

function CertificationCard({ certification, index }) {
  const ref = useScrollAnimation('fade-in-left', index * 120)
  return <article ref={ref} className="rounded-xl border border-amber-200 border-l-4 border-l-amber-400 bg-white/85 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 dark:border-amber-900/70 dark:bg-slate-900/85"><span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-2xl dark:bg-amber-950">{certification.icon}</span><h3 className="font-bold leading-snug text-slate-900 dark:text-white">{certification.name}</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{certification.issuer}</p><div className="mt-4 flex items-center justify-between gap-2"><span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-950 dark:text-amber-200">{certification.level}</span><span className="text-xs font-medium text-slate-400">{certification.date}</span></div></article>
}

export default function Education() {
  const headingRef = useScrollAnimation('fade-in-up')
  return <section id="journey" className="px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-6xl"><div ref={headingRef} className="mb-10 text-center"><p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300">Career path</p><h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white md:text-5xl">My journey,</h2><p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">A color-coded path through the work and study that shaped me. Tap any card for the details.</p></div><div className="mb-7 flex flex-wrap justify-center gap-2 text-xs font-bold"><span className="rounded-full bg-violet-100 px-3 py-1.5 text-violet-700 dark:bg-violet-950 dark:text-violet-200">● Experience</span><span className="rounded-full bg-sky-100 px-3 py-1.5 text-sky-700 dark:bg-sky-950 dark:text-sky-200">● Education</span><span className="rounded-full bg-amber-100 px-3 py-1.5 text-amber-700 dark:bg-amber-950 dark:text-amber-200">● Certifications</span></div><div className="grid items-start gap-8 lg:grid-cols-4 lg:gap-10"><aside className="order-2 lg:order-1 lg:sticky lg:top-24"><h3 className="mb-5 text-lg font-black text-slate-900 dark:text-white">Certifications</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">{certifications.map((certification, index) => <CertificationCard key={certification.name} certification={certification} index={index} />)}</div></aside><div className="journey-tree-new relative order-1 space-y-4 lg:order-2 lg:col-span-3">{journey.map((item, index) => <JourneyCard key={`${item.company}-${item.date}`} item={item} index={index} />)}</div></div></div></section>
}
