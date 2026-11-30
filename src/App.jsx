// Decides which page to show for each address
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Githubstatus from './components/Githubstatus'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Status from './pages/Status'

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
        </Routes>
      </main>

      <Footer />

      {/* GitHub status box */}
      <Githubstatus />
    </>
  )
}

export default App