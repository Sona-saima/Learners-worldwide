import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Card, Badge, Button, Form } from 'react-bootstrap'

const SmartLearning = () => {
    const { isDarkMode } = useTheme()
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedLevels, setSelectedLevels] = useState([])
    const [sortBy, setSortBy] = useState('newest')

    const categories = ['AI & Machine Learning', 'Data Science', 'Blockchain', 'IoT', 'Cybersecurity']
    const levels = ['Beginner', 'Intermediate', 'Advanced']

    const smartCourses = [
        {
            id: 1,
            title: 'Machine Learning with Python',
            description: 'Master machine learning algorithms, neural networks, and deep learning with Python.',
            category: 'AI & Machine Learning',
            level: 'Intermediate',
            price: 159,
            originalPrice: 319,
            rating: 4.9,
            students: 25420,
            duration: '60 hours',
            instructor: 'Dr. Andrew Ng',
            image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=aircAruvnKk',
            bestseller: true
        },
        {
            id: 2,
            title: 'Data Science Complete Bootcamp',
            description: 'Learn Python, R, SQL, Tableau, and machine learning for data science careers.',
            category: 'Data Science',
            level: 'Beginner',
            price: 149,
            originalPrice: 299,
            rating: 4.8,
            students: 18350,
            duration: '55 hours',
            instructor: 'Jose Portilla',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=ua-CiDNNj30',
            bestseller: true
        },
        {
            id: 3,
            title: 'Blockchain Development Masterclass',
            description: 'Build decentralized applications with Ethereum, Solidity, and Web3.js.',
            category: 'Blockchain',
            level: 'Advanced',
            price: 179,
            originalPrice: 359,
            rating: 4.7,
            students: 8500,
            duration: '45 hours',
            instructor: 'Vitalik Buterin',
            image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=M576WGiDBdQ',
            bestseller: false
        },
        {
            id: 4,
            title: 'IoT with Arduino and Raspberry Pi',
            description: 'Create smart devices and IoT solutions using Arduino, Raspberry Pi, and cloud platforms.',
            category: 'IoT',
            level: 'Intermediate',
            price: 129,
            originalPrice: 259,
            rating: 4.6,
            students: 12800,
            duration: '40 hours',
            instructor: 'Elon Musk',
            image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=SJRCS9U8lD4',
            bestseller: true
        },
        {
            id: 5,
            title: 'Ethical Hacking & Cybersecurity',
            description: 'Learn penetration testing, network security, and ethical hacking techniques.',
            category: 'Cybersecurity',
            level: 'Advanced',
            price: 169,
            originalPrice: 339,
            rating: 4.8,
            students: 15200,
            duration: '50 hours',
            instructor: 'Kevin Mitnick',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=3Kq1MIfTWCE',
            bestseller: true
        },
        {
            id: 6,
            title: 'AI-Powered Web Development',
            description: 'Integrate AI and machine learning into web applications using modern frameworks.',
            category: 'AI & Machine Learning',
            level: 'Advanced',
            price: 189,
            originalPrice: 379,
            rating: 4.9,
            students: 9500,
            duration: '65 hours',
            instructor: 'Geoffrey Hinton',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=40riCqvRoMs',
            bestseller: true
        }
    ]

    const handleCategoryToggle = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        )
    }

    const handleLevelToggle = (level) => {
        setSelectedLevels(prev =>
            prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
        )
    }

    const clearAllFilters = () => {
        setSelectedCategories([])
        setSelectedLevels([])
        setSearchTerm('')
    }

    const filteredCourses = smartCourses
        .filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase())
            const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(course.category)
            const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level)
            return matchesSearch && matchesCategory && matchesLevel
        })
        .sort((a, b) => {
            if (sortBy === 'newest') return b.id - a.id
            if (sortBy === 'popular') return b.students - a.students
            if (sortBy === 'rating') return b.rating - a.rating
            return 0
        })

    return (
        <>
            <Header />
            <div 
                className='min-vh-100'
                style={{
                    background: isDarkMode 
                        ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
                        : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    paddingTop: '2rem',
                    paddingBottom: '2rem'
                }}
            >

                <div className='container pb-5 pt-3'>
                    {/* Hero Section */}
                    <div className="row mb-5">
                        <div className="col-12 text-center">
                            <div className="mb-3">
                                <span 
                                    className="badge rounded-pill px-4 py-2"
                                    style={{
                                        background: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(34, 197, 94, 0.1)',
                                        color: isDarkMode ? '#10b981' : '#22c55e',
                                        border: `1px solid ${isDarkMode ? 'rgba(16, 185, 129, 0.2)' : 'rgba(34, 197, 94, 0.2)'}`,
                                        fontSize: '14px',
                                        fontWeight: '500'
                                    }}
                                >
                                    <i className="bi bi-cpu me-2"></i>
                                    Smart Learning
                                </span>
                            </div>
                            
                            <h1 
                                className="display-5 fw-bold mb-3"
                                style={{
                                    background: isDarkMode 
                                        ? 'linear-gradient(135deg, #e0e0e0 0%, #10b981 100%)'
                                        : 'linear-gradient(135deg, #1f2937 0%, #22c55e 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text'
                                }}
                            >
                                Future-Ready Courses
                            </h1>
                            
                            <p 
                                className="lead mb-4"
                                style={{ 
                                    color: isDarkMode ? '#a0a0a0' : '#4b5563',
                                    maxWidth: '700px',
                                    margin: '0 auto'
                                }}
                            >
                                Master cutting-edge technologies with {smartCourses.length}+ advanced courses in AI, blockchain, IoT, and more.
                            </p>
                        </div>
                    </div>

                    <div className='row'>
                        {/* Sidebar */}
                        <div className='col-12 col-lg-3 mb-4'>
                            <div 
                                className='glass-effect rounded-4 p-3 p-md-4 position-sticky'
                                style={{
                                    background: isDarkMode ? 'rgba(30, 30, 30, 0.7)' : 'rgba(255, 255, 255, 0.7)',
                                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                                    backdropFilter: 'blur(10px)',
                                    top: '100px'
                                }}
                            >
                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h5 className="fw-bold mb-0" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                        <i className="bi bi-funnel me-2"></i>Filters
                                    </h5>
                                    <Button variant="link" size="sm" onClick={clearAllFilters} className="p-0"
                                        style={{ color: isDarkMode ? '#10b981' : '#22c55e', textDecoration: 'none' }}>
                                        Clear All
                                    </Button>
                                </div>

                                {/* Search */}
                                <div className="mb-4">
                                    <Form.Label className="fw-medium mb-2" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                        <i className="bi bi-search me-2"></i>Search
                                    </Form.Label>
                                    <Form.Control type="text" placeholder="Search smart courses..." value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)} className="rounded-3"
                                        style={{
                                            backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                            border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                            color: isDarkMode ? '#e0e0e0' : '#1f2937'
                                        }}
                                    />
                                </div>

                                {/* Categories */}
                                <div className="mb-4">
                                    <Form.Label className="fw-medium mb-3" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                        <i className="bi bi-grid me-2"></i>Technology
                                    </Form.Label>
                                    {categories.map(category => (
                                        <Form.Check key={category} type="checkbox" id={`cat-${category}`}
                                            label={category} checked={selectedCategories.includes(category)}
                                            onChange={() => handleCategoryToggle(category)} className="mb-2"
                                            style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                                        />
                                    ))}
                                </div>

                                {/* Levels */}
                                <div className="mb-4">
                                    <Form.Label className="fw-medium mb-3" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                        <i className="bi bi-bar-chart-steps me-2"></i>Level
                                    </Form.Label>
                                    {levels.map(level => (
                                        <Form.Check key={level} type="checkbox" id={`level-${level}`}
                                            label={level} checked={selectedLevels.includes(level)}
                                            onChange={() => handleLevelToggle(level)} className="mb-2"
                                            style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Course Grid */}
                        <div className='col-12 col-lg-9'>
                            {/* Sort and Results */}
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h5 className="mb-0" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                    {filteredCourses.length} Smart Courses Found
                                </h5>
                                <Form.Select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                                    className="w-auto rounded-pill"
                                    style={{
                                        backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                                        color: isDarkMode ? '#e0e0e0' : '#1f2937'
                                    }}
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="popular">Most Popular</option>
                                    <option value="rating">Highest Rated</option>
                                </Form.Select>
                            </div>

                            {/* Course Cards */}
                            <div className="row g-3 g-md-4">
                                {filteredCourses.map(course => (
                                    <div key={course.id} className="col-12 col-sm-6 col-lg-4">
                                        <Card className="h-100 glass-effect course-card"
                                            style={{
                                                background: isDarkMode ? 'rgba(30, 30, 30, 0.7)' : 'rgba(255, 255, 255, 0.7)',
                                                border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                                                backdropFilter: 'blur(10px)',
                                                borderRadius: '16px',
                                                transition: 'all 0.3s ease',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {/* Image */}
                                            <div className="position-relative" style={{ height: '200px', overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
                                                <img src={course.image} alt={course.title} className="w-100 h-100" style={{ objectFit: 'cover' }} />
                                                {course.bestseller && (
                                                    <Badge className="position-absolute top-0 start-0 m-3" style={{ background: '#10b981' }}>
                                                        <i className="bi bi-star-fill me-1"></i>Top Rated
                                                    </Badge>
                                                )}
                                                <Badge className="position-absolute top-0 end-0 m-3" style={{ background: 'rgba(0, 0, 0, 0.7)' }}>
                                                    {course.level}
                                                </Badge>
                                            </div>

                                            <Card.Body className="p-4">
                                                <Badge className="mb-2" style={{ backgroundColor: '#10b981', fontSize: '11px' }}>
                                                    {course.category}
                                                </Badge>
                                                <h5 className="fw-bold mb-2" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937', lineHeight: '1.3' }}>
                                                    {course.title}
                                                </h5>
                                                <p className="small mb-3" style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280', lineHeight: '1.5' }}>
                                                    {course.description}
                                                </p>

                                                <div className="d-flex align-items-center mb-3" style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                                                    <i className="bi bi-person-circle me-2"></i>
                                                    <span className="small">{course.instructor}</span>
                                                </div>

                                                <div className="d-flex justify-content-between align-items-center mb-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="text-warning me-2">
                                                            {[...Array(5)].map((_, i) => (
                                                                <i key={i} className={`bi bi-star${i < Math.floor(course.rating) ? '-fill' : ''}`} style={{ fontSize: '14px' }}></i>
                                                            ))}
                                                        </div>
                                                        <span className="small fw-medium" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                                            {course.rating.toFixed(1)}
                                                        </span>
                                                    </div>
                                                    <span className="small" style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                                                        <i className="bi bi-people me-1"></i>{course.students.toLocaleString()}
                                                    </span>
                                                </div>

                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span className="h5 fw-bold me-2" style={{ color: isDarkMode ? '#10b981' : '#059669' }}>
                                                            ${course.price}
                                                        </span>
                                                        <span className="small text-decoration-line-through" style={{ color: isDarkMode ? '#6b7280' : '#9ca3af' }}>
                                                            ${course.originalPrice}
                                                        </span>
                                                    </div>
                                                    <div className="d-flex gap-2">
                                                        <Button 
                                                            href={course.youtubeLink} 
                                                            target="_blank"
                                                            className="btn-sm rounded-pill px-3"
                                                            style={{
                                                                background: '#ff0000',
                                                                border: 'none',
                                                                color: 'white',
                                                                fontSize: '12px',
                                                                fontWeight: '600'
                                                            }}
                                                        >
                                                            <i className="bi bi-youtube me-1"></i>
                                                            Watch
                                                        </Button>
                                                        <Button href="/detail" className="btn-sm rounded-pill px-3"
                                                            style={{
                                                                background: isDarkMode ? 'linear-gradient(135deg, #10b981 0%, #22c55e 100%)' : 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                                                                border: 'none',
                                                                color: 'white',
                                                                fontSize: '12px',
                                                                fontWeight: '600'
                                                            }}
                                                        >
                                                            Details
                                                        </Button>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </div>
                                ))}
                            </div>

                            {filteredCourses.length === 0 && (
                                <div className="text-center py-5">
                                    <i className="bi bi-search display-1 mb-3" style={{ color: isDarkMode ? '#6b7280' : '#9ca3af' }}></i>
                                    <h4 style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>No smart courses found</h4>
                                    <p style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>Try adjusting your filters or search term</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />

            <style jsx>{`
                .course-card:hover {
                    transform: translateY(-5px);
                    box-shadow: ${isDarkMode ? '0 20px 40px rgba(0, 0, 0, 0.4)' : '0 20px 40px rgba(0, 0, 0, 0.15)'};
                }
            `}</style>
        </>
    )
}

export default SmartLearning