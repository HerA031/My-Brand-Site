import React from 'react'
import './Logo.css'
import logo from '../../../public/images/Logo.png'

const Logo = () => {
  return (
    <a href='#' className='logo'>
      <img src={logo} alt="HL그룹" />
    </a>
  )
}

export default Logo