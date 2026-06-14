import { Routes, Route, useLocation } from 'react-router-dom'
import Footer from './Component/Footer/Footer.jsx'
import Home from './Component/Pages/Home/Home.jsx'
import Service from './Component/Pages/Service/Service.jsx'
import About from './Component/Pages/About/About.jsx'
import Login from './Component/Pages/Login/Login.jsx'

function App() {

  const location = useLocation();

  const isMobile = window.innerWidth <= 768;

  const hideFooter = location.pathname === "/login" && isMobile;

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  )
}

export default App;