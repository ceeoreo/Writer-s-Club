import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import About from './components/About'
import TryItOut from './components/TryItOut'
import Home from './components/Home'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} ></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/tryitout' element={<TryItOut />}></Route>
      </Routes>
    </>
  )
}

export default App
