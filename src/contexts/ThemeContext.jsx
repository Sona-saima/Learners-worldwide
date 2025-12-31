import React, { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : true // Default to dark mode
  })

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode))
    
    // Apply theme to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark-mode')
      document.documentElement.classList.remove('light-mode')
    } else {
      document.documentElement.classList.add('light-mode')
      document.documentElement.classList.remove('dark-mode')
    }
  }, [isDarkMode])

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev)
  }

  const theme = {
    isDarkMode,
    toggleTheme,
    colors: isDarkMode ? {
      // Dark Mode Colors
      primary: '#6366f1',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#0f0f0f',
      surface: '#1e1e1e',
      surfaceHover: '#2a2a2a',
      card: '#1a1a1a',
      cardHover: '#252525',
      text: '#e0e0e0',
      textSecondary: '#a0a0a0',
      textMuted: '#6b7280',
      border: '#374151',
      borderLight: '#4b5563',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      gradientHover: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
      glass: 'rgba(30, 30, 30, 0.7)',
      glassHover: 'rgba(40, 40, 40, 0.8)',
      shadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
      shadowHover: '0 20px 40px rgba(0, 0, 0, 0.4)',
      glow: '0 0 20px rgba(99, 102, 241, 0.3)',
      glowHover: '0 0 30px rgba(99, 102, 241, 0.5)'
    } : {
      // Light Mode Colors
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      accent: '#06b6d4',
      background: '#ffffff',
      surface: '#f8fafc',
      surfaceHover: '#f1f5f9',
      card: '#ffffff',
      cardHover: '#f8fafc',
      text: '#1f2937',
      textSecondary: '#4b5563',
      textMuted: '#9ca3af',
      border: '#e5e7eb',
      borderLight: '#f3f4f6',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
      gradientHover: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
      glass: 'rgba(255, 255, 255, 0.7)',
      glassHover: 'rgba(255, 255, 255, 0.9)',
      shadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      shadowHover: '0 20px 40px rgba(0, 0, 0, 0.15)',
      glow: '0 0 20px rgba(59, 130, 246, 0.2)',
      glowHover: '0 0 30px rgba(59, 130, 246, 0.3)'
    }
  }

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}