import React from 'react'
import "./app.scss"
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import MacWindows from './components/Windows/MacWindows'
import Github from './components/Github/github'
import project from './components/Github/githubjson'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Github projectData={project}/>
      <Footer/>
    </div>
  )
}

export default App