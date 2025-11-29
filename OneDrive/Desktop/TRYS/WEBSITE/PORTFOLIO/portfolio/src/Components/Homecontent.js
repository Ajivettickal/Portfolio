import React from 'react'
import './Homecontent.css'
import photo from './Assets/min.jpeg'
import { MdMessage } from "react-icons/md";
import { FaPhone, FaEnvelope } from "react-icons/fa";

const Homecontent = () => {
  return (
    <>
        <div className='content-div'>

            <div className='content-1'>
            <img src={photo} alt='AJI V A' id='myphoto' />
            </div>

            <div className='content-0'>
              <div className='content-0-1'>
                  <span id='span-hello'>Hello......</span>
                  <span id='span-2'>Hi, I'm Aji 👋  <br></br>
                    A passionate Web Developer building responsive websites and web apps that solve real-world problems.
                  </span>
              </div> 
            </div  >
           
        </div>
{/* /* Contact Part */ }
        <div id="contact-div">
              <div id="content-div-1">
                  <span id="qury" class="contact-head-line" data-desktop = "Problem or Project! LET'S TALK" data-mobile="Let's get Connected"></span>
                    <div id='contact-detail-div'>
                      <a href='mailto:ajiva2002@gmail.com' class="icons">  <FaEnvelope size={20} /> &nbsp; Send An Email</a>
                      <br/>
                      <a href='tel:+918197477041' class="icons">  <FaPhone size={20} /> &nbsp; Call Me</a>
                       <br />
                      <a href='sms:+918197477041' class="icons">  <MdMessage size={20} /> &nbsp; Text Me</a> 
                    </div>
              </div>

            </div>
    </>
  )
}

export default Homecontent
