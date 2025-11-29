import React from 'react'
import '../Home.css'
import { BsBalloonHeartFill } from "react-icons/bs";
import Homecontent from '../Homecontent';
import {Link} from 'react-router-dom'

const Home = () => {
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
                <a href="/Aji V A 1.pdf" id='nav-a'><li className='nav-li' id='nav-cv'>Download Resume</li></a>
                
            </ul>
        </div>

    </div>

    <Homecontent/>
    {console.log('re')}
    </>
  );
}

export default Home
