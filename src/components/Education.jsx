import useScrollAnimation from '../hooks/useScrollAnimation';

export default function Education() {
  const journey = [
    {
      type: 'education',
      title: 'Matriculation',
      institution: 'Secondary Education',
      date: '2015',
      description: 'Completed 10th grade with excellent academic performance',
      icon: '📚',
    },
    {
      type: 'education',
      title: 'Higher Secondary',
      institution: 'Senior Secondary Education',
      date: '2017',
      description: 'Completed 12th grade, focused on science and mathematics',
      icon: '🎓',
    },
    {
      type: 'education',
      title: 'Bachelor of Science',
      institution: 'Malana Abul Kalam Azad University of Technology',
      date: '2019 - 2023',
      description: 'Computer Science degree with CGPA 9.03/10.00',
      gpa: '9.03 / 10.00',
      location: 'Kolkata, West Bengal',
      icon: '🏆',
    },
    {
      type: 'work',
      title: 'Junior Web Developer',
      institution: 'Matainja Technology',
      date: 'Jul 2023 - Feb 2025',
      description: 'Developed backend systems using Laravel and optimized PostgreSQL queries',
      icon: '💼',
      highlight: 'Laravel, PostgreSQL, REST APIs'
    },
    {
      type: 'work',
      title: 'Software Engineer',
      institution: 'Indian Cyber Security Solutions',
      date: 'Apr 2023 - Jun 2023',
      description: 'Implemented responsive front-end features using HTML, CSS, and JavaScript',
      icon: '🔒',
      highlight: 'HTML, CSS, JavaScript'
    },
    {
      type: 'work',
      title: 'Software Engineer',
      institution: 'SentientGeeks',
      date: 'Mar 2025 - Present',
      description: 'Designing and developing multi-tenant SaaS applications with advanced architecture',
      icon: '🚀',
      highlight: 'Laravel, PostgreSQL, Multi-tenant SaaS',
      current: true
    },
    {
      type: 'work',
      title: 'Software Engineer',
      institution: 'INNORaft',
      date: 'Jun 2025 - Present',
      description: 'Building innovative solutions and contributing to product development',
      icon: '⚡',
      highlight: 'Full Stack Development',
      current: true
    },
  ]

  const certifications = [
    {
      name: 'Python Problem Solving',
      issuer: 'HackerRank',
      level: 'Intermediate',
      date: '2022',
      icon: '🐍',
    },
    {
      name: 'Softskill Certification',
      issuer: 'Professional Development',
      level: 'Intermediate',
      date: '2023',
      icon: '💬',
    },
  ]

  return (
    <section id="education" className="py-20 px-6 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              My Journey
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {/* 25% - Certifications (Left) */}
          <div className="md:col-span-1 order-2 md:order-1">
            <div className="sticky top-24">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Certifications
              </h3>

              <div className="space-y-4">
                {certifications.map((cert, index) => {
                  const certRef = useScrollAnimation('fade-in-left', index * 100);
                  return (
                    <div
                      key={index}
                      ref={certRef}
                      className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="text-3xl mb-3">{cert.icon}</div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                        {cert.issuer}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
                          {cert.level}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 75% - Journey Timeline (Right) */}
          <div className="md:col-span-3 order-1 md:order-2">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Education & Experience
            </h3>
            
            {/* Timeline */}
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-purple-600"></div>

              {/* Timeline items */}
              <div className="space-y-8">
                {journey.map((item, index) => {
                  const itemRef = useScrollAnimation('fade-in-right', index * 100);
                  return (
                    <div key={index} ref={itemRef} className="relative pl-24">
                      {/* Timeline dot */}
                      <div className={`absolute left-0 top-2 w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                        item.current 
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50' 
                          : 'bg-gray-200 dark:bg-gray-700'
                      }`}>
                        {item.icon}
                      </div>

                      {/* Content Card */}
                      <div className={`p-6 rounded-xl transition-all duration-300 ${
                        item.current
                          ? 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 border-2 border-blue-500 dark:border-blue-400'
                          : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg'
                      }`}>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                              {item.title}
                            </h4>
                            <p className="text-blue-600 dark:text-blue-400 font-semibold">
                              {item.institution}
                            </p>
                          </div>
                          {item.current && (
                            <span className="inline-block px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full animate-pulse">
                              Current
                            </span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                          {item.date}
                        </p>
                        
                        <p className="text-gray-700 dark:text-gray-300 mb-2">
                          {item.description}
                        </p>

                        {item.gpa && (
                          <p className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">
                            GPA: {item.gpa}
                          </p>
                        )}

                        {item.highlight && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.highlight.split(', ').map((tech, i) => (
                              <span key={i} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )}
