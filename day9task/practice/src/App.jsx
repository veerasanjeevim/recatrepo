import React from 'react'
import Navbar from './assets/components/Navbar'
import { Routes,Route } from 'react-router-dom'
import Banner from './pages/Banner'
import Home from './pages/Home'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes >
      <Route path='/' element={<Home/>}/>
      <Route path='/banner' element={<Banner/>}/>
    </Routes>
    </>
  )
}

export default App