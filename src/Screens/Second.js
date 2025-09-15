import React from 'react'
import './Second.css'
import { Link } from 'react-router-dom'
import PlanCard from './PlanCard'
import Testimonials from './Testimonials'
import BusinessAnalyticPage from './BusinessAnalyticPage'
export default function Second() {
  return (
    <div>
      <p className='p_1'>Trusted by over 16,000 companies and millions of learners around the world</p>
      <ul className='ul_logos'>
        <li>
            <img src="https://cms-images.udemycdn.com/content/tqevknj7om/svg/volkswagen_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/2gevcc0kxt/svg/samsung_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/mueb2ve09x/svg/cisco_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/ryaowrcjb2/svg/vimeo_logo_resized-2.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>

        <li>
            <img src="https://cms-images.udemycdn.com/content/bthyo156te/svg/procter_gamble_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/luqe0d6mx2/svg/hewlett_packard_enterprise_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/siaewwmkch/svg/citi_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>
        <li>
            <img src="https://cms-images.udemycdn.com/content/swmv0okrlh/svg/ericsson_logo.svg?position=c&quality=80&x.app=portals" alt='logo_volkswagaon'></img>
        </li>

      </ul>

      {/* learners courses */}
      <div>
        <h1 style={{backgroundColor:'whitesmoke', paddingLeft:'4vw', marginTop:'2vh'}}>Learners are viewing</h1>
      </div>


      <div className='cards_parent'>
        <div>
            <div className='card_1'>
                <div><img width='80px' height='80px' src='https://cms-images.udemycdn.com/96883mtakkm8/7kN9RBFSMFNHzsGWsElMPi/dde73f8d1c47e046f035274e78410590/hands-on-practice.png' alt='logo'></img></div>
                <div>
                <h3>Hands-on training</h3>
                <p style={{width:'25vw',marginTop:'2vh'}}>Upskill effectively with AI-powered coding exercises, practice tests, and quizzes.</p>
                </div>
            </div>

            <div className='card_1'>
                <div><img width='80px' height='80px' src='https://cms-images.udemycdn.com/96883mtakkm8/2Xh9YHJustDwCEjn5IlO25/93e9b15c6e74876db0dec63466fcc5a0/certificate.png' alt='logo'></img></div>
                <div>
                <h3>Certification prep</h3>
                <p style={{width:'25vw',marginTop:'2vh'}}>Prep for industry-recognized certifications by solving real-world challenges and earn badges along the way.</p>
                <Link to='/'>Explore Courses</Link>
                </div>
            </div>

            <div className='card_1'>
                <div><img width='80px' height='80px' src='https://cms-images.udemycdn.com/96883mtakkm8/6w8plrr7vY9rIY46UuX0q5/2f0a3f0c22e99bd2d430b998c81321f2/empty-state-1.png' alt='logo'></img></div>
                <div>
                <h3>Insight and analyatics <button className='plan_btn'>Enterprise Plan</button></h3>
                <p style={{width:'25vw',marginTop:'2vh'}}>Fast-track goals with advanced insights plus a dedicated customer success team to help drive effective learning.</p>
                <Link to='/'>Find Out More</Link>
                </div>
            </div>

            <div className='card_1'>
                <div><img width='80px' height='80px' src='https://cms-images.udemycdn.com/96883mtakkm8/2tKGBrb1N60wox2Lh8j3tz/7f1528c9f88ea47bd6ebb46f345902c3/organizations-2.png' alt='logo'></img></div>
                <div>
                <h3>Customizable Content <button className='plan_btn'>Enterprise Plan</button></h3>
                <p style={{width:'25vw',marginTop:'2vh'}}>Create tailored learning paths for team and organization goals and even host your own content and resources.</p>
                <Link to='/'>Find Out More</Link>
                </div>
            </div>
        </div>

        <div>
            <img height='700px' src="https://cms-images.udemycdn.com/96883mtakkm8/4kbyXne3Slx9Sfz4nTBqdf/8ac2b75db1a118f15e2fb5dfe2bb4567/desktop-hands-on-learning-2x.png" alt='data_img'></img>
        </div>
      </div>

    <div>
    <h1 style={{ paddingLeft:'4vw', marginTop:'2vh'}}>Accelerate growth — for you or your organization</h1>
    <h3 style={{color:'gray',paddingLeft:'4vw', marginTop:'2vh',marginBottom:'3vh'}}>Reach goals faster with one of our plans or programs. Try one free today or contact sales to learn more.</h3>
    
    <PlanCard/>
    <Testimonials/>
    <BusinessAnalyticPage/>
    </div>

    </div>
  )
}
