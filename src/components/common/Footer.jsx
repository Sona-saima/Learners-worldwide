import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'

const Footer = () => {
    const { isDarkMode } = useTheme()
    
    return (
    <footer 
      className="mt-5"
      style={{
        background: isDarkMode 
          ? 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        borderTop: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Pattern */}
      <div 
        className="position-absolute w-100 h-100"
        style={{
          background: isDarkMode 
            ? `radial-gradient(circle at 20% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
               radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)`
            : `radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
               radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)`,
          zIndex: 0
        }}
      />
      
      <div className='pt-5 container position-relative' style={{ zIndex: 1 }}>
        <div className='row pb-3 gy-4 justify-content-center'>
          
          <div className='col-lg-4 col-12'>
            <div className='pe-lg-5'>
              <h2 
                className="text-gradient fw-bold mb-3"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                    : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                <i className="bi bi-mortarboard-fill me-2"></i>
                Smart Learning
              </h2>
              <p 
                className="mb-4"
                style={{ 
                  color: isDarkMode ? '#a0a0a0' : '#4b5563',
                  lineHeight: '1.6'
                }}
              >
                Join our Learning Management System and explore a wide range of courses to enhance your skills and achieve your goals. Learn from industry experts and advance your career.
              </p>
              
             
              <div className="d-flex gap-3">
                {['facebook', 'twitter', 'linkedin', 'instagram', 'youtube'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="social-link"
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: isDarkMode 
                        ? 'rgba(99, 102, 241, 0.1)' 
                        : 'rgba(59, 130, 246, 0.1)',
                      border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isDarkMode ? '#6366f1' : '#3b82f6',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className={`bi bi-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className='col-lg-3 col-md-6 col-12'>
            <h4 
              className="fw-bold mb-4"
              style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
            >
              <i className="bi bi-grid-3x3-gap-fill me-2 text-primary"></i>
              Popular Categories
            </h4>
            <ul className="list-unstyled">
              {[
                { name: 'Digital Marketing', icon: 'megaphone' },
                { name: 'Web Development', icon: 'code-slash' },
                { name: 'Machine Learning', icon: 'cpu' },
                { name: 'Web Design', icon: 'palette' },
                { name: 'Logo Design', icon: 'brush' },
                { name: 'Graphic Design', icon: 'image' }
              ].map((category, index) => (
                <li key={index} className="mb-2">
                  <a 
                    href="#" 
                    className="footer-link d-flex align-items-center"
                    style={{
                      color: isDarkMode ? '#a0a0a0' : '#6b7280',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      padding: '4px 0'
                    }}
                  >
                    <i className={`bi bi-${category.icon} me-2`}></i>
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className='col-lg-3 col-md-6 col-12'>
            <h4 
              className="fw-bold mb-4"
              style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
            >
              <i className="bi bi-link-45deg me-2 text-primary"></i>
              Quick Links
            </h4>
            <ul className="list-unstyled">
              {[
                { name: 'Login', icon: 'box-arrow-in-right', href: '/login' },
                { name: 'Register', icon: 'person-plus', href: '/register' },
                { name: 'My Account', icon: 'person-circle', href: '/account/my-learning' },
                { name: 'All Courses', icon: 'collection-play', href: '/courses' },
                { name: 'Support', icon: 'headset', href: '#' },
                { name: 'Privacy Policy', icon: 'shield-check', href: '#' }
              ].map((link, index) => (
                <li key={index} className="mb-2">
                  <a 
                    href={link.href} 
                    className="footer-link d-flex align-items-center"
                    style={{
                      color: isDarkMode ? '#a0a0a0' : '#6b7280',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      padding: '4px 0'
                    }}
                  >
                    <i className={`bi bi-${link.icon} me-2`}></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className='col-lg-2 col-md-6 col-12'>
            <h4 
              className="fw-bold mb-4"
              style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
            >
              <i className="bi bi-envelope me-2 text-primary"></i>
              Newsletter
            </h4>
            <p 
              className="mb-3"
              style={{ 
                color: isDarkMode ? '#a0a0a0' : '#6b7280',
                fontSize: '14px'
              }}
            >
              Subscribe to get updates on new courses and offers.
            </p>
            <div className="d-flex flex-column gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="form-control form-control-sm"
                style={{
                  backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(255, 255, 255, 0.8)',
                  border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                  color: isDarkMode ? '#e0e0e0' : '#1f2937',
                  borderRadius: '8px'
                }}
              />
              <button
                className="btn btn-primary btn-sm"
                style={{
                  background: isDarkMode 
                    ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                    : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                  border: 'none',
                  borderRadius: '8px'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
          
        </div>
        
        <div 
          className='row copyright border-top pt-4'
          style={{ borderColor: `${isDarkMode ? '#374151' : '#e5e7eb'} !important` }}
        >
          <div className='col-md-6 text-center text-md-start'>
            <p 
              className="mb-0"
              style={{ 
                color: isDarkMode ? '#6b7280' : '#9ca3af',
                fontSize: '14px'
              }}
            >
              &copy; 2025 Smart Learning. All Rights Reserved.
            </p>
          </div>
          <div className='col-md-6 text-center text-md-end'>
            <p 
              className="mb-0"
              style={{ 
                color: isDarkMode ? '#6b7280' : '#9ca3af',
                fontSize: '14px'
              }}
            >
              Created by Saima<i className="bi bi-heart-fill text-danger"></i> for learners worldwide
            </p>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .footer-link:hover {
          color: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
          transform: translateX(5px);
        }
        
        .social-link:hover {
          background: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
          color: white !important;
          transform: translateY(-2px);
          box-shadow: ${isDarkMode 
            ? '0 8px 25px rgba(99, 102, 241, 0.3)' 
            : '0 8px 25px rgba(59, 130, 246, 0.2)'};
        }
      `}</style>
    </footer>
  )
}

export default Footer