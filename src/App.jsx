import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Hollywood from './components/Hollywood'
import Bollywood from './components/Bollywood'
import Home from './components/Home'
import Fitness from './components/Fitness'
import Technology from './components/Technology'
import Food from './components/Food'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div>
      <BrowserRouter>

      <Navbar/>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bollywood" element={<Bollywood />} />
          <Route path="/hollywood" element={<Hollywood />} />
          <Route path="/fitness" element={<Fitness />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/food" element={<Food />} />



        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
