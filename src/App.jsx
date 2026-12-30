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
    <div className="flex min-h-screen flex-col gap-10">
        <div>
        <TopBar />
        <main className="flex-1 bg-gray-100">
          <Home />      
        </main>
        <Footer />
      </div>
        <div>
        <TopBar />
        <main className="flex-1 bg-gray-100">
          <Calcio/>      
        </main>
        <Footer />
      </div>
        <div>
        <TopBar />
        <main className="flex-1 bg-gray-100">
          <F1/>      
        </main>
        <Footer />
      </div>
        <div>
        <TopBar />
        <main className="flex-1 bg-gray-100">
          <HomeLega />      
        </main>
        <Footer />
      </div>
    </div>

  )
}

export default App
