import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomeScreen from './components/HomeScreen'
import bgCover from './assets/background.jpg';
import { Aboutscreen } from './components/pages/AboutScreen';
import { Header } from './components/Header'; 
import MyCoreSkills from './components/pages/MyCoreSkills';
import LetsConnect from './components/pages/LetsConnect';
function App() {

  return (
    <BrowserRouter>
    <div className="top-hero-wrapper"
      style={{
        backgroundImage: `url(${bgCover})`,
        backgroundSize: 'cover',
        backgroundPosition: 'left top',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        minHeight: '100vh',
        width: '100%',
      }}
    >
      <Header />
      
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/aboutScreen" element={<Aboutscreen />} />
          <Route path="/myCoreSkills" element={<MyCoreSkills />} />
          <Route path="/projectScreen" element={<HomeScreen />} />
          <Route path="/experienceScreen" element={<HomeScreen />} />
          <Route path="/testimonials" element={<HomeScreen />} />
          <Route path="/letsConnect" element={<LetsConnect />} />
        </Routes>
      
    </div>
    </BrowserRouter>
  )
}

export default App
