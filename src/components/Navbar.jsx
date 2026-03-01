import React from 'react'
import { useTheme } from '../ThemeContext'
import Card from './Card'

const Navbar = () => {


  return (
    <div>
      {/* <nav style={{color: theme === "light" ? "#8d5656": "#fff"}}> */}
        <h2>My App</h2>
<Card/>
    </div>
  )
}

export default Navbar
