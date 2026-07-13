import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import useScrollAnimation from '../hooks/useScrollAnimation'

const SkillsCanvas = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setClearColor(0x000000, 0)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Create rotating objects
    const geometries = [
      new THREE.IcosahedronGeometry(1, 4),
      new THREE.TorusGeometry(1, 0.4, 8, 100),
      new THREE.OctahedronGeometry(1),
    ]

    const materials = [
      new THREE.MeshPhongMaterial({ color: 0x3b82f6, emissive: 0x1e40af }),
      new THREE.MeshPhongMaterial({ color: 0xa855f7, emissive: 0x6b21a8 }),
      new THREE.MeshPhongMaterial({ color: 0x06b6d4, emissive: 0x0e7490 }),
    ]

    const meshes = []
    geometries.forEach((geometry, i) => {
      const mesh = new THREE.Mesh(geometry, materials[i])
      mesh.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
      )
      mesh.rotation.set(Math.random(), Math.random(), Math.random())
      scene.add(mesh)
      meshes.push(mesh)
    })

    // Lights
    const light1 = new THREE.PointLight(0x3b82f6, 1)
    light1.position.set(5, 5, 5)
    scene.add(light1)

    const light2 = new THREE.PointLight(0xa855f7, 1)
    light2.position.set(-5, -5, 5)
    scene.add(light2)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      meshes.forEach((mesh, i) => {
        mesh.rotation.x += 0.001 * (i + 1)
        mesh.rotation.y += 0.002 * (i + 1)
        mesh.position.y += Math.sin(Date.now() * 0.0005 + i) * 0.01
      })

      renderer.render(scene, camera)
    }

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className="w-full h-full absolute inset-0" />
}

const skills = [
  {
    category: 'Backend',
    items: [
      { name: 'Laravel', icon: 'https://cdn.worldvectorlogo.com/logos/laravel-2.svg' },
      { name: 'PHP', icon: 'https://cdn.worldvectorlogo.com/logos/php-1.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.worldvectorlogo.com/logos/postgresql.svg' },
      { name: 'MySQL', icon: 'https://cdn.worldvectorlogo.com/logos/mysql-6.svg' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: 'https://cdn.worldvectorlogo.com/logos/react-2.svg' },
      { name: 'JavaScript', icon: 'https://cdn.worldvectorlogo.com/logos/javascript-39.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg' },
      { name: 'HTML/CSS', icon: 'https://cdn.worldvectorlogo.com/logos/html-1.svg' },
    ],
  },
  {
    category: 'Tools & DevOps',
    items: [
      { name: 'Docker', icon: 'https://cdn.worldvectorlogo.com/logos/docker-4.svg' },
      { name: 'Git', icon: 'https://cdn.worldvectorlogo.com/logos/git-icon.svg' },
      { name: 'Linux', icon: 'https://cdn.worldvectorlogo.com/logos/linux-tux.svg' },
      { name: 'REST API', icon: 'https://cdn.worldvectorlogo.com/logos/postman.svg' },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 min-h-screen flex items-center relative overflow-hidden">
      {/* Three.js Background */}
      <div className="absolute inset-0 opacity-30">
        <SkillsCanvas />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup, groupIndex) => {
            const groupRef = useScrollAnimation('fade-in-up', groupIndex * 100);
            return (
            <div
              key={groupIndex}
              ref={groupRef}
              className="fade-in-up bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                {skillGroup.category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skillGroup.items.map((skill, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-600 hover:border-blue-500 dark:hover:border-purple-500 transition-colors group cursor-pointer"
                  >
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 text-center">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            );
          })}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-12 bg-gradient-to-r from-blue-500 to-purple-600 p-0.5 rounded-lg">
          <div className="bg-white dark:bg-gray-950 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Key Competencies
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                'Multi-tenant Architecture',
                'Database Optimization',
                'RESTful APIs',
                'Authentication & Security',
                'Agile/Scrum',
                'System Design',
                'Performance Optimization',
                'Code Review & Mentoring',
              ].map((competency, index) => {
                const compRef = useScrollAnimation('fade-in-scale', index * 50);
                return (
                <div
                  key={index}
                  ref={compRef}
                  className="fade-in-scale p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-lg border border-blue-200 dark:border-purple-700 text-center"
                >
                  <p className="font-semibold text-gray-700 dark:text-gray-300">{competency}</p>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
