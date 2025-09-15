import React, { useContext, useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css'
import { MyContext } from './Context/MyContext';

export default function Navbar() {
  // navigation
  const navigate=useNavigate();

  const{count,Setcount}=useContext(MyContext)
  // on UI showing number of carts

  const Handle_cart=()=>{
    alert("we redirect to Cart page !")
    navigate('/mycart')
  }
  return (
    
    <div className='nav_div'>
      <div id='logo'>
        <img width='100px' src='https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/v7/logo-udemy.svg' alt='logo'></img>
      </div>
       
      <div>
      <Link className='nav_links' to=''>Explore</Link>
      </div>

      <div>
        <input id='search' type='search' placeholder='Search for anything...'></input>
      </div>

      <ul id='ul_1'>
        <li><Link  className='nav_links'  to=''>Plans & pricing</Link></li>
        <li><Link  className='nav_links'  to=''>Udemy Business</Link>
        <div className='box_1'>    
        <div>Get your team access to over 27,000 top Udemy courses, anytime, anywhere.</div>
        <button id='try_btn'>Try Udemy Business</button>
        </div>
        </li>

        <li><Link  className='nav_links'  to=''>Teach on Udemy</Link>
        <div className='box_2'>    
        <div >Get your team access to over 27,000 top Udemy courses, anytime, anywhere.</div>
        <button id='try_btn'>Try Udemy Business</button>
        </div>
        </li>
      </ul>


    <div id='btns_div'>

      <span>
        <button onClick={Handle_cart} id='cart'>
        <svg height={20} width={20} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.00488 16V4H2.00488V2H5.00488C5.55717 2 6.00488 2.44772 6.00488 3V15H18.4433L20.4433 7H8.00488V5H21.7241C22.2764 5 22.7241 5.44772 22.7241 6C22.7241 6.08176 22.7141 6.16322 22.6942 6.24254L20.1942 16.2425C20.083 16.6877 19.683 17 19.2241 17H5.00488C4.4526 17 4.00488 16.5523 4.00488 16ZM6.00488 23C4.90031 23 4.00488 22.1046 4.00488 21C4.00488 19.8954 4.90031 19 6.00488 19C7.10945 19 8.00488 19.8954 8.00488 21C8.00488 22.1046 7.10945 23 6.00488 23ZM18.0049 23C16.9003 23 16.0049 22.1046 16.0049 21C16.0049 19.8954 16.9003 19 18.0049 19C19.1095 19 20.0049 19.8954 20.0049 21C20.0049 22.1046 19.1095 23 18.0049 23Z"></path></svg>
        </button>
        <p id='cart_count'>{count}</p>
      </span>

      <span>
        <button id='login' onClick={()=>navigate('/')}>Login</button>
      </span>

      <span>
        <button id='signup'onClick={()=>navigate('/registration')} >Sign Up</button>
      </span>
    </div>
    </div>
  )
}
