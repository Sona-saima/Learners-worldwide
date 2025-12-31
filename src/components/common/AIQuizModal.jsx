import React, { useState, useEffect } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { Modal, Button, Card, Form, Alert } from 'react-bootstrap'

const AIQuizModal = ({ show, onHide, category }) => {
  const { isDarkMode } = useTheme()
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(false)

  // Sample quiz data - In real implementation, this would come from an AI API
  const quizData = {
    'Web Development': [
      {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
        correct: 0
      },
      {
        question: "Which CSS property is used to change the text color?",
        options: ["font-color", "text-color", "color", "foreground-color"],
        correct: 2
      },
      {
        question: "What is the correct way to create a function in JavaScript?",
        options: ["function myFunction() {}", "create myFunction() {}", "function = myFunction() {}", "def myFunction() {}"],
        correct: 0
      },
      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
      },
      {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        correct: 2
      },
      {
        question: "Which JavaScript method is used to add an element to the end of an array?",
        options: ["push()", "add()", "append()", "insert()"],
        correct: 0
      },
      {
        question: "What is the correct HTML element for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        correct: 2
      },
      {
        question: "Which CSS property controls the text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        correct: 2
      },
      {
        question: "What is the correct way to write a JavaScript array?",
        options: ["var colors = 'red', 'green', 'blue'", "var colors = (1:'red', 2:'green', 3:'blue')", "var colors = ['red', 'green', 'blue']", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"],
        correct: 2
      },
      {
        question: "Which HTML attribute specifies an alternate text for an image?",
        options: ["title", "alt", "src", "longdesc"],
        correct: 1
      }
    ],
    'Mobile Development': [
      {
        question: "Which programming language is primarily used for iOS development?",
        options: ["Java", "Swift", "Kotlin", "C#"],
        correct: 1
      },
      {
        question: "What is the official IDE for Android development?",
        options: ["Eclipse", "Visual Studio", "Android Studio", "IntelliJ IDEA"],
        correct: 2
      },
      {
        question: "Which framework allows you to build mobile apps using JavaScript?",
        options: ["React Native", "Flutter", "Xamarin", "Ionic"],
        correct: 0
      },
      {
        question: "What does APK stand for in Android development?",
        options: ["Android Package Kit", "Application Package Kit", "Android Program Kit", "Application Program Kit"],
        correct: 0
      },
      {
        question: "Which company developed Flutter?",
        options: ["Facebook", "Microsoft", "Google", "Apple"],
        correct: 2
      },
      {
        question: "What is the main programming language for Android development?",
        options: ["Swift", "Objective-C", "Java/Kotlin", "C++"],
        correct: 2
      },
      {
        question: "Which file format is used for iOS app distribution?",
        options: [".apk", ".ipa", ".exe", ".dmg"],
        correct: 1
      },
      {
        question: "What is the minimum iOS version supported by the latest Xcode?",
        options: ["iOS 12", "iOS 13", "iOS 14", "iOS 15"],
        correct: 3
      },
      {
        question: "Which database is commonly used in mobile app development?",
        options: ["MySQL", "SQLite", "PostgreSQL", "Oracle"],
        correct: 1
      },
      {
        question: "What does SDK stand for?",
        options: ["Software Development Kit", "System Development Kit", "Software Design Kit", "System Design Kit"],
        correct: 0
      }
    ],
    'Digital Marketing': [
      {
        question: "What does SEO stand for?",
        options: ["Search Engine Optimization", "Social Engine Optimization", "Search Engine Operation", "Social Engine Operation"],
        correct: 0
      },
      {
        question: "Which platform is best for B2B marketing?",
        options: ["Instagram", "TikTok", "LinkedIn", "Snapchat"],
        correct: 2
      },
      {
        question: "What is the ideal length for a Facebook post?",
        options: ["100-150 characters", "40-80 characters", "200-300 characters", "500+ characters"],
        correct: 1
      },
      {
        question: "What does CPC stand for in digital advertising?",
        options: ["Cost Per Click", "Cost Per Customer", "Click Per Cost", "Customer Per Click"],
        correct: 0
      },
      {
        question: "Which metric measures the percentage of email recipients who clicked on a link?",
        options: ["Open Rate", "Click-Through Rate", "Bounce Rate", "Conversion Rate"],
        correct: 1
      },
      {
        question: "What is the recommended image size for Instagram posts?",
        options: ["1080x1080", "1200x630", "1920x1080", "800x600"],
        correct: 0
      },
      {
        question: "Which Google tool is used for keyword research?",
        options: ["Google Analytics", "Google Ads", "Google Keyword Planner", "Google Search Console"],
        correct: 2
      },
      {
        question: "What does CTR stand for?",
        options: ["Click-Through Rate", "Cost-Through Rate", "Customer-Through Rate", "Click-Time Rate"],
        correct: 0
      },
      {
        question: "Which social media platform has the highest engagement rate?",
        options: ["Facebook", "Instagram", "Twitter", "LinkedIn"],
        correct: 1
      },
      {
        question: "What is the best time to post on LinkedIn?",
        options: ["Early morning", "Lunch time", "Business hours", "Late evening"],
        correct: 2
      }
    ],
    'Graphic Design': [
      {
        question: "What does RGB stand for in color theory?",
        options: ["Red Green Blue", "Really Good Blue", "Red Gray Black", "Right Green Bottom"],
        correct: 0
      },
      {
        question: "Which Adobe software is primarily used for vector graphics?",
        options: ["Photoshop", "Illustrator", "InDesign", "After Effects"],
        correct: 1
      },
      {
        question: "What is the standard resolution for print design?",
        options: ["72 DPI", "150 DPI", "300 DPI", "600 DPI"],
        correct: 2
      },
      {
        question: "Which color model is used for printing?",
        options: ["RGB", "CMYK", "HSB", "LAB"],
        correct: 1
      },
      {
        question: "What is the golden ratio in design?",
        options: ["1:1", "1:1.618", "1:2", "1:3"],
        correct: 1
      },
      {
        question: "Which file format is best for logos?",
        options: ["JPEG", "PNG", "SVG", "GIF"],
        correct: 2
      },
      {
        question: "What is kerning in typography?",
        options: ["Line spacing", "Letter spacing", "Word spacing", "Paragraph spacing"],
        correct: 1
      },
      {
        question: "Which principle of design creates visual stability?",
        options: ["Contrast", "Balance", "Emphasis", "Movement"],
        correct: 1
      },
      {
        question: "What does DPI stand for?",
        options: ["Dots Per Inch", "Design Per Inch", "Digital Per Inch", "Display Per Inch"],
        correct: 0
      },
      {
        question: "Which color scheme uses colors opposite on the color wheel?",
        options: ["Monochromatic", "Analogous", "Complementary", "Triadic"],
        correct: 2
      }
    ]
  }

  useEffect(() => {
    if (show && category) {
      generateQuiz()
    }
  }, [show, category])

  const generateQuiz = () => {
    setLoading(true)
    // Simulate AI generation delay
    setTimeout(() => {
      const categoryQuestions = quizData[category] || []
      setQuestions(categoryQuestions)
      setCurrentQuestion(0)
      setSelectedAnswers({})
      setShowResults(false)
      setScore(0)
      setLoading(false)
    }, 1500)
  }

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateScore()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correctAnswers = 0
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correctAnswers++
      }
    })
    setScore(correctAnswers)
    setShowResults(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResults(false)
    setScore(0)
  }

  return (
    <Modal 
      show={show} 
      onHide={onHide} 
      size="lg" 
      centered
      contentClassName="glass-effect"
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
              <i className="bi bi-lightning-charge-fill"></i>
            </div>
            <div>
              <div className="fw-bold">AI Quiz Generator</div>
              <small className="opacity-75">{category}</small>
            </div>
          </Modal.Title>
        </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Generating quiz...</span>
            </div>
            <p className="mt-3">AI is generating your personalized quiz...</p>
          </div>
        ) : showResults ? (
          <div className="text-center">
            <Alert variant={score >= 7 ? 'success' : score >= 5 ? 'warning' : 'danger'}>
              <h4>Quiz Complete!</h4>
              <p>Your Score: {score}/{questions.length}</p>
              <p>
                {score >= 8 ? 'Excellent! You have a strong understanding.' :
                 score >= 6 ? 'Good job! Keep learning to improve.' :
                 'Keep studying! Practice makes perfect.'}
              </p>
            </Alert>
            <div className="d-flex gap-2 justify-content-center">
              <Button variant="primary" onClick={resetQuiz}>
                Retake Quiz
              </Button>
              <Button variant="secondary" onClick={onHide}>
                Close
              </Button>
            </div>
          </div>
        ) : questions.length > 0 ? (
          <div>
            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center">
                <span className="badge bg-primary">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <div className="progress" style={{ width: '200px' }}>
                  <div 
                    className="progress-bar" 
                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <Card>
              <Card.Body>
                <h5 className="mb-4">{questions[currentQuestion]?.question}</h5>
                <Form>
                  {questions[currentQuestion]?.options.map((option, index) => (
                    <Form.Check
                      key={index}
                      type="radio"
                      id={`option-${index}`}
                      name={`question-${currentQuestion}`}
                      label={option}
                      checked={selectedAnswers[currentQuestion] === index}
                      onChange={() => handleAnswerSelect(currentQuestion, index)}
                      className="mb-2"
                    />
                  ))}
                </Form>
              </Card.Body>
            </Card>
            
            <div className="d-flex justify-content-between mt-3">
              <Button 
                variant="outline-secondary" 
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                Previous
              </Button>
              <Button 
                variant="primary" 
                onClick={handleNext}
                disabled={selectedAnswers[currentQuestion] === undefined}
              >
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-4">
            <p>No questions available for this category.</p>
          </div>
        )}
      </Modal.Body>
      </div>
    </Modal>
  )
}

export default AIQuizModal