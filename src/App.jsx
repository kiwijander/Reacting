// Decides which page to show for each address
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Githubstatus from './components/Githubstatus'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Status from './pages/Status'
import Register from './pages/Register'
import Login from './pages/Login'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/status" element={<Status />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      <Footer />

      {/* GitHub status box */}
      <Githubstatus />
    </>
  )
}

export default App