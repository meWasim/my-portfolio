import { useState, useRef, useEffect } from 'react'

export default function HeroSection() {
  const [profileImage, setProfileImage] = useState(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    // Animate left content on mount
    if (leftRef.current) {
      leftRef.current.classList.add('fade-in-left');
    }
    // Animate right image with slight delay
    if (rightRef.current) {
      setTimeout(() => {
        rightRef.current.classList.add('fade-in-right');
      }, 200);
    }
  }, [])

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setProfileImage(event.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <section id="home" className="pt-20 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-200px)]">
          {/* Left Side - Content */}
          <div ref={leftRef} className="fade-in-left space-y-6">
            {/* Name */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent mb-2">
                Wasim Ansari
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-600"></div>
            </div>

            {/* Designation */}
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
                Software Engineer
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 mt-1">
                Full Stack Developer | Laravel & React Specialist
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                Passionate about building scalable, user-focused applications. Specialized in multi-tenant SaaS architecture with 2+ years of experience in Laravel backend development and modern frontend technologies.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                Currently working at SentientGeeks, where I design and develop robust systems that empower teams and deliver exceptional user experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4 pt-6">
              <a
                href="#projects"
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border-2 border-blue-500 dark:border-blue-400 text-blue-500 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-gray-900 transition-colors"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-4">
              <a
                href="https://github.com/meWasim"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="mailto:alfwasim@gmail.com"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/alfwasim"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.047-8.837 0-9.766h3.554v1.381c.43-.666 1.199-1.616 2.922-1.616 2.135 0 3.751 1.393 3.751 4.385v5.616zM5.337 6.556a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.782 13.896H3.555V8.686h3.564v11.766zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Side - Image */}
          <div ref={rightRef} className="fade-in-right flex justify-center md:justify-end">
            <div className="relative">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl blur-3xl opacity-20"></div>
              
              {/* Image Container - No Border, Larger */}
              <div className="relative">
                <div className="w-96 h-[480px] bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 rounded-3xl overflow-hidden flex items-center justify-center group cursor-pointer relative shadow-2xl">
                  {profileImage ? (
                    <div className="image-animate w-full h-full overflow-hidden">
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="text-center hover:opacity-80 transition-opacity">
                      <svg
                        className="w-24 h-24 mx-auto text-gray-400 dark:text-gray-500 mb-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                      <p className="text-gray-500 dark:text-gray-400 font-semibold">
                        AI Generated Image
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                        Click to upload PNG/JPG
                      </p>
                    </div>
                  )}
                  
                  {/* Hidden Input */}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
