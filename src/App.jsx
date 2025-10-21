import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import PostDetail from './components/PostDetail'
import Footer from './components/Footer'
import DestinationList from './pages/DestinationPage'
import About from './pages/AboutPage'
import Contact from './pages/ContactPage'


function App() {

  return (
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/post/:slug" element={<PostDetail />} />
        <Route path="/destinations" element={<DestinationList />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
