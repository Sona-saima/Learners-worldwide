import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <div 
      className="position-fixed top-0 end-0 m-3"
      style={{ zIndex: 1060 }}
    >
      <div 
        className="theme-toggle-container"
        onClick={toggleTheme}
        style={{
          width: '60px',
          height: '30px',
          backgroundColor: isDarkMode ? '#6366f1' : '#e5e7eb',
          borderRadius: '15px',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: isDarkMode 
            ? '0 0 20px rgba(99, 102, 241, 0.3), inset 0 2px 4px rgba(0, 0, 0, 0.2)' 
            : '0 2px 8px rgba(0, 0, 0, 0.1), inset 0 2px 4px rgba(0, 0, 0, 0.1)',
          border: isDarkMode ? '2px solid #8b5cf6' : '2px solid #d1d5db'
        }}
      >
        {/* Toggle Switch */}
        <div
          className="theme-toggle-switch"
          style={{
            width: '24px',
            height: '24px',
            backgroundColor: '#ffffff',
            borderRadius: '50%',
            position: 'absolute',
            top: '1px',
            left: isDarkMode ? '33px' : '1px',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px'
          }}
        >
          {isDarkMode ? '🌙' : '☀️'}
        </div>
        
        {/* Background Icons */}
        <div
          style={{
            position: 'absolute',
            left: '6px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '12px',
            opacity: isDarkMode ? 0 : 1,
            transition: 'opacity 0.4s ease'
          }}
        >
          ☀️
        </div>
        <div
          style={{
            position: 'absolute',
            right: '6px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '12px',
            opacity: isDarkMode ? 1 : 0,
            transition: 'opacity 0.4s ease'
          }}
        >
          🌙
        </div>
      </div>
      
      {/* Tooltip */}
      <div
        className="theme-toggle-tooltip"
        style={{
          position: 'absolute',
          top: '40px',
          right: '0',
          backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
          color: isDarkMode ? '#e0e0e0' : '#1f2937',
          padding: '6px 12px',
          borderRadius: '8px',
          fontSize: '12px',
          fontWeight: '500',
          boxShadow: isDarkMode 
            ? '0 4px 12px rgba(0, 0, 0, 0.3)' 
            : '0 4px 12px rgba(0, 0, 0, 0.1)',
          border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb',
          opacity: 0,
          transform: 'translateY(-10px)',
          transition: 'all 0.3s ease',
          pointerEvents: 'none',
          whiteSpace: 'nowrap'
        }}
        className="theme-tooltip"
      >
        {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        <div
          style={{
            position: 'absolute',
            top: '-6px',
            right: '20px',
            width: '12px',
            height: '12px',
            backgroundColor: isDarkMode ? '#1e1e1e' : '#ffffff',
            border: isDarkMode ? '1px solid #374151' : '1px solid #e5e7eb',
            borderBottom: 'none',
            borderRight: 'none',
            transform: 'rotate(45deg)'
          }}
        />
      </div>
      
      <style jsx>{`
        .theme-toggle-container:hover .theme-tooltip {
          opacity: 1;
          transform: translateY(0);
        }
        
        .theme-toggle-container:hover {
          transform: scale(1.05);
        }
        
        .theme-toggle-container:active {
          transform: scale(0.95);
        }
        
        .theme-toggle-switch {
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }
        
        .theme-toggle-container:hover .theme-toggle-switch {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  )
}

export default ThemeToggle