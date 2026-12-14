import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Layout from './components/Layout'
import DetailJobs from './components/DetailJobs'
import Preferiti from './pages/Preferiti'
import Prodotti from './pages/Prodotti'

function App() {

  return (
    <>
       <Routes>
        <Route element={<Layout/>}>
           <Route index path="/" element={<Home />} />
           <Route index path="/companyname/:nameid" element={<DetailJobs />} />
           <Route path="/preferiti" element={<Preferiti />} />
           <Route path="/prodotti" element={<Prodotti />} />
        </Route>
    </Routes>
    </>
  )
}

export default App
