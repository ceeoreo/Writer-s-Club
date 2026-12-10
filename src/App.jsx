import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import About from './components/pages/About'
import Books from './components/pages/Books'
import Home from './components/pages/Home'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} ></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/find-books' element={<Books />}></Route>
      </Routes>
    </>
  )
}

export default App
