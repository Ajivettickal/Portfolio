import { Routes,Route } from 'react-router-dom'
import Home from './Components/Pages/Home'
import About from './Components/Pages/About'


import React from 'react'
import Contact from './Components/Pages/Contact'
import Projects from './Components/Pages/Projects'

const App = () => {
  return (
    
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path='/about' element={<About/>} />
     <Route path='/contact' element={<Contact/>} />
     <Route path='/projects' element={<Projects/>} />
    </Routes>
     
    
  )
}

export default App

