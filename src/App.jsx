import './App.css'
import React, { createElement, useEffect } from 'react'
import Footer from './Component/Footer/Footer.jsx'
// import Nav from './Component/Navbar/Nav.jsx'
import { Routes, Route } from 'react-router-dom'
import Home from './Component/Pages/Home/Home.jsx'
import Service from './Component/Pages/Service/Service.jsx'
// import About from './Component/Pages/About/About.jsx'
import About from './Component/Pages/About/About.jsx'
import Login from './Component/Pages/Login/Login.jsx'

function App() {
  useEffect(()=>{
    // const script = createElement("script");
    // script.src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    // document.body.appendChild(script)
  })
  return (
    <>
      {/* <Nav /> */} 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path='/about' element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </> 
  )
}

export default App