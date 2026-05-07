import React from 'react'
import {RouterProvider} from 'react-router'
import router from './router'
import './App.css'



export default function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

