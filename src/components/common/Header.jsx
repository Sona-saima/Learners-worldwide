import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const Header = () => {
  const { isDarkMode } = useTheme()
  
  return (
        <>
            <Navbar 
              expand="md" 
              className={`glass-effect shadow-glow header py-3 ${isDarkMode ? 'navbar-dark' : 'navbar-light'}`}
              style={{
                background: isDarkMode 
                  ? 'rgba(30, 30, 30, 0.9)' 
                  : 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                borderBottom: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                position: 'sticky',
                top: 0,
                zIndex: 1050
              }}
            >
                <Container>
                    <Navbar.Brand 
                      href="/"
                      className="text-gradient fw-bold"
                      style={{
                        background: isDarkMode 
                          ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                          : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontSize: 'clamp(1.2rem, 4vw, 1.8rem)'
                      }}
                    >
                      <i className="bi bi-mortarboard-fill me-2"></i>
                      <span className="d-none d-sm-inline">Smart Learning</span>
                      <span className="d-inline d-sm-none">Smart</span>
                    </Navbar.Brand>
                    
                    <Navbar.Toggle 
                      aria-controls="navbarScroll"
                      style={{
                        borderColor: isDarkMode ? '#6366f1' : '#3b82f6',
                        filter: isDarkMode ? 'invert(1)' : 'none'
                      }}
                    />
                    
                    <Navbar.Collapse id="navbarScroll">
                      <Nav className="me-auto my-2 my-lg-0" navbarScroll>
                        <Nav.Link 
                          href="/courses" 
                          className="fw-medium px-2 px-md-3 mx-1 rounded-pill nav-link-custom"
                          style={{
                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                            transition: 'all 0.3s ease',
                            fontSize: '0.9rem'
                          }}
                        >
                          <i className="bi bi-collection-play me-1 me-md-2"></i>
                          <span className="d-none d-md-inline">All Courses</span>
                          <span className="d-inline d-md-none">Courses</span>
                        </Nav.Link>
                        
                        <Nav.Link 
                          href="/smart-learning" 
                          className="fw-medium px-2 px-md-3 mx-1 rounded-pill nav-link-custom"
                          style={{
                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                            transition: 'all 0.3s ease',
                            fontSize: '0.9rem'
                          }}
                        >
                          <i className="bi bi-cpu me-1 me-md-2"></i>
                          <span className="d-none d-md-inline">Smart Learning</span>
                          <span className="d-inline d-md-none">Smart</span>
                        </Nav.Link>
                        
                        <Nav.Link 
                          href="/notes" 
                          className="fw-medium px-2 px-md-3 mx-1 rounded-pill nav-link-custom"
                          style={{
                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                            transition: 'all 0.3s ease',
                            fontSize: '0.9rem'
                          }}
                        >
                          <i className="bi bi-journal-text me-1 me-md-2"></i>
                          Notes
                        </Nav.Link>
                        
                        <Nav.Link 
                          href="/about" 
                          className="fw-medium px-2 px-md-3 mx-1 rounded-pill nav-link-custom"
                          style={{
                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                            transition: 'all 0.3s ease',
                            fontSize: '0.9rem'
                          }}
                        >
                          <i className="bi bi-info-circle me-1 me-md-2"></i>
                          About
                        </Nav.Link>
                      </Nav>
                      
                      <div className="d-flex flex-column flex-lg-row gap-2 align-items-stretch align-items-lg-center w-100 w-lg-auto">
                        <Form className="d-flex order-2 order-lg-1 mb-2 mb-lg-0 me-lg-3">
                          <div className="position-relative w-100">
                            <Form.Control
                              type="search"
                              placeholder="Search courses..."
                              className="pe-5 rounded-pill"
                              style={{
                                backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                backdropFilter: 'blur(5px)',
                                minWidth: '200px',
                                width: '100%'
                              }}
                            />
                            <i 
                              className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3"
                              style={{ 
                                color: isDarkMode ? '#9ca3af' : '#6b7280',
                                pointerEvents: 'none'
                              }}
                            ></i>
                          </div>
                        </Form>
                        
                        <div className="d-flex gap-2 order-1 order-lg-2">
                          <Button
                            href='/login' 
                            variant="outline-primary"
                            className="rounded-pill px-3 px-md-4 fw-medium flex-fill flex-lg-grow-0"
                            style={{
                              borderColor: isDarkMode ? '#6366f1' : '#3b82f6',
                              color: isDarkMode ? '#6366f1' : '#3b82f6',
                              backgroundColor: 'transparent',
                              transition: 'all 0.3s ease',
                              fontSize: '0.9rem'
                            }}
                          >
                            <i className="bi bi-box-arrow-in-right me-1 me-md-2"></i>
                            Login
                          </Button>
                          
                          <Button
                            href='/register' 
                            className="btn-primary rounded-pill px-3 px-md-4 fw-medium shadow-glow-hover flex-fill flex-lg-grow-0"
                            style={{
                              background: isDarkMode 
                                ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                                : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                              border: 'none',
                              boxShadow: isDarkMode 
                                ? '0 0 20px rgba(99, 102, 241, 0.3)'
                                : '0 0 20px rgba(59, 130, 246, 0.2)',
                              transition: 'all 0.3s ease',
                              fontSize: '0.9rem'
                            }}
                          >
                            <i className="bi bi-person-plus me-1 me-md-2"></i>
                            Sign Up
                          </Button>
                        </div>
                      </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
            
            <style jsx>{`
              .nav-link-custom:hover {
                background-color: ${isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'} !important;
                color: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
                transform: translateY(-2px);
              }
              
              .btn-primary:hover {
                transform: translateY(-2px);
                box-shadow: ${isDarkMode 
                  ? '0 0 30px rgba(99, 102, 241, 0.5)' 
                  : '0 0 30px rgba(59, 130, 246, 0.3)'} !important;
              }
              
              .btn-outline-primary:hover {
                background-color: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
                border-color: ${isDarkMode ? '#6366f1' : '#3b82f6'} !important;
                color: white !important;
                transform: translateY(-2px);
                box-shadow: ${isDarkMode 
                  ? '0 0 20px rgba(99, 102, 241, 0.4)' 
                  : '0 0 20px rgba(59, 130, 246, 0.3)'} !important;
              }
            `}</style>
        </>
  )
}

export default Header