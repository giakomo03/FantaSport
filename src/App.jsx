import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import TopBar from './components/TopBar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Calcio from './pages/Calcio.jsx'
import HomeLega from './pages/HomeLega.jsx'
import F1 from './pages/F1.jsx'

function App() {
  

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar />
      <main className="flex-1 bg-gray-100">
        <Home />      
      </main>
      <Footer />
    </div>
  )
}

export default App
