import React from 'react'
import { NavLink } from 'react-router'
import styled from 'styled-components'
import  Draggable  from 'react-draggable'

export default function Home() {
  return (
    <div>
        <h1>Home</h1>
      <NavLink to="/about">About</NavLink>
    </div>
  )
}
