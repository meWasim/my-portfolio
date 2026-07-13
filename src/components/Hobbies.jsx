import useScrollAnimation from '../hooks/useScrollAnimation'

const hobbies = [
  ['🧩', 'Problem solving', 'Finding elegant paths through tricky challenges.'],
  ['🌱', 'Learning', 'Exploring tools, systems, and ideas that make me better.'],
  ['🤝', 'Mentoring', 'Sharing what I know and growing with other developers.'],
  ['💡', 'Building', 'Turning curious ideas into useful little products.'],
]

export default function Hobbies() {
  const titleRef = useScrollAnimation('fade-in-up')
  return <section id="hobbies" className="px-4 py-16 sm:px-6 sm:py-24">
    <div className="mx-auto max-w-6xl rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-amber-50 p-5 dark:border-violet-900/50 dark:from-slate-900 dark:via-violet-950/40 dark:to-slate-900 sm:p-7 md:p-12">
      <div ref={titleRef} className="mb-9 max-w-xl"><p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300">Off the keyboard</p><h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white">A few things that keep my curiosity switched on.</h2></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{hobbies.map(([icon, title, description], index) => <Hobby key={title} icon={icon} title={title} description={description} index={index} />)}</div>
    </div>
  </section>
}

function Hobby({ icon, title, description, index }) {
  const ref = useScrollAnimation('fade-in-up', index * 100)
  return <div ref={ref} className="group rounded-xl border border-white bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:rotate-[1deg] hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/90"><span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-2xl transition group-hover:scale-110 group-hover:rotate-6 dark:bg-violet-950">{icon}</span><h3 className="font-bold text-slate-900 dark:text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p></div>
}
