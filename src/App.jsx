import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import DefaultLayout from '../layout/DefaultLayout'


function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element ={<DefaultLayout />}>
        <Route index Component={HomePage}></Route>
        <Route path='/:id' Component={DetailPage}></Route>
      </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
