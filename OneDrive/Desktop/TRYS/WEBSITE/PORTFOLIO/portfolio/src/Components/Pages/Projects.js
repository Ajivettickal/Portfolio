import React, { useEffect, useState } from 'react'
import Header from '../Header'
import '../Projects.css'
import jmadePic from '../Assets/Screenshot 2025-07-07 102650.png'
import jmadeLogin from '../Assets/Screenshot 2025-07-07 121754.png'
// images of 2nd project
import foodD1 from '../Assets/foofd1.png'
import foodD2 from '../Assets/foodd3.png'
import foodD3 from '../Assets/foodd4.png'
import foodD4 from '../Assets/foodd5.png'
import foodD5 from '../Assets/foodd6.png'
import foodD6 from '../Assets/foodd7.png'
import foodD7 from '../Assets/foodd8.png' 

// images of 3rd project(amora costa)
import amora1 from'../Assets/amora1.png'
import amora2 from '../Assets/amora2.png'
import amora3 from '../Assets/amora3.png'
import amora4 from '../Assets/amora4.png'

const Projects = () => {


  const images =[ foodD1,foodD2,foodD3,foodD4,foodD5,foodD6,foodD7]
  const amoras =[amora1,amora2,amora3,amora4]

  const [loginImg , setloginImg] = useState(false)
  const [index , setindex] = useState(0)
  const [amora , setamora ] = useState(0)


  useEffect(()=>{
    const timer = setInterval(()=>{
        setloginImg(prev => !prev)
    },10000)
    return ()=> clearTimeout(timer)
  },[])


  useEffect(()=> {
    const interval = setInterval(()=>{
      setindex(prevIndex => (prevIndex + 1) % images.length);
    },5000)
    return () => clearInterval(interval)
  })

  useEffect(()=>{ 
    const amorainter = setInterval(()=>{
    setamora(prevIndex => (prevIndex + 1) % amoras.length)
  },6000)
  return ()=> clearInterval(amorainter)
})
  return (
    <div>
        <Header/>
        <div id='project-heading' > 
          <h2>Featured Projects/Works</h2>
        </div>
        <div id='projects'>
          {/* JMADE */}
          <div id='project-1' className='projects'>
            <div id='project-1-jmade'>
              <h3 className='heading'>JMADE - An Ecommerce Website</h3>
              <p className='details'>JMADE is a web-based platform designed to empower individuals to showcase and sell their homemade products and artworks. The platform connects creators—such as artisans, students, homemakers, and hobbyists—with customers seeking authentic, handcrafted, and culturally rich items.</p>
              <ul>
                <li className='list'>An interactive homepage with category listings (fashion, kitchen, traditional, decoration, etc.)</li>

                <li className='list'>A gallery and introduction page that highlights the platform’s mission and vision</li> 
                <li className='list'>A shop page to explore and buy items</li>
                <li className='list'>A registration and login system for user onboarding</li>
                <li className='list'>A responsive UI with product sliders, image displays, and navigation menus</li>
                <li className='list'>A script (Jmade.js) that handles pop-up login interactions</li>
              </ul>
             <div className="tech-used">
             <h5 className='tech'>Frontend: HTML, CSS, JavaScript</h5>
              <h5 className='tech'>Scripts: Vanilla JS for DOM interaction
              </h5>
              <h5 className='tech'>Design: Custom CSS for responsiveness and layout
              </h5>
             </div>


            </div>
            <div id='project-jmade-pic'>
              <img src={loginImg? jmadePic : jmadeLogin} alt='JMADE' id='jmade-pic'/>

            </div>
          </div>

        {/*  */}
        <div id='project-2' className='projects'>
          <div id='project-2-img-div'>
            <img src={images[index]}  id='project-2-pics' alt="food delivery"/>
          </div>
          <div id='project-2-details'> 
            <h2 className='heading'>FOODDELIVERY - An Online Food ordering Website</h2>
            <p className='details'>This is a web-based food delivery platform that enables users to browse a variety of food items, explore top-rated restaurants, and place online orders from the comfort of their home. The application simulates a real-world food delivery experience with interactive UI components, categorized menus, cart management, and user account features such as login and registration.</p>
            <ul>
              <li className='list'>View featured dishes like Biryani, Pizza, Dosa, and more.</li>
              <li className='list'>Browse through top restaurants and cuisines.</li>
              <li className='list'>Add food items to a shopping cart and view the total cost.</li>
              <li className='list'>Register with a mobile number and receive a simulated OTP.</li>
              <li className='list'>Toggle the cart visibility and dynamically track item count and bill amount.</li>
            </ul>
          <div className="tech-used">
          <h5 className='tech'>Frontend-HTML5, CSS3, Font Awesome</h5>
            <h5 className='tech'>Logic-JavaScript (vanilla)</h5>
            <h5 className='tech'>Assets-Static images (food/menu)</h5>
          </div>
          </div>
        </div>

        <div id='project-3' className='projects'>
          
          <div id='project-3-details'> 
            <h2 className='heading'>AMORA COSTA – Education & Job Consultancy Website</h2>
            <p className='details'>Amora Costa is an international job consultancy platform that connects both skilled professionals and unskilled workers with verified job opportunities abroad. The website is designed to streamline the entire recruitment process—from career guidance to placement support—across regions including the Middle East, Europe, and Asia</p>
            <ul>
              <li className='list'>To help job seekers get genuine overseas job opportunities</li>
              <li className='list'>To provide full support with visas, travel, and documentation</li>
              <li className='list'>To make the job search process easy and transparent</li>
              <li className='list'> Clean and user-friendly design , Job listings (technician, nurse, driver, hotel staff, factory worker, etc.)</li>
              <li className='list'>Mobile and desktop responsive</li>
              <li className='list'>Enquiry/contact form for direct assistance, Verified employer section</li>
              <li className='list'><b>Website URL: amora-costa.up.railway.app</b></li>
            </ul>
            <div className="tech-used">
            <h5 className='tech'>Frontend-HTML5, CSS3,JavaScript, Font Awesome</h5>
              <h5 className='tech'>Python- Django</h5>
              <h5 className='tech'>Postgres SQL</h5>
              <h5 className='tech'>Railway Deployment Platform</h5>
              <h5 className='tech'>Assets-Static images (food/menu)</h5>
            </div>
          </div>
          <div id='project-3-img-div'>
            <img src={amoras[index]}  id='project-3-pics' alt="Amora costa"/>
          </div>
        </div>

        </div>
    </div>
  )
}

export default Projects
