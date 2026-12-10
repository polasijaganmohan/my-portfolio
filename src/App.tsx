import './App.css'
import { AboutSkillsJourney } from './components/AboutSkillsJourney'
import { ExperienceContact } from './components/ExperienceContact'
import { FeaturedProjects } from './components/FeaturedProjects'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import bgCover from './assets/background.jpg';

function App() {

  return (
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
        <Hero />
        <AboutSkillsJourney />
        <FeaturedProjects />
        <ExperienceContact />
      </div>
  )
}

export default App
