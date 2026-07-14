import { useRef, useState } from 'react'
import useScrollAnimation from '../hooks/useScrollAnimation'

const galleries = {
  healthcare: ['https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80'],
  web: ['https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80'],
  api: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80'],
}

function ProjectGallery({ project }) {
  const [active, setActive] = useState(0)
  const touchStart = useRef(null)
  const move = (direction) => setActive(current => (current + direction + project.images.length) % project.images.length)
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1)
    touchStart.current = null
  }

  return <div className="relative h-48 overflow-hidden bg-slate-100" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={onTouchEnd}>
    <img src={project.images[active]} alt={`${project.title} screenshot ${active + 1}`} className="h-full w-full object-cover transition duration-500" />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
    <div className="absolute bottom-3 left-4 right-14"><h3 className="text-xl font-black text-white drop-shadow-sm">{project.title}</h3><span className="mt-1 inline-block rounded-full bg-slate-950/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">{active + 1} / {project.images.length}</span></div>
    <button onClick={() => move(-1)} aria-label={`Previous ${project.title} image`} data-tooltip="Previous image" className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-slate-900 shadow transition hover:scale-110">‹</button>
    <button onClick={() => move(1)} aria-label={`Next ${project.title} image`} data-tooltip="Next image" className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg text-slate-900 shadow transition hover:scale-110">›</button>
    <div className="absolute bottom-3 right-4 flex gap-1.5">{project.images.map((image, index) => <button key={image} onClick={() => setActive(index)} aria-label={`Show image ${index + 1} for ${project.title}`} className={`h-1.5 rounded-full transition-all ${active === index ? 'w-5 bg-white' : 'w-1.5 bg-white/60 hover:bg-white'}`} />)}</div>
  </div>
}

function ProjectCard({ project, index }) {
  const ref = useScrollAnimation('fade-in-up', index * 120)
  return (
    <div ref={ref} className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
      <ProjectGallery project={project} />
      <div className="p-6 space-y-4"><p className="text-gray-600 dark:text-gray-300 leading-relaxed">{project.description}</p><div className="space-y-2"><p className="text-sm font-semibold text-gray-700 dark:text-gray-400">Tech Stack:</p><div className="flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold">{tech}</span>)}</div></div><div className="space-y-2"><p className="text-sm font-semibold text-gray-700 dark:text-gray-400">Key Features:</p><ul className="grid grid-cols-2 gap-2">{project.features.map((feature) => <li key={feature} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>{feature}</li>)}</ul></div><div className="pt-4 border-t border-gray-200 dark:border-gray-700"><a href={project.link} className="inline-flex items-center gap-2 text-blue-500 hover:text-purple-600 font-semibold transition-colors group/link">View Project <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg></a></div></div>
    </div>
  )
}

export default function Projects() {
  const projects = [
    {
      title: 'ProQuantic Pulse',
      description: 'Multi-tenant SaaS hospital management system with role-based access control, appointment scheduling, and advanced reporting.',
      tech: ['Laravel', 'PostgreSQL', 'React', 'Spatie Permissions'],
      features: ['Tenant Isolation', 'RBAC', 'RESTful API', 'Real-time Dashboard'],
      images: galleries.healthcare,
      link: '#',
    },
    {
      title: 'Linkhive',
      description: 'Personalized online hub for accessing profiles, portfolios, and projects. Built with modern frontend technologies and robust backend.',
      tech: ['Laravel', 'PHP', 'React', 'MySQL'],
      features: ['Profile Management', 'Project Showcase', 'Responsive Design', 'Dynamic Content'],
      images: galleries.web,
      link: '#',
    },
    {
      title: 'Healthcare Backend API',
      description: 'Secure RESTful API for seamless integration with third-party services. Handles patient records, appointments, and medical workflows.',
      tech: ['Laravel', 'PostgreSQL', 'REST API', 'Docker'],
      features: ['Secure Auth', 'HIPAA Compliance', 'High Performance', 'Scalable'],
      images: galleries.api,
      link: '#',
    },
  ]

  return (
    <section id="projects" className="py-20 px-6 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
        </div>

        {/* All Projects Link */}
        <div className="mt-16 text-center">
          <a
            href="/projects"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
