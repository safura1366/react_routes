import React from 'react'
import { useParams } from 'react-router'

export default function UserShow() {
    const {id}=useParams()
  return (
    <div>
      <h1>User show page 😂 -{id}</h1>
    </div>
  )
}
