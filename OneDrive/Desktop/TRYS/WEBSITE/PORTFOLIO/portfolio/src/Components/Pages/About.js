import React from 'react'
import Header from '../Header'
import '../About.css'
import myimg from'../Assets/Untitled design.png'

const About = () => {
  return (
    <div>
        <Header />
        <div className='about-0'>
          <div className='about-1'>
            <h1 id='about-title' ><b>About me</b></h1>
          </div>

          <div className='about-details'>
            <img src={myimg} alt='Mypic' id='pic001'/>
           <span id='about-span'> <br/>  Hello! I'm Aji V A,<br></br><br></br> &nbsp; &nbsp; &nbsp; &nbsp; I’m a self-taught web developer with a Bachelor's degree in Computer Applications (BCA). I have a strong foundation in both front-end and back-end development. I’ve worked with HTML, CSS, JavaScript, React, Python, and Django to build projects like a portfolio website and a visitor management system.

I’m passionate about creating clean, user-friendly web applications and always eager to learn new tools and technologies. </span>

          </div>
          <div id='about-0-1'>
            <div id='about-2'>
            <div id='about-tech-skills' className='skills'>
              <h2 id="tech-h2">Technical <br/>Skills</h2>
              <div id='about-tech-skills-2' >
                <ul id='about-ul'>
                  <li className='about-li'>HTML, CSS, JavaScript, React</li>
                  <li className='about-li'>Python, Django</li>
                  <li className='about-li'>Git, GitHub</li>
                  <li className='about-li'>MySQL</li>
                </ul>

              </div>
            </div>
            <div id='about-non-tech-skills' className='skills'>
            <h2 id="non-tech-h2">Non-Technical Skills</h2>
            <div id='about-nontech-skills-2'>
                <ul id='about-non-ul'>
                  <li className='about-non-li'>Fast learner</li>
                  <li className='about-non-li'>Good problem-solving</li>
                  <li className='about-non-li'>Team player</li>
                  <li className='about-non-li'>Communication</li>
                </ul>

              </div>
            </div>
            </div>

          </div>
          
        </div>

    </div>
  )
}

export default About
