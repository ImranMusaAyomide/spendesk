import React from 'react'
import Logo from './assets/spendesk-logo.svg'
import './Header.css'

const Header = () => {
  return (
    <section className='background-container'>
        <div className='logo'>
            <img src={Logo} alt="" />
        </div>
        <div className='links'>
            <a href="/">Why spendesk</a>
            <a href="/">Products</a>
            <a href="/">Pricing</a>   
            <a href="/">Resources</a>   
        </div>

        <div className='button-container'>
          <a href="#" target="_blank" rel="noopener noreferrer">Login</a>
            <button className='demo-button'> Book A Demo </button>
        </div>
    </section>
  )
}

export default Header
