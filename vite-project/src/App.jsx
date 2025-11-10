import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from "react-router";

import  UserIndex from './pages/users/Index';

import UserRouter from './pages/users/Router';
function App() {
  

  return (
    <>
    <BrowserRouter>
     <Routes>
           <Route path='/' element={<UserIndex/>}/> 
            <Route path='/users/*' element={<UserRouter/>}/>
     </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
