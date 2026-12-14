import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Layout from './components/Layout'
import DetailJobs from './components/DetailJobs'
import Preferiti from './pages/Preferiti'

function App() {

  return (
    <>
       <Routes>
        <Route element={<Layout/>}>
           <Route index path="/" element={<Home />} />
           <Route index path="/companyname/:nameid" element={<DetailJobs />} />
           <Route path="/preferiti" element={<Preferiti />} />
        </Route>
    </Routes>
    </>
  )
}

export default App
