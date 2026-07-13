import useScrollAnimation from "../hooks/useScrollAnimation";

const journey = [
  {
    date: "Jun 2025 — Present",
    title: "Software Engineer",
    company: "INNORaft",
    icon: "⚡",
    colour: "from-amber-400 to-orange-500",
    tags: ["Full Stack", "Product Development"],
    current: true,
    description:
      "Developing scalable web applications, building new product features, optimizing performance, collaborating with cross-functional teams, and maintaining high-quality code using modern development practices.",
  },
  {
    date: "Mar 2025 — Present",
    title: "Software Engineer",
    company: "SentientGeeks",
    icon: "🚀",
    colour: "from-violet-500 to-fuchsia-500",
    tags: ["Laravel", "Multi-tenant SaaS"],
    current: true,
    description:
      "Working on enterprise SaaS applications using Laravel, implementing multi-tenant architecture, developing REST APIs, integrating third-party services, and improving application security and performance.",
  },
  {
    date: "Jul 2023 — Feb 2025",
    title: "Junior Web Developer",
    company: "Matainja Technology",
    icon: "🛠️",
    colour: "from-sky-500 to-cyan-500",
    tags: ["Laravel", "PostgreSQL", "REST APIs"],
    description:
      "Developed and maintained web applications, designed RESTful APIs, managed PostgreSQL databases, fixed bugs, implemented new features, and collaborated with senior developers on client projects.",
  },
  {
    date: "Apr 2023 — Jun 2023",
    title: "Software Engineer",
    company: "Indian Cyber Security Solutions",
    icon: "🔐",
    colour: "from-emerald-500 to-teal-500",
    tags: ["HTML", "CSS", "JavaScript"],
    description:
      "Built responsive web pages, enhanced user interfaces, maintained existing websites, and gained practical experience in frontend development and secure coding practices.",
  },
  {
    date: "2019 — 2023",
    title: "Bachelor of Science in Computer Science",
    company: "Maulana Abul Kalam Azad University of Technology",
    icon: "🎓",
    colour: "from-rose-500 to-pink-500",
    tags: ["CGPA 9.03 / 10"],
  
  },
  {
    date: "2017 — 2019",
    title: "Higher Secondary (Class XII)",
    company: "Higher Secondary School",
    icon: "📘",
    colour: "from-indigo-500 to-blue-500",
    tags: ["Science Stream"],
   
  },
  {
    date: "2016",
    title: "Secondary (Class X)",
    company: "Secondary School",
    icon: "📚",
    colour: "from-green-500 to-lime-500",
    tags: ["General Education"],
   
  },
];

const certifications = [
  {
    icon: "🐍",
    name: "Python Problem Solving",
    issuer: "HackerRank",
    level: "Intermediate",
    date: "2022",
  },
  {
    icon: "💬",
    name: "Softskill Certification",
    issuer: "Professional Development",
    level: "Intermediate",
    date: "2023",
  },
];

function JourneyCard({ item, index }) {
  const ref = useScrollAnimation("fade-in-up", index * 110);

  return (
    <article
      ref={ref}
      className="timeline-card relative ml-10 rounded-xl border border-slate-200 bg-white/85 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 dark:border-slate-800 dark:bg-slate-900/85"
    >
      {/* Timeline Icon */}
      <div
        className={`absolute -left-[3.25rem] top-5 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${item.colour} text-lg shadow-lg shadow-violet-500/20 timeline-bob`}
        aria-hidden="true"
      >
        {item.icon}
      </div>

      {/* Date & Current Badge */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
          {item.date}
        </p>

        {item.current && (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            Current
          </span>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
        {item.title}
      </h3>

      {/* Company */}
      <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
        {item.company}
      </p>

      {/* Description */}
      {item.description && (
        <div className="mt-5 rounded-lg border-l-4 border-violet-500 bg-slate-50 p-4 dark:border-violet-400 dark:bg-slate-800/60">
          <p className="text-xs leading-7 text-slate-600 dark:text-slate-300">
            {item.description}
          </p>
        </div>
      )}

      {/* Skills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-violet-100 hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-violet-900/40 dark:hover:text-violet-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

function CertificationCard({ certification, index }) {
  const ref = useScrollAnimation("fade-in-left", index * 120);
  return (
    <article
      ref={ref}
      className="rounded-xl border border-slate-200 bg-white/85 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-500/10 dark:border-slate-800 dark:bg-slate-900/85"
    >
      <span className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-2xl dark:bg-violet-950">
        {certification.icon}
      </span>
      <h3 className="font-bold leading-snug text-slate-900 dark:text-white">
        {certification.name}
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {certification.issuer}
      </p>
      <div className="mt-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-violet-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-violet-700 dark:bg-violet-950 dark:text-violet-200">
          {certification.level}
        </span>
        <span className="text-xs font-medium text-slate-400">
          {certification.date}
        </span>
      </div>
    </article>
  );
}

export default function Education() {
  const headingRef = useScrollAnimation("fade-in-up");
  return (
    <section id="journey" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div ref={headingRef} className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-violet-600 dark:text-violet-300">
            Career path
          </p>
          <h2 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white md:text-5xl">
            My journey,
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-600 dark:text-slate-400">
            A growing tree of experiences — each branch has made the next one
            possible.
          </p>
        </div>
        <div className="grid items-start gap-10 lg:grid-cols-4">
          <aside className="order-2 lg:order-1 lg:sticky lg:top-24">
            <h3 className="mb-5 text-lg font-black text-slate-900 dark:text-white">
              Certifications
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {certifications.map((certification, index) => (
                <CertificationCard
                  key={certification.name}
                  certification={certification}
                  index={index}
                />
              ))}
            </div>
          </aside>
          <div className="journey-tree relative order-1 space-y-5 lg:order-2 lg:col-span-3">
            {journey.map((item, index) => (
              <JourneyCard
                key={`${item.company}-${item.date}`}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
