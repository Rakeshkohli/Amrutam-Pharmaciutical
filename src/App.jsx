import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Download from './components/Download'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Shop from './components/Shop'
import Forum from './components/Forum'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header/>
        <Routes>
          <Route path='/' element={<Shop/>}></Route>
          <Route path='/forum' element={<Forum/>}></Route>
        </Routes>
        <Download/>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App