import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Card, Badge, Button, Form } from 'react-bootstrap'

const Courses = () => {
    const { isDarkMode } = useTheme()
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategories, setSelectedCategories] = useState([])
    const [selectedLevels, setSelectedLevels] = useState([])
    const [sortBy, setSortBy] = useState('newest')

    const categories = ['Web Development', 'Mobile Development', 'Digital Marketing', 'Graphic Design', 'Data Science']
    const levels = ['Beginner', 'Intermediate', 'Advanced']

    const allCourses = [
        {
            id: 1,
            title: 'Complete Web Development Bootcamp 2025',
            description: 'Master HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects.',
            category: 'Web Development',
            level: 'Beginner',
            price: 99,
            originalPrice: 199,
            rating: 4.8,
            students: 15420,
            duration: '40 hours',
            instructor: 'John Smith',
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=kkOuRJ69BRY',
            bestseller: true
        },
        {
            id: 2,
            title: 'React & Node.js Full Stack Development',
            description: 'Build modern web applications with React, Node.js, Express, and MongoDB.',
            category: 'Web Development',
            level: 'Intermediate',
            price: 129,
            originalPrice: 249,
            rating: 4.9,
            students: 8350,
            duration: '35 hours',
            instructor: 'Sarah Johnson',
            image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=Xe8CkYZvCig',
            bestseller: true
        },
        {
            id: 3,
            title: 'Full Stack JavaScript Development',
            description: 'Complete MERN stack development course with real-world projects and deployment.',
            category: 'Web Development',
            level: 'Advanced',
            price: 149,
            originalPrice: 299,
            rating: 4.7,
            students: 12500,
            duration: '50 hours',
            instructor: 'Mike Johnson',
            image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=7CqJlxBYj-M',
            bestseller: true
        },
        {
            id: 4,
            title: 'Python Full Stack Development',
            description: 'Learn Django, Flask, PostgreSQL, and deploy scalable web applications.',
            category: 'Web Development',
            level: 'Intermediate',
            price: 119,
            originalPrice: 239,
            rating: 4.6,
            students: 9800,
            duration: '45 hours',
            instructor: 'Emma Davis',
            image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=HVjjoMvutj4',
            bestseller: false
        },
        {
            id: 5,
            title: 'Mobile App Development with React Native',
            description: 'Build cross-platform mobile apps for iOS and Android using React Native.',
            category: 'Mobile Development',
            level: 'Intermediate',
            price: 139,
            originalPrice: 279,
            rating: 4.8,
            students: 7200,
            duration: '38 hours',
            instructor: 'Alex Chen',
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=131nC-qsjJg&list=PLUhfM8afLE_Pzvqz-zXu53ZTVFO_MBs-P',
            bestseller: true
        },
        {
            id: 6,
            title: 'Digital Marketing Mastery 2025',
            description: 'Complete digital marketing course covering SEO, SEM, social media, and analytics.',
            category: 'Digital Marketing',
            level: 'Beginner',
            price: 89,
            originalPrice: 179,
            rating: 4.5,
            students: 18500,
            duration: '30 hours',
            instructor: 'Lisa Rodriguez',
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
            youtubeLink: 'https://www.youtube.com/watch?v=kunkYTKFNtI',
            bestseller: false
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

    const filteredCourses = allCourses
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
                                        background: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                        color: isDarkMode ? '#6366f1' : '#3b82f6',
                                        border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
                                        fontSize: '14px',
                                        fontWeight: '500'
                                    }}
                                >
                                    <i className="bi bi-collection-play me-2"></i>
                                    All Courses
                                </span>
                            </div>

                            <h1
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
                                Explore Our Courses
                            </h1>

                            <p
                                className="lead mb-4"
                                style={{
                                    color: isDarkMode ? '#a0a0a0' : '#4b5563',
                                    maxWidth: '700px',
                                    margin: '0 auto'
                                }}
                            >
                                Discover {allCourses.length}+ premium courses designed by industry experts.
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
                                        style={{ color: isDarkMode ? '#6366f1' : '#3b82f6', textDecoration: 'none' }}>
                                        Clear All
                                    </Button>
                                </div>

                                {/* Search */}
                                <div className="mb-4">
                                    <Form.Label className="fw-medium mb-2" style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                                        <i className="bi bi-search me-2"></i>Search
                                    </Form.Label>
                                    <Form.Control type="text" placeholder="Search courses..." value={searchTerm}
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
                                        <i className="bi bi-grid me-2"></i>Category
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
                                    {filteredCourses.length} Courses Found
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
                                                    <Badge className="position-absolute top-0 start-0 m-3" style={{ background: '#f59e0b' }}>
                                                        <i className="bi bi-star-fill me-1"></i>Bestseller
                                                    </Badge>
                                                )}
                                                <Badge className="position-absolute top-0 end-0 m-3" style={{ background: 'rgba(0, 0, 0, 0.7)' }}>
                                                    {course.level}
                                                </Badge>
                                            </div>

                                            <Card.Body className="p-4">
                                                <Badge className="mb-2" style={{ backgroundColor: '#6366f1', fontSize: '11px' }}>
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
                                                                background: isDarkMode ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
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
                                    <h4 style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>No courses found</h4>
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

export default Courses
