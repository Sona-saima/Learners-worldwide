import React from 'react'
import { useTheme } from '../../contexts/ThemeContext'

const FeaturedCourses = () => {
    const { isDarkMode } = useTheme()
    
    const courses = [
        {
            title: 'Complete Web Development Bootcamp 2025',
            level: 'Beginner',
            enrolled: '15,420',
            price: '$99',
            originalPrice: '$199',
            rating: 4.8,
            instructor: 'John Smith',
            duration: '40 hours',
            category: 'Web Development',
            youtubeLink: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop'
        },
        {
            title: 'React & Node.js Full Stack Development',
            level: 'Intermediate',
            enrolled: '8,350',
            price: '$129',
            originalPrice: '$249',
            rating: 4.9,
            instructor: 'Sarah Johnson',
            duration: '35 hours',
            category: 'Full Stack',
            youtubeLink: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
            image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop'
        },
        {
            title: 'Digital Marketing Mastery Course',
            level: 'Beginner',
            enrolled: '12,890',
            price: '$79',
            originalPrice: '$159',
            rating: 4.7,
            instructor: 'Mike Wilson',
            duration: '25 hours',
            category: 'Marketing',
            youtubeLink: 'https://www.youtube.com/watch?v=nU-IIXBWlS4',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'
        },
        {
            title: 'UI/UX Design Complete Guide',
            level: 'Intermediate',
            enrolled: '6,720',
            price: '$109',
            originalPrice: '$219',
            rating: 4.8,
            instructor: 'Emma Davis',
            duration: '30 hours',
            category: 'Design',
            youtubeLink: 'https://www.youtube.com/watch?v=c9Wg6Cb_YlU',
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop'
        },
        {
            title: 'Python for Data Science & AI',
            level: 'Advanced',
            enrolled: '9,540',
            price: '$149',
            originalPrice: '$299',
            rating: 4.9,
            instructor: 'Dr. Alex Chen',
            duration: '45 hours',
            category: 'Data Science',
            youtubeLink: 'https://www.youtube.com/watch?v=aircAruvnKk',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
        },
        {
            title: 'Mobile App Development with Flutter',
            level: 'Intermediate',
            enrolled: '5,680',
            price: '$119',
            originalPrice: '$239',
            rating: 4.6,
            instructor: 'Lisa Rodriguez',
            duration: '38 hours',
            category: 'Mobile Development',
            youtubeLink: 'https://www.youtube.com/watch?v=0-S5a0eXPoc',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop'
        },
        {
            title: 'Cybersecurity Fundamentals',
            level: 'Beginner',
            enrolled: '7,230',
            price: '$89',
            originalPrice: '$179',
            rating: 4.7,
            instructor: 'Robert Taylor',
            duration: '28 hours',
            category: 'Security',
            youtubeLink: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop'
        },
        {
            title: 'Advanced JavaScript & TypeScript',
            level: 'Advanced',
            enrolled: '4,890',
            price: '$139',
            originalPrice: '$279',
            rating: 4.8,
            instructor: 'David Kim',
            duration: '42 hours',
            category: 'Programming',
            youtubeLink: 'https://www.youtube.com/watch?v=40riCqvRoMs',
            image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop'
        }
    ]
    
    return (
        <section 
            className='section-3 py-5'
            style={{
                background: isDarkMode 
                    ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
                    : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Pattern */}
            <div 
                className="position-absolute w-100 h-100"
                style={{
                    background: isDarkMode 
                        ? `radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.05) 0%, transparent 50%)`
                        : `radial-gradient(circle at 20% 30%, rgba(139, 92, 246, 0.03) 0%, transparent 50%),
                           radial-gradient(circle at 80% 70%, rgba(6, 182, 212, 0.03) 0%, transparent 50%)`,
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
                                    ? 'rgba(139, 92, 246, 0.1)' 
                                    : 'rgba(139, 92, 246, 0.1)',
                                color: '#8b5cf6',
                                border: '1px solid rgba(139, 92, 246, 0.2)',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}
                        >
                            <i className="bi bi-star-fill me-2"></i>
                            Top Rated Courses
                        </span>
                    </div>
                    
                    <h2 
                        className='display-5 fw-bold mb-4'
                        style={{
                            background: isDarkMode 
                                ? 'linear-gradient(135deg, #e0e0e0 0%, #8b5cf6 100%)'
                                : 'linear-gradient(135deg, #1f2937 0%, #8b5cf6 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        Featured Courses
                    </h2>
                    
                    <p 
                        className="lead mb-5"
                        style={{ 
                            color: isDarkMode ? '#a0a0a0' : '#4b5563',
                            maxWidth: '600px',
                            margin: '0 auto'
                        }}
                    >
                        Discover premium courses designed to help you excel in your professional and personal growth. Learn from industry experts.
                    </p>
                </div>
                
                <div className="row g-3 g-md-4">
                    {courses.map((course, index) => (
                        <div key={index} className="col-12 col-sm-6 col-lg-3">
                            <div 
                                className="course-card glass-effect h-100 rounded-4 overflow-hidden position-relative"
                                style={{
                                    background: isDarkMode 
                                        ? 'rgba(30, 30, 30, 0.7)' 
                                        : 'rgba(255, 255, 255, 0.7)',
                                    border: `1px solid ${isDarkMode ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.1)'}`,
                                    backdropFilter: 'blur(10px)',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                    boxShadow: isDarkMode 
                                        ? '0 8px 32px rgba(0, 0, 0, 0.3)'
                                        : '0 8px 32px rgba(0, 0, 0, 0.1)',
                                    cursor: 'pointer'
                                }}
                            >
                                {/* Course Image */}
                                <div 
                                    className="course-image position-relative"
                                    style={{
                                        height: 'clamp(180px, 25vw, 200px)',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <img 
                                        src={course.image} 
                                        alt={course.title}
                                        className="w-100 h-100"
                                        style={{
                                            objectFit: 'cover',
                                            transition: 'transform 0.4s ease'
                                        }}
                                    />
                                    
                                    {/* Dark overlay for better text readability */}
                                    <div 
                                        className="position-absolute top-0 start-0 w-100 h-100"
                                        style={{
                                            background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 100%)'
                                        }}
                                    ></div>
                                    
                                    {/* YouTube Play Button Overlay */}
                                    <a
                                        href={course.youtubeLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="position-absolute"
                                        style={{
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            background: 'rgba(255, 0, 0, 0.9)',
                                            borderRadius: '50%',
                                            width: '60px',
                                            height: '60px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease',
                                            opacity: 0.9,
                                            zIndex: 2
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.opacity = '1'
                                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)'
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.opacity = '0.9'
                                            e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'
                                        }}
                                    >
                                        <i 
                                            className="bi bi-play-fill"
                                            style={{
                                                color: 'white',
                                                fontSize: '24px',
                                                marginLeft: '3px'
                                            }}
                                        ></i>
                                    </a>
                                    
                                    {/* Level Badge */}
                                    <div 
                                        className="position-absolute top-0 end-0 m-3"
                                        style={{
                                            background: 'rgba(0, 0, 0, 0.8)',
                                            color: 'white',
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            zIndex: 2
                                        }}
                                    >
                                        {course.level}
                                    </div>
                                    
                                    {/* Duration Badge */}
                                    <div 
                                        className="position-absolute bottom-0 start-0 m-3"
                                        style={{
                                            background: 'rgba(0, 0, 0, 0.8)',
                                            color: 'white',
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            zIndex: 2
                                        }}
                                    >
                                        <i className="bi bi-clock me-1"></i>
                                        {course.duration}
                                    </div>
                                </div>
                                
                                {/* Course Content */}
                                <div className="p-3 p-md-4">
                                    {/* Category */}
                                    <div className="mb-2">
                                        <span 
                                            className="badge rounded-pill"
                                            style={{
                                                background: isDarkMode 
                                                    ? 'rgba(139, 92, 246, 0.2)' 
                                                    : 'rgba(139, 92, 246, 0.1)',
                                                color: '#8b5cf6',
                                                fontSize: '11px',
                                                fontWeight: '500'
                                            }}
                                        >
                                            {course.category}
                                        </span>
                                    </div>
                                    
                                    {/* Title */}
                                    <h5 
                                        className="fw-bold mb-3"
                                        style={{ 
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                                            lineHeight: '1.3',
                                            height: '3.9rem',
                                            overflow: 'hidden',
                                            display: '-webkit-box',
                                            WebkitLineClamp: 3,
                                            WebkitBoxOrient: 'vertical'
                                        }}
                                    >
                                        {course.title}
                                    </h5>
                                    
                                    {/* Instructor */}
                                    <div 
                                        className="d-flex align-items-center mb-3"
                                        style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                                    >
                                        <i className="bi bi-person-circle me-2"></i>
                                        <span className="small">{course.instructor}</span>
                                    </div>
                                    
                                    {/* Rating & Enrolled */}
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className="d-flex align-items-center">
                                            <div className="text-warning me-2">
                                                {[...Array(5)].map((_, i) => (
                                                    <i 
                                                        key={i}
                                                        className={`bi bi-star${i < Math.floor(course.rating) ? '-fill' : ''}`}
                                                        style={{ fontSize: '14px' }}
                                                    ></i>
                                                ))}
                                            </div>
                                            <span 
                                                className="small fw-medium"
                                                style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                                            >
                                                {course.rating}
                                            </span>
                                        </div>
                                        <span 
                                            className="small"
                                            style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                                        >
                                            <i className="bi bi-people me-1"></i>
                                            {course.enrolled}
                                        </span>
                                    </div>
                                    
                                    {/* Price and Buttons */}
                                    <div className="mb-3">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <div>
                                                <span 
                                                    className="h5 fw-bold me-2"
                                                    style={{ color: isDarkMode ? '#10b981' : '#059669' }}
                                                >
                                                    {course.price}
                                                </span>
                                                <span 
                                                    className="small text-decoration-line-through"
                                                    style={{ color: isDarkMode ? '#6b7280' : '#9ca3af' }}
                                                >
                                                    {course.originalPrice}
                                                </span>
                                            </div>
                                        </div>
                                        
                                        {/* Action Buttons */}
                                        <div className="d-flex flex-column flex-sm-row gap-2">
                                            <a
                                                href={course.youtubeLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-sm rounded-pill px-3 flex-fill text-center"
                                                style={{
                                                    background: '#ff0000',
                                                    border: 'none',
                                                    color: 'white',
                                                    fontSize: 'clamp(11px, 2.5vw, 12px)',
                                                    fontWeight: '600',
                                                    textDecoration: 'none',
                                                    padding: '8px 12px'
                                                }}
                                            >
                                                <i className="bi bi-youtube me-1"></i>
                                                Watch
                                            </a>
                                            <button
                                                className="btn btn-sm rounded-pill px-3 flex-fill"
                                                style={{
                                                    background: isDarkMode 
                                                        ? 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)'
                                                        : 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                                                    border: 'none',
                                                    color: 'white',
                                                    fontSize: 'clamp(11px, 2.5vw, 12px)',
                                                    fontWeight: '600',
                                                    padding: '8px 12px'
                                                }}
                                            >
                                                Enroll
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* View All Button */}
                <div className="text-center mt-5">
                    <a
                        href="/courses"
                        className="btn btn-lg rounded-pill px-5 py-3 fw-medium"
                        style={{
                            background: isDarkMode 
                                ? 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)'
                                : 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                            border: 'none',
                            color: 'white',
                            textDecoration: 'none',
                            boxShadow: isDarkMode 
                                ? '0 0 30px rgba(139, 92, 246, 0.3)'
                                : '0 0 30px rgba(139, 92, 246, 0.2)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <i className="bi bi-grid-3x3-gap me-2"></i>
                        View All Courses
                    </a>
                </div>
            </div>
            
            <style jsx>{`
                .course-card:hover {
                    transform: translateY(-10px);
                    box-shadow: ${isDarkMode 
                        ? '0 20px 60px rgba(0, 0, 0, 0.4)' 
                        : '0 20px 60px rgba(0, 0, 0, 0.15)'};
                }
                
                .course-card:hover .course-image img {
                    transform: scale(1.1);
                }
                
                .course-image img {
                    transition: transform 0.4s ease;
                }
                
                .btn:hover {
                    transform: translateY(-2px);
                    box-shadow: ${isDarkMode 
                        ? '0 0 40px rgba(139, 92, 246, 0.5)' 
                        : '0 0 40px rgba(139, 92, 246, 0.3)'} !important;
                }
            `}</style>
        </section>
    )
}

export default FeaturedCourses