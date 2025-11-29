import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
import { BsBalloonHeartFill } from "react-icons/bs";



const Header = () => {
  return (
    <>
      <div className='home-1'>
      <div className='logo'>
      <h1>Aji V A</h1>
      <BsBalloonHeartFill className='logo-icon'/>
      

      </div>
        <div className='nav-div'>
            <ul className='nav-ul'>
                <Link to='/' className='nav-Link'> <li className='nav-li' id='nav-home'>Home </li></Link>
                <Link to='/about' className='nav-Link' ><li className='nav-li' id='nav-about'>About Me</li></Link> 
                <Link to='/projects' className='nav-Link'><li className='nav-li' id='nav-projects'>Projects</li></Link>
                <a href="/Aji V A.pdf" id='nav-a'><li className='nav-li' id='nav-cv'>Download Resume</li></a>
                
            </ul>
        </div>

    </div> 
    </>
  )
}

export default Header
