
import './App.css'
import Header from './components/lyaout/Header'
import Footer from './components/lyaout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Business from './components/sections/Business'
import Sustainability from './components/sections/Sustainability'
import Projects from './components/sections/Projects'
import Recruit from './components/sections/Recruit'
import News from './components/sections/News'

function App() {

  return (
    <>
      <Header/>
      <main>
        <Hero/>
        <About/>
        <Business/>
        <Sustainability/>
        <Projects/>
        <Recruit/>
        <News/>
      </main>
      <Footer/>
    </>
  )
}

export default App