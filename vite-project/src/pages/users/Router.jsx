import React from 'react'
import { Route, Routes } from 'react-router'
import UserShow from './Show'
import UserCreate from './Create'

export default function UserRouter() {
  return (
    <div>
        <Routes>
    
         <Route path="/:id" element={<UserShow/>}/>
        <Route path="/create" element={<UserCreate/>}/>
        </Routes>
    </div>
  )
}
