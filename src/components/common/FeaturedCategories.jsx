import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import AIQuizModal from './AIQuizModal'
import AIChatbot from './AIChatbot'

const FeaturedCategories = () => {
    const { isDarkMode } = useTheme()
    const [showQuizModal, setShowQuizModal] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState('')
    const [showChatbot, setShowChatbot] = useState(false)

    const categories = [
        { name: 'Web Development', icon: 'code-slash', color: '#6366f1' },
        { name: 'Mobile Development', icon: 'phone', color: '#8b5cf6' },
        { name: 'Digital Marketing', icon: 'megaphone', color: '#06b6d4' },
        { name: 'Graphic Design', icon: 'palette', color: '#10b981' },
        { name: 'Software Design', icon: 'cpu', color: '#f59e0b' },
        { name: 'Content Writing', icon: 'pen', color: '#ef4444' },
        { name: 'Finance', icon: 'graph-up', color: '#8b5cf6' },
        { name: 'Data Science', icon: 'bar-chart', color: '#06b6d4' }
    ]

    const handleCategoryClick = (category) => {
        setSelectedCategory(category.name)
        setShowQuizModal(true)
    }

    return (
        <>
            <section 
                className='section-2 py-5'
                style={{
                    background: isDarkMode 
                        ? 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)'
                        : 'linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Background Pattern */}
                <div 
                    className="position-absolute w-100 h-100"
                    style={{
                        background: isDarkMode 
                            ? `radial-gradient(circle at 30% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 50%),
                               radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)`
                            : `radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.03) 0%, transparent 50%),
                               radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.03) 0%, transparent 50%)`,
                        zIndex: 0
                    }}
                />

                <div className="container position-relative" style={{ zIndex: 1 }}>
                    <div className='section-title text-center py-5'>
                        <div className="mb-3">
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
                                <i className="bi bi-grid-3x3-gap-fill me-2"></i>
                                Popular Categories
                            </span>
                        </div>
                        
                        <h2 
                            className='display-5 fw-bold mb-4'
                            style={{
                                background: isDarkMode 
                                    ? 'linear-gradient(135deg, #e0e0e0 0%, #6366f1 100%)'
                                    : 'linear-gradient(135deg, #1f2937 0%, #3b82f6 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}
                        >
                            Explore Categories
                        </h2>
                        
                        <p 
                            className="lead mb-5"
                            style={{ 
                                color: isDarkMode ? '#a0a0a0' : '#4b5563',
                                maxWidth: '600px',
                                margin: '0 auto'
                            }}
                        >
                            Discover categories designed to help you excel in your professional and personal growth. Click any category to test your knowledge with AI-generated quizzes.
                        </p>
                    </div>
                    
                    <div className='row g-4'>
                        {categories.map((category, index) => (
                            <div key={index} className='col-6 col-md-4 col-lg-3'>
                                <div
                                    className='category-card glass-effect h-100 p-4 rounded-4 text-center position-relative overflow-hidden'
                                    onClick={() => handleCategoryClick(category)}
                                    style={{ 
                                        cursor: 'pointer',
                                        background: isDarkMode 
                                            ? 'rgba(30, 30, 30, 0.7)' 
                                            : 'rgba(255, 255, 255, 0.7)',
                                        border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)'}`,
                                        backdropFilter: 'blur(10px)',
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        boxShadow: isDarkMode 
                                            ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                                            : '0 8px 32px rgba(0, 0, 0, 0.1)'
                                    }}
                                >
                                    {/* Background Glow */}
                                    <div 
                                        className="position-absolute top-0 start-0 w-100 h-100 opacity-0 category-glow"
                                        style={{
                                            background: `radial-gradient(circle at center, ${category.color}15 0%, transparent 70%)`,
                                            transition: 'opacity 0.4s ease'
                                        }}
                                    />
                                    
                                    {/* Icon */}
                                    <div 
                                        className="category-icon mb-3 mx-auto d-flex align-items-center justify-content-center"
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            borderRadius: '50%',
                                            background: isDarkMode 
                                                ? `linear-gradient(135deg, ${category.color}20, ${category.color}10)`
                                                : `linear-gradient(135deg, ${category.color}15, ${category.color}05)`,
                                            border: `2px solid ${category.color}30`,
                                            transition: 'all 0.4s ease'
                                        }}
                                    >
                                        <i 
                                            className={`bi bi-${category.icon}`}
                                            style={{ 
                                                fontSize: '2rem',
                                                color: category.color,
                                                transition: 'all 0.4s ease'
                                            }}
                                        ></i>
                                    </div>
                                    
                                    {/* Title */}
                                    <h5 
                                        className='fw-bold mb-2'
                                        style={{ 
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                            transition: 'color 0.4s ease'
                                        }}
                                    >
                                        {category.name}
                                    </h5>
                                    
                                    {/* Description */}
                                    <p 
                                        className="small mb-3"
                                        style={{ 
                                            color: isDarkMode ? '#a0a0a0' : '#6b7280',
                                            transition: 'color 0.4s ease'
                                        }}
                                    >
                                        Click for AI Quiz
                                    </p>
                                    
                                    {/* Quiz Badge */}
                                    <div 
                                        className="quiz-badge"
                                        style={{
                                            background: `${category.color}20`,
                                            color: category.color,
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            border: `1px solid ${category.color}30`,
                                            transition: 'all 0.4s ease'
                                        }}
                                    >
                                        <i className="bi bi-lightning-fill me-1"></i>
                                        AI Quiz Ready
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* AI Doubt Solver Chatbot Button */}
            <div
                className='position-fixed bottom-0 end-0 m-4'
                style={{ zIndex: 1000 }}
            >
                <button
                    className='btn rounded-circle p-3 shadow-glow-hover animate-float'
                    onClick={() => setShowChatbot(!showChatbot)}
                    style={{ 
                        width: '70px', 
                        height: '70px',
                        background: isDarkMode 
                            ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                            : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                        border: 'none',
                        color: 'white',
                        fontSize: '1.5rem',
                        boxShadow: isDarkMode 
                            ? '0 0 30px rgba(99, 102, 241, 0.4)'
                            : '0 0 30px rgba(59, 130, 246, 0.3)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    <i className='bi bi-robot'></i>
                </button>
            </div>

            {/* AI Quiz Modal */}
            <AIQuizModal
                show={showQuizModal}
                onHide={() => setShowQuizModal(false)}
                category={selectedCategory}
            />

            {/* AI Chatbot */}
            <AIChatbot
                show={showChatbot}
                onHide={() => setShowChatbot(false)}
            />
            
            <style jsx>{`
                .category-card:hover {
                    transform: translateY(-10px) scale(1.02);
                    box-shadow: ${isDarkMode 
                        ? '0 20px 60px rgba(0, 0, 0, 0.4)' 
                        : '0 20px 60px rgba(0, 0, 0, 0.15)'};
                }
                
                .category-card:hover .category-glow {
                    opacity: 1;
                }
                
                .category-card:hover .category-icon {
                    transform: scale(1.1);
                    box-shadow: 0 0 30px ${isDarkMode ? 'rgba(99, 102, 241, 0.3)' : 'rgba(59, 130, 246, 0.2)'};
                }
                
                .category-card:hover .quiz-badge {
                    transform: scale(1.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
                }
                
                .category-card:active {
                    transform: translateY(-5px) scale(0.98);
                }
                
                .btn:hover {
                    transform: translateY(-3px) scale(1.05);
                    box-shadow: ${isDarkMode 
                        ? '0 0 40px rgba(99, 102, 241, 0.6)' 
                        : '0 0 40px rgba(59, 130, 246, 0.4)'} !important;
                }
            `}</style>
        </>
    )
}

export default FeaturedCategories