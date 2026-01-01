import React, { useState, useRef, useEffect } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { Card, Form, Button, Badge } from 'react-bootstrap'

const AIChatbot = ({ show, onHide }) => {
  const { isDarkMode } = useTheme()
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI Doubt Solver. Ask me anything about programming, web development, mobile development, digital marketing, or graphic design!",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  
  const getAIResponse = (userMessage) => {
    const message = userMessage.toLowerCase()
    
    
    if (message.includes('javascript') || message.includes('js')) {
      return "JavaScript is a versatile programming language used for web development. It can run in browsers and servers (Node.js). Would you like to know about specific JavaScript concepts like functions, arrays, or DOM manipulation?"
    }
    
    if (message.includes('react')) {
      return "React is a popular JavaScript library for building user interfaces. It uses components and a virtual DOM for efficient rendering. Are you looking for help with React hooks, state management, or component lifecycle?"
    }
    
    if (message.includes('html')) {
      return "HTML (HyperText Markup Language) is the standard markup language for web pages. It uses tags to structure content. Common tags include <div>, <p>, <h1>-<h6>, <a>, and <img>. What specific HTML topic would you like help with?"
    }
    
    if (message.includes('css')) {
      return "CSS (Cascading Style Sheets) is used to style HTML elements. It controls layout, colors, fonts, and responsive design. Key concepts include selectors, properties, flexbox, and grid. What CSS topic interests you?"
    }
    
    if (message.includes('python')) {
      return "Python is a high-level programming language known for its simplicity and readability. It's great for web development, data science, AI, and automation. Would you like help with Python syntax, libraries, or specific concepts?"
    }
    
    
    if (message.includes('android') || message.includes('mobile')) {
      return "Android development primarily uses Java or Kotlin with Android Studio. Key concepts include Activities, Fragments, Intents, and the Android lifecycle. Are you working on a specific Android feature?"
    }
    
    if (message.includes('ios') || message.includes('swift')) {
      return "iOS development uses Swift or Objective-C with Xcode. Important concepts include View Controllers, Storyboards, Auto Layout, and the iOS app lifecycle. What iOS topic would you like to explore?"
    }
    
    
    if (message.includes('seo') || message.includes('marketing')) {
      return "SEO (Search Engine Optimization) helps websites rank higher in search results. Key factors include keyword research, quality content, backlinks, and technical SEO. What aspect of digital marketing interests you?"
    }
    
    if (message.includes('social media')) {
      return "Social media marketing involves creating engaging content for platforms like Facebook, Instagram, Twitter, and LinkedIn. Each platform has unique best practices for content, timing, and audience engagement. Which platform are you focusing on?"
    }
    
    // Design
    if (message.includes('design') || message.includes('ui') || message.includes('ux')) {
      return "UI/UX design focuses on creating user-friendly interfaces and experiences. Key principles include usability, accessibility, visual hierarchy, and user research. Are you working on wireframes, prototypes, or visual design?"
    }
    
    
    if (message.includes('algorithm') || message.includes('data structure')) {
      return "Algorithms and data structures are fundamental to programming. Common data structures include arrays, linked lists, stacks, queues, trees, and graphs. Popular algorithms include sorting, searching, and graph traversal. What specific topic would you like to explore?"
    }
    
    if (message.includes('database') || message.includes('sql')) {
      return "Databases store and organize data. SQL is used to query relational databases. Key concepts include tables, relationships, joins, indexes, and normalization. Are you working with a specific database system?"
    }
    
   
    if (message.includes('error') || message.includes('bug') || message.includes('debug')) {
      return "Debugging is an essential skill! Common approaches include: 1) Read error messages carefully, 2) Use console.log or debugger tools, 3) Check syntax and logic, 4) Search for similar issues online. What specific error are you encountering?"
    }
    
    
    const defaultResponses = [
      "That's an interesting question! Could you provide more details so I can give you a more specific answer?",
      "I'd be happy to help! Can you elaborate on what you're trying to achieve or what specific problem you're facing?",
      "Great question! To give you the best answer, could you share more context about your project or learning goals?",
      "I'm here to help with programming, web development, mobile development, digital marketing, and design questions. What would you like to know more about?"
    ]
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsTyping(true)

    
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: getAIResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 2000) 
  }

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hi! I'm your AI Doubt Solver. Ask me anything about programming, web development, mobile development, digital marketing, or graphic design!",
        sender: 'bot',
        timestamp: new Date()
      }
    ])
  }

  if (!show) return null

  return (
    <div 
      className="position-fixed bottom-0 end-0 m-2 m-md-4"
      style={{ 
        width: 'clamp(300px, 90vw, 400px)', 
        height: 'clamp(400px, 80vh, 600px)', 
        zIndex: 1050,
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
      }}
    >
      <Card 
        className="h-100 glass-effect"
        style={{
          background: 'rgba(30, 30, 30, 0.95)',
          border: '1px solid #374151',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px'
        }}
      >
        <Card.Header 
          className="text-white d-flex justify-content-between align-items-center border-0"
          style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            borderRadius: '20px 20px 0 0',
            padding: 'clamp(0.75rem, 2vw, 1rem)'
          }}
        >
          <div className="d-flex align-items-center flex-grow-1">
            <div 
              className="me-2 me-md-3 d-flex align-items-center justify-content-center"
              style={{
                width: 'clamp(30px, 8vw, 40px)',
                height: 'clamp(30px, 8vw, 40px)',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <i className="bi bi-robot" style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}></i>
            </div>
            <div className="flex-grow-1 min-width-0">
              <span className="fw-bold d-block" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>AI Doubt Solver</span>
              <small className="opacity-75 d-none d-sm-block" style={{ fontSize: 'clamp(0.7rem, 2vw, 0.8rem)' }}>Always here to help</small>
            </div>
            <Badge 
              className="ms-2 animate-glow d-none d-md-flex align-items-center"
              style={{
                background: '#10b981',
                border: 'none',
                fontSize: '0.7rem'
              }}
            >
              <i className="bi bi-circle-fill me-1" style={{ fontSize: '6px' }}></i>
              Online
            </Badge>
          </div>
          <div className="d-flex gap-1 gap-md-2">
            <Button 
              variant="outline-light" 
              size="sm" 
              onClick={clearChat}
              className="rounded-circle d-none d-sm-flex align-items-center justify-content-center"
              title="Clear Chat"
              style={{
                width: 'clamp(28px, 7vw, 35px)',
                height: 'clamp(28px, 7vw, 35px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                fontSize: 'clamp(0.7rem, 2vw, 0.8rem)'
              }}
            >
              <i className="bi bi-arrow-clockwise"></i>
            </Button>
            <Button 
              variant="outline-light" 
              size="sm" 
              onClick={onHide}
              title="Close Chat"
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: 'clamp(28px, 7vw, 35px)',
                height: 'clamp(28px, 7vw, 35px)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                background: 'rgba(255, 255, 255, 0.1)',
                fontSize: 'clamp(0.7rem, 2vw, 0.8rem)'
              }}
            >
              <i className="bi bi-x-lg"></i>
            </Button>
          </div>
        </Card.Header>
        
        <Card.Body 
          className="p-0 d-flex flex-column"
          style={{ height: 'calc(100% - 120px)' }}
        >
          <div 
            className="flex-grow-1 p-2 p-md-3 overflow-auto"
            style={{ maxHeight: '100%' }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`mb-3 d-flex ${message.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div
                  className={`p-2 p-md-3 rounded-3 ${
                    message.sender === 'user'
                      ? 'text-white'
                      : 'text-white border'
                  }`}
                  style={{ 
                    maxWidth: '85%',
                    background: message.sender === 'user'
                      ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                      : 'rgba(55, 65, 81, 0.8)',
                    border: message.sender === 'bot' ? '1px solid #4b5563' : 'none',
                    fontSize: 'clamp(0.8rem, 2.2vw, 0.9rem)',
                    lineHeight: '1.4'
                  }}
                >
                  <div>{message.text}</div>
                  <div 
                    className="text-end mt-1 opacity-75"
                    style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.7rem)' }}
                  >
                    {message.timestamp.toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="mb-3 d-flex justify-content-start">
                <div 
                  className="p-2 p-md-3 rounded-3 border"
                  style={{
                    background: 'rgba(55, 65, 81, 0.8)',
                    border: '1px solid #4b5563',
                    color: 'white'
                  }}
                >
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <small className="opacity-75" style={{ fontSize: 'clamp(0.6rem, 1.8vw, 0.7rem)' }}>AI is typing...</small>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </Card.Body>
        
        <Card.Footer 
          className="p-2 p-md-3 border-0"
          style={{ background: 'rgba(55, 65, 81, 0.3)' }}
        >
          <Form onSubmit={handleSendMessage}>
            <div className="d-flex gap-2">
              <Form.Control
                type="text"
                placeholder="Ask me anything..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={isTyping}
                className="rounded-pill"
                style={{
                  backgroundColor: 'rgba(55, 65, 81, 0.8)',
                  border: '1px solid #4b5563',
                  color: '#e0e0e0',
                  fontSize: 'clamp(0.8rem, 2.2vw, 0.9rem)',
                  padding: 'clamp(8px, 2vw, 12px) clamp(12px, 3vw, 16px)'
                }}
              />
              <Button 
                type="submit" 
                disabled={!inputMessage.trim() || isTyping}
                className="rounded-circle d-flex align-items-center justify-content-center"
                style={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  border: 'none',
                  color: 'white',
                  width: 'clamp(35px, 9vw, 45px)',
                  height: 'clamp(35px, 9vw, 45px)',
                  fontSize: 'clamp(0.8rem, 2.2vw, 1rem)'
                }}
              >
                <i className="bi bi-send"></i>
              </Button>
            </div>
          </Form>
        </Card.Footer>
      </Card>
      
      <style jsx>{`
        .typing-indicator {
          display: flex;
          gap: 2px;
          margin-bottom: 5px;
        }
        
        .typing-indicator span {
          height: 6px;
          width: 6px;
          background-color: #9ca3af;
          border-radius: 50%;
          display: inline-block;
          animation: typing 1.4s infinite ease-in-out;
        }
        
        .typing-indicator span:nth-child(1) {
          animation-delay: -0.32s;
        }
        
        .typing-indicator span:nth-child(2) {
          animation-delay: -0.16s;
        }
        
        @keyframes typing {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @media (max-width: 576px) {
          .typing-indicator span {
            height: 5px;
            width: 5px;
          }
        }
      `}</style>
    </div>
  )
}

export default AIChatbot