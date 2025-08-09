import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Team from './components/Team'
import Contact from './components/Contact'


const App = () => {
  return (
    <div className='w-full overflow-hidden scroll-smooth  ' >      
      <Header/>
      <About/>
      <Projects/>
      <Testimonials/>
      <Team/>
      <FAQ/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
