import React from 'react'
import Layout from './components/Layout/Layout'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Resrve from './pages/Resrve'


function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
           <Route path="/about" element={<About />}/>
               <Route path="/reserve" element={<Resrve/>}/>
      </Routes>
    </Layout>
  )
}

export default App