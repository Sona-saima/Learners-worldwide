import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { useTheme } from '../../contexts/ThemeContext'

const Register = () => {
  const { isDarkMode } = useTheme()
  
  return (
    <>
        <Header/>
        <div 
            className='min-vh-100 d-flex align-items-center'
            style={{
                background: isDarkMode 
                    ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                paddingTop: '2rem',
                paddingBottom: '2rem'
            }}
        >
            <div className='container'>
                <div className='row justify-content-center'>
                    <div className='col-11 col-sm-8 col-md-6 col-lg-4'>
                        <div 
                            className='glass-effect rounded-4 p-4 p-md-5 shadow-lg'
                            style={{
                                background: isDarkMode 
                                    ? 'rgba(30, 30, 30, 0.8)' 
                                    : 'rgba(255, 255, 255, 0.8)',
                                border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            <div className="text-center mb-4">
                                <div className="mb-3">
                                    <i 
                                        className="bi bi-person-plus display-4"
                                        style={{
                                            background: isDarkMode 
                                                ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                                                : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text'
                                        }}
                                    ></i>
                                </div>
                                <h3 
                                    className='fw-bold mb-2'
                                    style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                                >
                                    Create Account
                                </h3>
                                <p 
                                    className='text-muted mb-0'
                                    style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                                >
                                    Join our learning community
                                </p>
                            </div>
                            
                            <form>
                                <div className='mb-3'>
                                    <label 
                                        className='form-label fw-medium' 
                                        htmlFor="name"
                                        style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                                    >
                                        Full Name
                                    </label>
                                    <input                                     
                                        type="text" 
                                        className='form-control rounded-3' 
                                        placeholder='Enter your full name'
                                        style={{
                                            backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                            border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                            padding: '12px 16px'
                                        }}
                                    />                               
                                </div>

                                <div className='mb-3'>
                                    <label 
                                        className='form-label fw-medium' 
                                        htmlFor="email"
                                        style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                                    >
                                        Email Address
                                    </label>
                                    <input 
                                        type="email" 
                                        className='form-control rounded-3' 
                                        placeholder='Enter your email'
                                        style={{
                                            backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                            border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                            padding: '12px 16px'
                                        }}
                                    />
                                </div>

                                <div className='mb-4'>
                                    <label 
                                        className='form-label fw-medium' 
                                        htmlFor="password"
                                        style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                                    >
                                        Password
                                    </label>
                                    <input 
                                        type="password" 
                                        className='form-control rounded-3' 
                                        placeholder='Create a password'
                                        style={{
                                            backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                            border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                            padding: '12px 16px'
                                        }}
                                    />                                
                                </div>

                                <button 
                                    type="submit"
                                    className='btn w-100 rounded-3 py-3 fw-medium mb-3'
                                    style={{
                                        background: isDarkMode 
                                            ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                                            : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                                        border: 'none',
                                        color: 'white',
                                        boxShadow: isDarkMode 
                                            ? '0 0 20px rgba(99, 102, 241, 0.3)'
                                            : '0 0 20px rgba(59, 130, 246, 0.2)'
                                    }}
                                >
                                    <i className="bi bi-person-plus me-2"></i>
                                    Create Account
                                </button>

                                <div className='text-center'>
                                    <span style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                                        Already have an account? 
                                    </span>
                                    <Link 
                                        to="/login" 
                                        className='text-decoration-none fw-medium ms-1'
                                        style={{ color: isDarkMode ? '#6366f1' : '#3b82f6' }}
                                    >
                                        Sign in here
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Footer/>
    </>
  )
}

export default Register