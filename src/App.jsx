import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import ThemeToggle from './components/common/ThemeToggle'
import Home from './components/pages/Home'
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/style.scss'
import './styles/darkmode.scss'
import Courses from './components/pages/Courses'
import Detail from './components/pages/Detail'
import Login from './components/pages/Login'
import Register from './components/pages/Register'
import Notes from './components/pages/Notes'
import About from './components/pages/About'
import SmartLearning from './components/pages/SmartLearning'

function App() {

	return (
		<ThemeProvider>
			<ThemeToggle />
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<Home/>}/>
					<Route path='/courses' element={<Courses/>}/>
					<Route path='/smart-learning' element={<SmartLearning/>}/>
					<Route path='/detail' element={<Detail/>}/>
					<Route path='/login' element={<Login/>}/>
					<Route path='/register' element={<Register/>}/>
					<Route path='/notes' element={<Notes/>}/>
					<Route path='/about' element={<About/>}/>
				</Routes>
			</BrowserRouter>			
		</ThemeProvider>
	)
}

export default App