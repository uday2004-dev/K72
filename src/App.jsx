import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Agence from './Pages/Agence'
import Projects from './Pages/Projects'
// import Video from './Components/Home/Video'

const App = () => {
  return (
<>
<div className='text-white'>
  {/* <Link to="/">Home</Link>
  <Link to="/agence">Agence</Link>
  <Link to="/projects">Projects</Link> */}
  <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/agence' element={<Agence/>}/>
    <Route path='/projects' element={<Projects/>}/>
  </Routes>
  {/* <Video/> */}
</div>

</>
  )
}

export default App
