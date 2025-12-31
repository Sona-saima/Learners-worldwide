import React, { useState, useEffect } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Modal, Button, Form, Card, Badge, Dropdown } from 'react-bootstrap'

const Notes = () => {
  const { isDarkMode } = useTheme()
  const [notes, setNotes] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const categories = ['All', 'Web Development', 'Mobile Development', 'Digital Marketing', 'Graphic Design', 'Data Science', 'General']

  // Load notes from localStorage on component mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('studyNotes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('studyNotes', JSON.stringify(notes))
  }, [notes])

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General',
    tags: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const noteData = {
      id: editingNote ? editingNote.id : Date.now(),
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      createdAt: editingNote ? editingNote.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    if (editingNote) {
      setNotes(prev => prev.map(note => note.id === editingNote.id ? noteData : note))
    } else {
      setNotes(prev => [noteData, ...prev])
    }

    resetForm()
    setShowModal(false)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      category: 'General',
      tags: ''
    })
    setEditingNote(null)
  }

  const handleEdit = (note) => {
    setEditingNote(note)
    setFormData({
      title: note.title,
      content: note.content,
      category: note.category,
      tags: note.tags.join(', ')
    })
    setShowModal(true)
  }

  const handleDelete = (noteId) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(prev => prev.filter(note => note.id !== noteId))
    }
  }

  const filteredNotes = notes
    .filter(note => {
      const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = selectedCategory === 'All' || note.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.updatedAt) - new Date(a.updatedAt)
        case 'oldest':
          return new Date(a.updatedAt) - new Date(b.updatedAt)
        case 'alphabetical':
          return a.title.localeCompare(b.title)
        default:
          return 0
      }
    })

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getCategoryColor = (category) => {
    const colors = {
      'Web Development': '#6366f1',
      'Mobile Development': '#8b5cf6',
      'Digital Marketing': '#06b6d4',
      'Graphic Design': '#10b981',
      'Data Science': '#f59e0b',
      'General': '#6b7280'
    }
    return colors[category] || '#6b7280'
  }

  return (
    <>
      <Header />
      <div 
        className="min-vh-100"
        style={{
          background: isDarkMode 
            ? 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          paddingTop: '2rem',
          paddingBottom: '2rem'
        }}
      >
        <div className="container">
          {/* Header Section */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="text-center mb-4">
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
                    <i className="bi bi-journal-text me-2"></i>
                    Study Notes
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
                  My Notes
                </h1>
                
                <p 
                  className="lead mb-4"
                  style={{ 
                    color: isDarkMode ? '#a0a0a0' : '#4b5563',
                    maxWidth: '600px',
                    margin: '0 auto'
                  }}
                >
                  Organize your study materials, jot down important concepts, and keep track of your learning progress.
                </p>

                <Button
                  onClick={() => setShowModal(true)}
                  className="btn-lg rounded-pill px-5 py-3 fw-medium shadow-glow-hover"
                  style={{
                    background: isDarkMode 
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    border: 'none',
                    color: 'white',
                    boxShadow: isDarkMode 
                      ? '0 0 30px rgba(99, 102, 241, 0.3)'
                      : '0 0 30px rgba(59, 130, 246, 0.2)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Create New Note
                </Button>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="row mb-4">
            <div className="col-lg-8 col-md-6 mb-3">
              <div className="position-relative">
                <Form.Control
                  type="search"
                  placeholder="Search notes by title, content, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pe-5 rounded-pill"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                    border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                    color: isDarkMode ? '#e0e0e0' : '#1f2937',
                    backdropFilter: 'blur(5px)',
                    padding: '12px 20px'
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
            </div>
            
            <div className="col-lg-2 col-md-3 mb-3">
              <Dropdown>
                <Dropdown.Toggle 
                  className="w-100 rounded-pill"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                    border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                    color: isDarkMode ? '#e0e0e0' : '#1f2937'
                  }}
                >
                  <i className="bi bi-funnel me-2"></i>
                  {selectedCategory}
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {categories.map(category => (
                    <Dropdown.Item 
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      active={selectedCategory === category}
                    >
                      {category}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </div>
            
            <div className="col-lg-2 col-md-3 mb-3">
              <Dropdown>
                <Dropdown.Toggle 
                  className="w-100 rounded-pill"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                    border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                    color: isDarkMode ? '#e0e0e0' : '#1f2937'
                  }}
                >
                  <i className="bi bi-sort-down me-2"></i>
                  Sort
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => setSortBy('newest')} active={sortBy === 'newest'}>
                    Newest First
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('oldest')} active={sortBy === 'oldest'}>
                    Oldest First
                  </Dropdown.Item>
                  <Dropdown.Item onClick={() => setSortBy('alphabetical')} active={sortBy === 'alphabetical'}>
                    Alphabetical
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>

          {/* Notes Grid */}
          <div className="row g-4">
            {filteredNotes.length === 0 ? (
              <div className="col-12">
                <div 
                  className="text-center py-5 glass-effect rounded-4"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(30, 30, 30, 0.7)' 
                      : 'rgba(255, 255, 255, 0.7)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <i 
                    className="bi bi-journal-x display-1 mb-3"
                    style={{ color: isDarkMode ? '#6b7280' : '#9ca3af' }}
                  ></i>
                  <h4 style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}>
                    {searchTerm || selectedCategory !== 'All' ? 'No notes found' : 'No notes yet'}
                  </h4>
                  <p style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                    {searchTerm || selectedCategory !== 'All' 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Create your first note to get started with organizing your study materials'
                    }
                  </p>
                </div>
              </div>
            ) : (
              filteredNotes.map(note => (
                <div key={note.id} className="col-lg-4 col-md-6">
                  <Card 
                    className="h-100 glass-effect note-card"
                    style={{
                      background: isDarkMode 
                        ? 'rgba(30, 30, 30, 0.7)' 
                        : 'rgba(255, 255, 255, 0.7)',
                      border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                      backdropFilter: 'blur(10px)',
                      borderRadius: '16px',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer'
                    }}
                  >
                    <Card.Header 
                      className="border-0 d-flex justify-content-between align-items-start"
                      style={{ 
                        background: 'transparent',
                        padding: '1.5rem 1.5rem 0.5rem'
                      }}
                    >
                      <div className="flex-grow-1">
                        <Badge 
                          className="mb-2"
                          style={{
                            backgroundColor: getCategoryColor(note.category),
                            fontSize: '11px'
                          }}
                        >
                          {note.category}
                        </Badge>
                        <h5 
                          className="fw-bold mb-0"
                          style={{ 
                            color: isDarkMode ? '#e0e0e0' : '#1f2937',
                            lineHeight: '1.3'
                          }}
                        >
                          {note.title}
                        </h5>
                      </div>
                      <Dropdown>
                        <Dropdown.Toggle 
                          variant="link" 
                          className="p-0 border-0 shadow-none"
                          style={{ color: isDarkMode ? '#9ca3af' : '#6b7280' }}
                        >
                          <i className="bi bi-three-dots-vertical"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleEdit(note)}>
                            <i className="bi bi-pencil me-2"></i>
                            Edit
                          </Dropdown.Item>
                          <Dropdown.Item 
                            onClick={() => handleDelete(note.id)}
                            className="text-danger"
                          >
                            <i className="bi bi-trash me-2"></i>
                            Delete
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </Card.Header>
                    
                    <Card.Body style={{ padding: '0.5rem 1.5rem 1rem' }}>
                      <p 
                        className="mb-3"
                        style={{ 
                          color: isDarkMode ? '#a0a0a0' : '#6b7280',
                          lineHeight: '1.5',
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {note.content}
                      </p>
                      
                      {note.tags.length > 0 && (
                        <div className="mb-3">
                          {note.tags.map((tag, index) => (
                            <Badge 
                              key={index}
                              variant="outline-secondary"
                              className="me-1 mb-1"
                              style={{
                                backgroundColor: isDarkMode ? 'rgba(99, 102, 241, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                color: isDarkMode ? '#6366f1' : '#3b82f6',
                                border: `1px solid ${isDarkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`,
                                fontSize: '10px'
                              }}
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </Card.Body>
                    
                    <Card.Footer 
                      className="border-0"
                      style={{ 
                        background: 'transparent',
                        padding: '0 1.5rem 1.5rem'
                      }}
                    >
                      <small 
                        className="d-flex align-items-center"
                        style={{ color: isDarkMode ? '#6b7280' : '#9ca3af' }}
                      >
                        <i className="bi bi-clock me-2"></i>
                        {note.updatedAt !== note.createdAt ? 'Updated' : 'Created'} {formatDate(note.updatedAt)}
                      </small>
                    </Card.Footer>
                  </Card>
                </div>
              ))
            )}
          </div>

          {/* Statistics */}
          {notes.length > 0 && (
            <div className="row mt-5">
              <div className="col-12">
                <div 
                  className="glass-effect rounded-4 p-4"
                  style={{
                    background: isDarkMode 
                      ? 'rgba(30, 30, 30, 0.7)' 
                      : 'rgba(255, 255, 255, 0.7)',
                    border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <div className="row text-center">
                    <div className="col-md-3 col-6 mb-3">
                      <h3 
                        className="fw-bold mb-1"
                        style={{ color: isDarkMode ? '#6366f1' : '#3b82f6' }}
                      >
                        {notes.length}
                      </h3>
                      <small style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                        Total Notes
                      </small>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                      <h3 
                        className="fw-bold mb-1"
                        style={{ color: isDarkMode ? '#8b5cf6' : '#8b5cf6' }}
                      >
                        {new Set(notes.map(note => note.category)).size}
                      </h3>
                      <small style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                        Categories
                      </small>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                      <h3 
                        className="fw-bold mb-1"
                        style={{ color: isDarkMode ? '#06b6d4' : '#06b6d4' }}
                      >
                        {notes.reduce((acc, note) => acc + note.tags.length, 0)}
                      </h3>
                      <small style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                        Total Tags
                      </small>
                    </div>
                    <div className="col-md-3 col-6 mb-3">
                      <h3 
                        className="fw-bold mb-1"
                        style={{ color: isDarkMode ? '#10b981' : '#10b981' }}
                      >
                        {Math.round(notes.reduce((acc, note) => acc + note.content.length, 0) / notes.length) || 0}
                      </h3>
                      <small style={{ color: isDarkMode ? '#a0a0a0' : '#6b7280' }}>
                        Avg. Length
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Note Modal */}
      <Modal 
        show={showModal} 
        onHide={() => {
          setShowModal(false)
          resetForm()
        }} 
        size="lg" 
        centered
      >
        <div
          style={{
            background: isDarkMode 
              ? 'rgba(30, 30, 30, 0.95)' 
              : 'rgba(255, 255, 255, 0.95)',
            border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}`,
            backdropFilter: 'blur(20px)',
            borderRadius: '20px'
          }}
        >
          <Modal.Header 
            closeButton
            className="border-0"
            style={{
              background: isDarkMode 
                ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              borderRadius: '20px 20px 0 0',
              color: 'white'
            }}
          >
            <Modal.Title className="d-flex align-items-center">
              <div 
                className="me-3 d-flex align-items-center justify-content-center"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <i className={`bi bi-${editingNote ? 'pencil' : 'plus-circle'}`}></i>
              </div>
              <div>
                <div className="fw-bold">{editingNote ? 'Edit Note' : 'Create New Note'}</div>
                <small className="opacity-75">Organize your study materials</small>
              </div>
            </Modal.Title>
          </Modal.Header>
          
          <Modal.Body style={{ padding: '2rem' }}>
            <Form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-8 mb-3">
                  <Form.Group>
                    <Form.Label 
                      className="fw-medium mb-2"
                      style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                    >
                      <i className="bi bi-card-heading me-2"></i>
                      Note Title
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="Enter a descriptive title for your note..."
                      required
                      className="rounded-3"
                      style={{
                        backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        color: isDarkMode ? '#e0e0e0' : '#1f2937',
                        padding: '12px 16px'
                      }}
                    />
                  </Form.Group>
                </div>
                
                <div className="col-md-4 mb-3">
                  <Form.Group>
                    <Form.Label 
                      className="fw-medium mb-2"
                      style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                    >
                      <i className="bi bi-tag me-2"></i>
                      Category
                    </Form.Label>
                    <Form.Select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="rounded-3"
                      style={{
                        backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                        border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                        color: isDarkMode ? '#e0e0e0' : '#1f2937',
                        padding: '12px 16px'
                      }}
                    >
                      {categories.slice(1).map(category => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </div>
              </div>
              
              <Form.Group className="mb-3">
                <Form.Label 
                  className="fw-medium mb-2"
                  style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                >
                  <i className="bi bi-journal-text me-2"></i>
                  Note Content
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={8}
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  placeholder="Write your notes here... You can include key concepts, explanations, code snippets, or any study material."
                  required
                  className="rounded-3"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                    border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                    color: isDarkMode ? '#e0e0e0' : '#1f2937',
                    padding: '16px',
                    resize: 'vertical',
                    minHeight: '200px'
                  }}
                />
              </Form.Group>
              
              <Form.Group className="mb-4">
                <Form.Label 
                  className="fw-medium mb-2"
                  style={{ color: isDarkMode ? '#e0e0e0' : '#1f2937' }}
                >
                  <i className="bi bi-tags me-2"></i>
                  Tags (Optional)
                </Form.Label>
                <Form.Control
                  type="text"
                  name="tags"
                  value={formData.tags}
                  onChange={handleInputChange}
                  placeholder="Enter tags separated by commas (e.g., javascript, functions, arrays)"
                  className="rounded-3"
                  style={{
                    backgroundColor: isDarkMode ? 'rgba(55, 65, 81, 0.5)' : 'rgba(243, 244, 246, 0.8)',
                    border: `1px solid ${isDarkMode ? '#4b5563' : '#d1d5db'}`,
                    color: isDarkMode ? '#e0e0e0' : '#1f2937',
                    padding: '12px 16px'
                  }}
                />
                <Form.Text style={{ color: isDarkMode ? '#9ca3af' : '#6b7280' }}>
                  Tags help you organize and search your notes more effectively
                </Form.Text>
              </Form.Group>
              
              <div className="d-flex gap-3 justify-content-end">
                <Button
                  variant="outline-secondary"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className="rounded-pill px-4"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="rounded-pill px-4"
                  style={{
                    background: isDarkMode 
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    border: 'none',
                    color: 'white'
                  }}
                >
                  <i className={`bi bi-${editingNote ? 'check-circle' : 'plus-circle'} me-2`}></i>
                  {editingNote ? 'Update Note' : 'Create Note'}
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </div>
      </Modal>

      <Footer />
      
      <style jsx>{`
        .note-card:hover {
          transform: translateY(-5px);
          box-shadow: ${isDarkMode 
            ? '0 20px 40px rgba(0, 0, 0, 0.4)' 
            : '0 20px 40px rgba(0, 0, 0, 0.15)'};
        }
        
        .btn:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </>
  )
}

export default Notes