import { useMemo, useRef, useState } from 'react'

const galleries = {
  saas: [
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
  ],
  web: [
    'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  ],
  dashboard: [
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
  ],
  mobile: [
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?auto=format&fit=crop&w=1200&q=80',
  ],
}

const projects = [
  { title: 'CareFlow', type: 'SaaS', icon: '🏥', description: 'A simple operations dashboard for clinics, teams, and appointments.', stack: ['Laravel', 'React', 'PostgreSQL'], images: galleries.saas },
  { title: 'LinkNest', type: 'Web App', icon: '🔗', description: 'A customizable profile page for creators to collect their important links.', stack: ['React', 'Tailwind', 'Node.js'], images: galleries.web },
  { title: 'Stockwise', type: 'Dashboard', icon: '📦', description: 'Inventory insights and low-stock alerts for growing small businesses.', stack: ['Laravel', 'MySQL', 'Chart.js'], images: galleries.dashboard },
  { title: 'TeamSprint', type: 'SaaS', icon: '🏃', description: 'A light project planner built for teams that want less busywork.', stack: ['React', 'REST API', 'PostgreSQL'], images: galleries.saas },
  { title: 'PocketLedger', type: 'Mobile', icon: '💸', description: 'A friendly spending companion with smart monthly summaries.', stack: ['React Native', 'Firebase', 'TypeScript'], images: galleries.mobile },
  { title: 'CourseCraft', type: 'Web App', icon: '🎓', description: 'A learning workspace for students, mentors, notes, and milestones.', stack: ['Laravel', 'Vue', 'MySQL'], images: galleries.web },
  { title: 'SafeGate', type: 'Dashboard', icon: '🛡️', description: 'Role-based access and activity monitoring for internal systems.', stack: ['Laravel', 'Spatie', 'Docker'], images: galleries.dashboard },
  { title: 'EventBloom', type: 'Web App', icon: '✨', description: 'Event discovery, RSVP management, and cheerful guest updates.', stack: ['React', 'Node.js', 'MongoDB'], images: galleries.web },
  { title: 'PulseBoard', type: 'Dashboard', icon: '📈', description: 'A clear daily metrics board for product and support teams.', stack: ['React', 'PostgreSQL', 'REST API'], images: galleries.dashboard },
]

function ProjectGallery({ project }) {
  const [activeImage, setActiveImage] = useState(0)
  const touchStart = useRef(null)
  const changeImage = (change) => setActiveImage(current => (current + change + project.images.length) % project.images.length)
  const handleTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > 45) changeImage(distance > 0 ? -1 : 1)
    touchStart.current = null
  }

  return <div className="relative h-48 overflow-hidden bg-slate-100 sm:h-56" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={handleTouchEnd}>
    <img src={project.images[activeImage]} alt={`${project.title} preview ${activeImage + 1}`} className="h-full w-full object-cover transition duration-500" />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
    <div className="absolute bottom-3 left-4 flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-base shadow-sm">{project.icon}</span><span className="rounded-full bg-slate-950/60 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">{activeImage + 1} / {project.images.length}</span></div>
    <span className="absolute right-4 top-3 rounded-full bg-white/85 px-2.5 py-1 text-xs font-bold text-slate-700 backdrop-blur">{project.type}</span>
    <button onClick={() => changeImage(-1)} aria-label={`Previous ${project.title} image`} data-tooltip="Previous image" className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-slate-900 shadow transition hover:scale-110">‹</button>
    <button onClick={() => changeImage(1)} aria-label={`Next ${project.title} image`} data-tooltip="Next image" className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-slate-900 shadow transition hover:scale-110">›</button>
    <div className="absolute bottom-3 right-4 flex gap-1.5">{project.images.map((image, index) => <button key={image} onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1} for ${project.title}`} className={`h-1.5 rounded-full transition-all ${activeImage === index ? 'w-5 bg-white' : 'w-1.5 bg-white/60 hover:bg-white'}`} />)}</div>
  </div>
}

export default function ProjectsPage({ darkMode, toggleDarkMode }) {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(projects.map(project => project.type))]
  const shownProjects = useMemo(() => filter === 'All' ? projects : projects.filter(project => project.type === filter), [filter])

  return <main className={darkMode ? 'min-h-screen bg-slate-950 text-white' : 'min-h-screen bg-slate-50 text-slate-900'}>
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4"><a href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 transition hover:text-violet-600 dark:text-slate-200"><span aria-hidden="true">←</span> Back to portfolio</a><button onClick={toggleDarkMode} data-tooltip="Change theme" aria-label="Toggle colour theme" className="rounded-md border border-slate-200 bg-white p-2 shadow-sm transition hover:border-violet-300 dark:border-slate-800 dark:bg-slate-900">{darkMode ? '☀️' : '🌙'}</button></div>
    </header>
    <section className="px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl fade-in-up"><p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300">Project archive</p><h1 className="text-5xl font-black tracking-tight sm:text-6xl">Ideas made <span className="text-gradient">visible.</span></h1><p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-400">A selection of sample projects across products, dashboards, mobile experiences, and SaaS platforms.</p></div>
      <div className="mt-10 flex flex-wrap gap-2">{filters.map(item => <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${filter === item ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/20 dark:bg-violet-500' : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'}`}>{item}</button>)}</div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{shownProjects.map((project, index) => <article key={project.title} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 dark:border-slate-800 dark:bg-slate-900" style={{ animationDelay: `${index * 65}ms` }}><ProjectGallery project={project} /><div className="p-5"><h2 className="text-xl font-black text-slate-900 dark:text-white">{project.title}</h2><p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.stack.map(item => <span key={item} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item}</span>)}</div><button className="mt-5 text-sm font-bold text-violet-600 transition hover:translate-x-1 dark:text-violet-300">View case study →</button></div></article>)}</div></div></section>
  </main>
}
