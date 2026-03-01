import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import ThemeToggle from './components/ThemeToggle'
import Home from './components/Home'
import Footer from './components/Footer'
import {ThemeProvider} from './ThemeContext'
function App() {

  return (
 <ThemeProvider>
      <Navbar/>
      <ThemeToggle/>
      <Home/>
      <Footer/>
 </ThemeProvider>

    


    
  )
}

export default App
