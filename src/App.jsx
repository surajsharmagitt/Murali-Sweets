import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrandStory from './components/BrandStory'
import Menu from './components/Menu'
import Quality from './components/Quality'
import Social from './components/Social'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Footer from './components/Footer'

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-sweet-pattern">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main>
        <Hero />
        <BrandStory />
        <Menu searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <Quality />
        <Social />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
