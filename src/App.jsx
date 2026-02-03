import React, { useState } from 'react'
import Dock from './components/Dock'
import "./app.scss"
import Nav from './components/Nav'
import Github from './components/windows/Github'
import Note from './components/windows/Note'
import Resume from './components/windows/Resume'
import Cli from './components/windows/Cli'
import Spotify from './components/windows/Spotify'


const App = () => {
  const [window ,setWindow] =  useState({
    github : false,
    note : false,
    resume : false,
    spotify : false,
    cli : false
  })
  return (
    <main>
      <Nav/>
      <Dock window = {window} setWindow = {setWindow}/>
      {window.github && <Github windowName = 'github' setWindow = {setWindow}/> }
      {window.note && <Note   windowName = 'note' setWindow = {setWindow}/>}
      {window.resume && <Resume windowName = 'resume' setWindow = {setWindow}/>}
      {window.spotify && <Spotify windowName = 'spotify' setWindow = {setWindow}/> }
      {window.cli && <Cli windowName = 'cli' setWindow = {setWindow}/>}

    </main>
  )
}

export default App
