import React from 'react'
import './Logo.css'
import logo from '../../../public/images/Logo.png'
import logo2 from '../../../public/images/Logo2.png'

const Logo = () => {
  return (
    <a href='#' className='logo'>
      <img src={logo} alt="HL그룹" className="logo1"/>
      <img src={logo2} alt="HL그룹" className="logo2"/>
    </a>
  )
}

export default Logo