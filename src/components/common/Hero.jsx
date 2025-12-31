import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import HeroImg from  '../../assets/images/hero-4.png'

const Hero = () => {
  const { isDarkMode } = useTheme()
  
  return (
    <section 
      className='section-1 position-relative overflow-hidden'
      style={{
        minHeight: '100vh',
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #2a2a2a 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%)',
        paddingTop: '120px',
        paddingBottom: '80px'
      }}
    >
      {/* Animated Background Elements */}
      <div 
        className="position-absolute animate-float"
        style={{
          top: '10%',
          left: '10%',
          width: '100px',
          height: '100px',
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0,
          animationDelay: '0s'
        }}
      />
      <div 
        className="position-absolute animate-float"
        style={{
          top: '60%',
          right: '15%',
          width: '150px',
          height: '150px',
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0,
          animationDelay: '2s'
        }}
      />
      <div 
        className="position-absolute animate-float"
        style={{
          bottom: '20%',
          left: '20%',
          width: '80px',
          height: '80px',
          background: isDarkMode 
            ? 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          zIndex: 0,
          animationDelay: '4s'
        }}
      />

      <div className='container position-relative' style={{ zIndex: 1 }}>
        <div className="row align-items-center min-vh-75">
          <div className="col-lg-6 col-md-6 mb-5 mb-md-0">
            <div className="hero-content">
              {/* Badge */}
              <div className="mb-4">
                <span 
                  className="badge rounded-pill px-4 py-2 glass-effect"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(99, 102, 241, 0.1)' 
                      : 'rgba(59, 130, 246, 0.1)',
                    color: isDarkMode ? '#6366f1' : '#3b82f6',
                    border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
                    backdropFilter: 'blur(10px)',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  <i className="bi bi-star-fill me-2"></i>
                  #1 Learning Platform
                </span>
              </div>

              {/* Main Heading */}
              <h1 
                className="display-3 fw-bold mb-4 animate-glow"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #e0e0e0 0%, #6366f1 50%, #8b5cf6 100%)'
                    : 'linear-gradient(135deg, #1f2937 0%, #3b82f6 50%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: '1.2'
                }}
              >
                Learn Anytime,
                <br />
                <span className="text-gradient">Anywhere</span>
              </h1>

              {/* Description */}
              <p 
                className="lead mb-5"
                style={{ 
                  color: isDarkMode ? '#a0a0a0' : '#4b5563',
                  fontSize: '1.25rem',
                  lineHeight: '1.6',
                  maxWidth: '500px'
                }}
              >
                Join our Learning Management System and explore a wide range of courses to enhance your skills and achieve your goals. Learn from industry experts and advance your career.
              </p>

              {/* CTA Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
                <a 
                  href="/courses" 
                  className="btn btn-lg rounded-pill px-5 py-3 fw-medium shadow-glow-hover"
                  style={{
                    background: isDarkMode 
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    border: 'none',
                    color: 'white',
                    boxShadow: isDarkMode 
                      ? '0 0 30px rgba(99, 102, 241, 0.3)'
                      : '0 0 30px rgba(59, 130, 246, 0.2)',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                >
                  <i className="bi bi-play-circle-fill me-2"></i>
                  Explore Courses
                </a>
                
                <a 
                  href="/register" 
                  className="btn btn-outline-primary btn-lg rounded-pill px-5 py-3 fw-medium"
                  style={{
                    borderColor: isDarkMode ? '#6366f1' : '#3b82f6',
                    color: isDarkMode ? '#6366f1' : '#3b82f6',
                    borderWidth: '2px',
                    background: 'transparent',
                    transition: 'all 0.3s ease',
                    textDecoration: 'none'
                  }}
                >
                  <i className="bi bi-person-plus me-2"></i>
                  Get Started Free
                </a>
              </div>

              {/* Stats */}
              <div className="row g-4">
                {[
                  { number: '50K+', label: 'Students', icon: 'people' },
                  { number: '1000+', label: 'Courses', icon: 'collection-play' },
                  { number: '100+', label: 'Instructors', icon: 'mortarboard' }
                ].map((stat, index) => (
                  <div key={index} className="col-4">
                    <div 
                      className="text-center glass-effect p-3 rounded-3"
                      style={{
                        background: isDarkMode 
                          ? 'rgba(30, 30, 30, 0.5)' 
                          : 'rgba(255, 255, 255, 0.5)',
                        border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'}`,
                        backdropFilter: 'blur(10px)'
                      }}
                    >
                      <i 
                        className={`bi bi-${stat.icon} d-block mb-2`}
                        style={{ 
                          fontSize: '1.5rem',
                          color: isDarkMode ? '#6366f1' : '#3b82f6'
                        }}
                      ></i>
                      <div 
                        className="fw-bold"
                        style={{ 
                          color: isDarkMode ? '#e0e0e0' : '#1f2937',
                          fontSize: '1.25rem'
                        }}
                      >
                        {stat.number}
                      </div>
                      <small 
                        style={{ 
                          color: isDarkMode ? '#a0a0a0' : '#6b7280'
                        }}
                      >
                        {stat.label}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="col-lg-6 col-md-6 text-center">
            <div 
              className="hero-image-container position-relative"
              style={{
                filter: isDarkMode ? 'brightness(0.9) contrast(1.1)' : 'none'
              }}
            >
              {/* Glow Effect Behind Image */}
              <div 
                className="position-absolute top-50 start-50 translate-middle animate-glow"
                style={{
                  width: '400px',
                  height: '400px',
                  background: isDarkMode 
                    ? 'radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
                  borderRadius: '50%',
                  zIndex: -1
                }}
              />
              
              <img 
                src={HeroImg} 
                alt="Student Learning" 
                className="img-fluid animate-float"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  filter: isDarkMode 
                    ? 'drop-shadow(0 20px 40px rgba(99, 102, 241, 0.2))'
                    : 'drop-shadow(0 20px 40px rgba(59, 130, 246, 0.1))',
                  animationDelay: '1s'
                }}
              />
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .btn:hover {
          transform: translateY(-3px);
        }
        
        .btn-outline-primary:hover {
          background: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
          color: white !important;
          box-shadow: ${isDarkMode 
            ? '0 0 30px rgba(99, 102, 241, 0.4)' 
            : '0 0 30px rgba(59, 130, 246, 0.3)'} !important;
        }
        
        .glass-effect:hover {
          transform: translateY(-2px);
          background: ${isDarkMode 
            ? 'rgba(99, 102, 241, 0.15)' 
            : 'rgba(59, 130, 246, 0.15)'} !important;
        }
      `}</style>
    </section>
  )
}

export default Hero