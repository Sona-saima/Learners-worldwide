import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Card } from 'react-bootstrap'

const About = () => {
  const { isDarkMode } = useTheme()

  const features = [
    {
      icon: 'mortarboard-fill',
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with years of real-world experience in their respective fields.',
      color: '#6366f1'
    },
    {
      icon: 'lightning-charge-fill',
      title: 'AI-Powered Learning',
      description: 'Test your knowledge with AI-generated quizzes and get instant help from our intelligent chatbot.',
      color: '#8b5cf6'
    },
    {
      icon: 'journal-text',
      title: 'Smart Note-Taking',
      description: 'Organize your study materials with our integrated note-taking system that saves everything locally.',
      color: '#06b6d4'
    },
    {
      icon: 'graph-up-arrow',
      title: 'Track Your Progress',
      description: 'Monitor your learning journey with detailed analytics and personalized course recommendations.',
      color: '#10b981'
    },
    {
      icon: 'people-fill',
      title: 'Community Support',
      description: 'Join thousands of learners worldwide and collaborate through our interactive learning community.',
      color: '#f59e0b'
    },
    {
      icon: 'award-fill',
      title: 'Certificates',
      description: 'Earn recognized certificates upon course completion to showcase your newly acquired skills.',
      color: '#ef4444'
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Active Students', icon: 'people' },
    { number: '1,000+', label: 'Quality Courses', icon: 'collection-play' },
    { number: '100+', label: 'Expert Instructors', icon: 'mortarboard' },
    { number: '95%', label: 'Success Rate', icon: 'graph-up' }
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://i.pravatar.cc/150?img=1',
      bio: 'Passionate about making quality education accessible to everyone.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Technology',
      image: 'https://i.pravatar.cc/150?img=13',
      bio: 'Building innovative learning solutions with cutting-edge technology.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Lead Instructor',
      image: 'https://i.pravatar.cc/150?img=5',
      bio: 'Dedicated to creating engaging and effective learning experiences.'
    },
    {
      name: 'David Kim',
      role: 'Content Director',
      image: 'https://i.pravatar.cc/150?img=14',
      bio: 'Curating world-class educational content for diverse learners.'
    }
  ]

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section 
        className="position-relative overflow-hidden"
        style={{
          minHeight: '60vh',
          background: isDarkMode 
            ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #2a2a2a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #e2e8f0 100%)',
          paddingTop: '120px',
          paddingBottom: '80px'
        }}
      >
        {/* Background Pattern */}
        <div 
          className="position-absolute w-100 h-100"
          style={{
            background: isDarkMode 
              ? `radial-gradient(circle at 30% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
                 radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)`
              : `radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)`,
            zIndex: 0
          }}
        />

        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row align-items-center">
            <div className="col-lg-8 mx-auto text-center">
              <div className="mb-4">
                <span 
                  className="badge rounded-pill px-4 py-2"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(99, 102, 241, 0.1)' 
                      : 'rgba(59, 130, 246, 0.1)',
                    color: isDarkMode ? '#6366f1' : '#3b82f6',
                    border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  <i className="bi bi-info-circle me-2"></i>
                  About Us
                </span>
              </div>

              <h1 
                className="display-3 fw-bold mb-4"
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
                Empowering Learners
                <br />
                Around the World
              </h1>

              <p 
                className="lead mb-5"
                style={{ 
                  color: isDarkMode ? '#a0a0a0' : '#4b5563',
                  fontSize: '1.25rem',
                  lineHeight: '1.8',
                  maxWidth: '700px',
                  margin: '0 auto'
                }}
              >
                Welcome to <strong style={{ color: isDarkMode ? '#6366f1' : '#3b82f6' }}>Smart Learning</strong>, your premier destination for online education and skill development. 
                We're dedicated to making quality education accessible to everyone, everywhere. Our platform combines cutting-edge technology with expert instruction 
                to deliver an unparalleled learning experience. Whether you're looking to advance your career, explore new interests, or master in-demand skills, 
                we provide the tools, resources, and support you need to succeed. Join our global community of learners and unlock your full potential today.
              </p>

              {/* CTA Buttons */}
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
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
                  Join Free Today
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        className="py-5"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)'
        }}
      >
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div 
                  className="text-center glass-effect p-4 rounded-4 h-100"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(30, 30, 30, 0.7)' 
                      : 'rgba(255, 255, 255, 0.7)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i 
                    className={`bi bi-${stat.icon} d-block mb-3`}
                    style={{ 
                      fontSize: '2.5rem',
                      color: isDarkMode ? '#6366f1' : '#3b82f6'
                    }}
                  ></i>
                  <h2 
                    className="fw-bold mb-2"
                    style={{
                      background: isDarkMode 
                        ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                        : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                  >
                    {stat.number}
                  </h2>
                  <p 
                    className="mb-0"
                    style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                  >
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        className="py-5"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
        }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2 
              className="display-5 fw-bold mb-3"
              style={{
                background: isDarkMode 
                  ? 'linear-gradient(135deg, #e0e0e0 0%, #6366f1 100%)'
                  : 'linear-gradient(135deg, #1f2937 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Why Choose Smart Learning?
            </h2>
            <p 
              className="lead"
              style={{ 
                color: isDarkMode ? '#a0a0a0' : '#4b5563',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              Discover the features that make our platform the best choice for your learning journey
            </p>
          </div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <Card 
                  className="h-100 glass-effect feature-card"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(30, 30, 30, 0.7)' 
                      : 'rgba(255, 255, 255, 0.7)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Card.Body className="p-4">
                    <div 
                      className="mb-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: `${feature.color}20`,
                        border: `2px solid ${feature.color}30`
                      }}
                    >
                      <i 
                        className={`bi bi-${feature.icon}`}
                        style={{ 
                          fontSize: '1.8rem',
                          color: feature.color
                        }}
                      ></i>
                    </div>
                    <h4 
                      className="fw-bold mb-3"
                      style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                    >
                      {feature.title}
                    </h4>
                    <p 
                      className="mb-0"
                      style={{ 
                        color: isDarkMode ? '#a0a0a0' : '#6b7280',
                        lineHeight: '1.6'
                      }}
                    >
                      {feature.description}
                    </p>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section 
        className="py-5"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)'
        }}
      >
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div 
                className="glass-effect p-5 rounded-4"
                style={{
                  background: isDarkMode 
                    ? 'rgba(30, 30, 30, 0.7)' 
                    : 'rgba(255, 255, 255, 0.7)',
                  border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div className="mb-4">
                  <i 
                    className="bi bi-bullseye display-4"
                    style={{ color: isDarkMode ? '#6366f1' : '#3b82f6' }}
                  ></i>
                </div>
                <h3 
                  className="fw-bold mb-3"
                  style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                >
                  Our Mission
                </h3>
                <p 
                  style={{ 
                    color: isDarkMode ? '#a0a0a0' : '#6b7280',
                    lineHeight: '1.8',
                    fontSize: '1.1rem'
                  }}
                >
                  To democratize education by providing accessible, high-quality learning experiences that empower individuals 
                  to achieve their personal and professional goals. We believe that everyone deserves the opportunity to learn, 
                  grow, and succeed, regardless of their background or circumstances.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div 
                className="glass-effect p-5 rounded-4"
                style={{
                  background: isDarkMode 
                    ? 'rgba(30, 30, 30, 0.7)' 
                    : 'rgba(255, 255, 255, 0.7)',
                  border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div className="mb-4">
                  <i 
                    className="bi bi-eye display-4"
                    style={{ color: isDarkMode ? '#8b5cf6' : '#8b5cf6' }}
                  ></i>
                </div>
                <h3 
                  className="fw-bold mb-3"
                  style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                >
                  Our Vision
                </h3>
                <p 
                  style={{ 
                    color: isDarkMode ? '#a0a0a0' : '#6b7280',
                    lineHeight: '1.8',
                    fontSize: '1.1rem'
                  }}
                >
                  To become the world's leading online learning platform, recognized for innovation, quality, and impact. 
                  We envision a future where learning is personalized, engaging, and accessible to everyone, creating a 
                  global community of lifelong learners who drive positive change in their communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section 
        className="py-5"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
        }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2 
              className="display-5 fw-bold mb-3"
              style={{
                background: isDarkMode 
                  ? 'linear-gradient(135deg, #e0e0e0 0%, #8b5cf6 100%)'
                  : 'linear-gradient(135deg, #1f2937 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Meet Our Team
            </h2>
            <p 
              className="lead"
              style={{ 
                color: isDarkMode ? '#a0a0a0' : '#4b5563',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              Passionate professionals dedicated to transforming education
            </p>
          </div>

          <div className="row g-4">
            {team.map((member, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <Card 
                  className="h-100 glass-effect team-card text-center"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(30, 30, 30, 0.7)' 
                      : 'rgba(255, 255, 255, 0.7)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Card.Body className="p-4">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="rounded-circle mb-3"
                      style={{
                        width: '100px',
                        height: '100px',
                        objectFit: 'cover',
                        border: `3px solid ${isDarkMode ? '#6366f1' : '#3b82f6'}`
                      }}
                    />
                    <h5 
                      className="fw-bold mb-1"
                      style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                    >
                      {member.name}
                    </h5>
                    <p 
                      className="mb-3"
                      style={{ 
                        color: isDarkMode ? '#6366f1' : '#3b82f6',
                        fontSize: '0.9rem',
                        fontWeight: '500'
                      }}
                    >
                      {member.role}
                    </p>
                    <p 
                      className="small mb-0"
                      style={{ 
                        color: isDarkMode ? '#a0a0a0' : '#6b7280',
                        lineHeight: '1.5'
                      }}
                    >
                      {member.bio}
                    </p>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-5"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)'
            : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)'
        }}
      >
        <div className="container">
          <div 
            className="glass-effect rounded-4 p-5 text-center"
            style={{
              background: isDarkMode 
                ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
              border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
              backdropFilter: 'blur(10px)'
            }}
          >
            <h2 
              className="display-5 fw-bold mb-4"
              style={{
                background: isDarkMode 
                  ? 'linear-gradient(135deg, #e0e0e0 0%, #6366f1 100%)'
                  : 'linear-gradient(135deg, #1f2937 0%, #3b82f6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Ready to Start Learning?
            </h2>
            <p 
              className="lead mb-4"
              style={{ 
                color: isDarkMode ? '#a0a0a0' : '#4b5563',
                maxWidth: '600px',
                margin: '0 auto'
              }}
            >
              Join thousands of students already learning on Smart Learning. Start your journey today!
            </p>
            <a 
              href="/register" 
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
              <i className="bi bi-rocket-takeoff me-2"></i>
              Get Started Now
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        .feature-card:hover,
        .team-card:hover {
          transform: translateY(-5px);
          box-shadow: ${isDarkMode 
            ? '0 20px 40px rgba(0, 0, 0, 0.4)' 
            : '0 20px 40px rgba(0, 0, 0, 0.15)'};
        }
        
        .btn:hover {
          transform: translateY(-2px);
        }
        
        .btn-outline-primary:hover {
          background: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
          color: white !important;
          box-shadow: ${isDarkMode 
            ? '0 0 30px rgba(99, 102, 241, 0.4)' 
            : '0 0 30px rgba(59, 130, 246, 0.3)'} !important;
        }
      `}</style>
    </>
  )
}

export default About