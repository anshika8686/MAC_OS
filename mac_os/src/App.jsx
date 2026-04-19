import React from 'react'
import "./app.scss"
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import project from './components/Windows/Github/githubjson'
import Notes from './components/Windows/Notes/Notes'
import Github from './components/Windows/Github/github'
import Pdfviewer from './components/Windows/Pdfviewer/Pdfviewer'
import Spotify from './components/Windows/Spotify/Spotify'
import Calender from './components/Windows/Calender/Calender'
import Cli from './components/Windows/Cli/Cli'



const App = () => {
  return (
    <div>
      <Navbar/>
      <Github projectData={project}/>
      <Notes/>
      <Pdfviewer/>
      <Spotify/>
      <Cli/>
      {/* <Calender/> */}
     
      <Footer/>
    </div>
  )
}

export default App