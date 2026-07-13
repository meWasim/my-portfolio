import useScrollAnimation from '../hooks/useScrollAnimation'

const quickFacts = [
  ['Role', 'Full Stack Developer'],
  ['Experience', '2+ years'],
  ['Focus', 'Laravel · React · SaaS'],
  ['Location', 'Kolkata, India'],
]

export default function Resume() {
  const headingRef = useScrollAnimation('fade-in-up')
  const detailRef = useScrollAnimation('fade-in-left', 120)
  const actionRef = useScrollAnimation('fade-in-right', 220)

  return <section id="resume" className="px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-violet-500/20 sm:p-10 md:p-12">
      <div ref={headingRef} className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-amber-300">Résumé</p><h2 className="text-4xl font-black tracking-tight sm:text-5xl">Everything at a glance.</h2></div><span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-slate-200">Updated profile</span></div>
      <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
        <div ref={detailRef} className="lg:col-span-3"><p className="max-w-2xl text-lg leading-relaxed text-slate-300">Software engineer focused on reliable full-stack products, thoughtful user experiences, and scalable multi-tenant systems.</p><dl className="mt-7 grid gap-3 sm:grid-cols-2">{quickFacts.map(([label, value]) => <div key={label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"><dt className="text-xs font-bold uppercase tracking-wider text-violet-300">{label}</dt><dd className="mt-1 font-semibold text-white">{value}</dd></div>)}</dl></div>
        <div ref={actionRef} className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/30 to-fuchsia-500/10 p-6 lg:col-span-2"><div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-white text-xl text-slate-950">📄</div><h3 className="text-xl font-black">Download my résumé</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">A complete overview of my experience, education, and technical skills in one PDF.</p><a href="/Wasim_Ansari_resume.pdf" download className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-200"><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" /></svg>Download PDF</a></div>
      </div>
    </div>
  </section>
}
