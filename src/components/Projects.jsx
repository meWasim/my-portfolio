export default function Projects() {
  const projects = [
    {
      title: 'ProQuantic Pulse',
      description: 'Multi-tenant SaaS hospital management system with role-based access control, appointment scheduling, and advanced reporting.',
      tech: ['Laravel', 'PostgreSQL', 'React', 'Spatie Permissions'],
      features: ['Tenant Isolation', 'RBAC', 'RESTful API', 'Real-time Dashboard'],
      link: '#',
    },
    {
      title: 'Linkhive',
      description: 'Personalized online hub for accessing profiles, portfolios, and projects. Built with modern frontend technologies and robust backend.',
      tech: ['Laravel', 'PHP', 'React', 'MySQL'],
      features: ['Profile Management', 'Project Showcase', 'Responsive Design', 'Dynamic Content'],
      link: '#',
    },
    {
      title: 'Healthcare Backend API',
      description: 'Secure RESTful API for seamless integration with third-party services. Handles patient records, appointments, and medical workflows.',
      tech: ['Laravel', 'PostgreSQL', 'REST API', 'Docker'],
      features: ['Secure Auth', 'HIPAA Compliance', 'High Performance', 'Scalable'],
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
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              {/* Project Header */}
              <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-600 p-6 flex items-end">
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-400">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-xs font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-400">Key Features:</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* View Project Link */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 text-blue-500 hover:text-purple-600 font-semibold transition-colors group/link"
                  >
                    View Project
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* All Projects Link */}
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
