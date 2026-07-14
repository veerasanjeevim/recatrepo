import React from 'react'
import Navbar from './compo/Navbar'
import Home from "./compo/Home";
import About from "./compo/About";
import Contact from "./compo/Contact";
import End from "./compo/End";
import { Route, Routes } from 'react-router-dom';

const App = () => {
  return (<>
      <Navbar/>
     <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
         <Route path="/end" element={<End />} />

     </Routes>
    </>
  )
}

export default App
