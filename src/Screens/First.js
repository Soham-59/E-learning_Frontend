import React, {  useEffect, useState } from 'react'
import './First.css'
import { Link, useNavigate } from 'react-router-dom'
import  axios from 'axios'
import { MyContext } from '../Context/MyContext';
import { useContext } from "react";
// import { Swiper, } from "swiper";
import { Swiper,SwiperSlide } from "swiper/react";
import "swiper/css"
import "swiper/css/navigation"; // For Navigation styles
import "swiper/css/pagination"; // For Pagination styles
import { Navigation, Pagination } from "swiper/modules";

import Navbar from '../Navbar';
import Second from './Second';

export default function First() {


  const navigate=useNavigate()

   const {cardData,SetCardData,count,Setcount}=useContext(MyContext);
  
  /// it is used to find all courses from useeffect
    const [all_course_data,Setall_course_data]=useState([]);

    const value_data=()=>{
      console.log(all_course_data.data);
      console.log(cardData);
      
    }

    useEffect(()=>{
      console.log("Use effect called !!");
      get_cards()
      
    },[])

  async function get_cards() {
    try{
      let response= await axios.get('https://e-learning-backend-1-b4g9.onrender.com/forusers')
      console.log(response.data.data);
      // setting all courses to single variable
       Setall_course_data(response.data)
      // SetCardData(response.data)
      
      
    }
    catch(err){
      console.log("error at fetching error !!",err);
      
    }

  }

    // Enter here add to cart functionality
    const Handle_add_to_cart=()=>{
      alert("Added Successfully!");
      console.log(all_course_data);
         
      navigate('/mycart')
    }


  return (
    <div>
        <Navbar/>
    <div id='container'>
      
      <div id='img_container'>
      </div>

      <div id='text_box'>
        <h2>Keep moving up</h2>
        <p>Learn the skills you need to take the next step — and every step after. Courses from ₹499 through March 27.</p>
      </div>

      <h2 id='h2_2'>All the skills you need in one place</h2>
      <p id='p_1'>From critical skills to technical topics, Udemy supports your professional development.</p>
      
      <div id='link_box'>
        <Link className='course_links' to=''>Data Science</Link>
        <Link className='course_links' to=''>IT Certifications</Link>
        <Link className='course_links' to=''>Leadership</Link>
        <Link className='course_links' to=''>Web Development</Link>
        <Link className='course_links' to=''>Communication</Link>
        <Link className='course_links' to=''>Business Analyatics and Intelligence</Link>

      </div>
      <button onClick={get_cards}>Find cards</button>
      {/* <button onClick={value_data}>Value</button> */}

      <div>
        {
          all_course_data.length==0?<div>No courses Found !!</div>:
          <div  id='card_div'>
              <Swiper id='my_swipper'
               modules={[Navigation, Pagination,]}
               spaceBetween={0}
               slidesPerView={4}
               navigation
               pagination={{ clickable: true }}
               scrollbar={{ draggable: true }}
               onSwiper={(swiper) => console.log(swiper)}
               onSlideChange={() => console.log('slide change')}
             >
            {
            all_course_data.data.map((single_course)=>{
            return(
              <SwiperSlide id='swipper_slide_component'>
                <div className="course_wrapper">
              <div className='course_div'>
                    <div className='C_image_div'>
                    <img id='c_image'  width='100%' height='100%' src={single_course.c_image} alt='course_image'></img>
                    </div>
                  <h4 className='user_course_name'>{single_course.course_name}</h4>
                  <p className='course_author'>{single_course.author}</p>
                  <p className='course_author'>{single_course.course_desc}</p>

                  <h4 className='price'>₹ {single_course.price}</h4>
                  <button id='btn_premium'>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={15} height={15} viewBox="0 0 24 24" fill="white"><path d="M10.007 2.10377C8.60544 1.65006 7.08181 2.28116 6.41156 3.59306L5.60578 5.17023C5.51004 5.35763 5.35763 5.51004 5.17023 5.60578L3.59306 6.41156C2.28116 7.08181 1.65006 8.60544 2.10377 10.007L2.64923 11.692C2.71404 11.8922 2.71404 12.1078 2.64923 12.308L2.10377 13.993C1.65006 15.3946 2.28116 16.9182 3.59306 17.5885L5.17023 18.3942C5.35763 18.49 5.51004 18.6424 5.60578 18.8298L6.41156 20.407C7.08181 21.7189 8.60544 22.35 10.007 21.8963L11.692 21.3508C11.8922 21.286 12.1078 21.286 12.308 21.3508L13.993 21.8963C15.3946 22.35 16.9182 21.7189 17.5885 20.407L18.3942 18.8298C18.49 18.6424 18.6424 18.49 18.8298 18.3942L20.407 17.5885C21.7189 16.9182 22.35 15.3946 21.8963 13.993L21.3508 12.308C21.286 12.1078 21.286 11.8922 21.3508 11.692L21.8963 10.007C22.35 8.60544 21.7189 7.08181 20.407 6.41156L18.8298 5.60578C18.6424 5.51004 18.49 5.35763 18.3942 5.17023L17.5885 3.59306C16.9182 2.28116 15.3946 1.65006 13.993 2.10377L12.308 2.64923C12.1078 2.71403 11.8922 2.71404 11.692 2.64923L10.007 2.10377ZM6.75977 11.7573L8.17399 10.343L11.0024 13.1715L16.6593 7.51465L18.0735 8.92886L11.0024 15.9999L6.75977 11.7573Z"></path></svg>
                    </span>
                    Premium
                    </button>
                   <button id='add_to_cart' onClick={async()=>{
                    console.log(single_course.id);
                    const cart_course_id=single_course.id
                    try{
                      const response=await axios.get('https://e-learning-backend-1-b4g9.onrender.com/addtocart',{params:{'cart_course_id':cart_course_id}})
                      console.log(response.data.data);
                      Setcount((prev)=>prev+1);

                    }catch(err){
                      console.log(err);
                      
                    }
                    
                    
                   }} >Add to Cart</button>
                    <button
                      id="add_to_cart"
                      onClick={() =>
                        navigate("/courseOverview", { state: { course: single_course } })
                      }
                    >
                      Course Overview
                    </button>

   
                  </div>

                <div className='course_info' >
                  <p style={{marginTop:'10px'}}>The Complete Web Development Bootcamp</p>
                  <p>Author: S.Jayshankar</p>
                   <ul style={{display:'flex', flexDirection:'column', gap:'10px'}}>
                    <li style={{listStyle:'inside'}}>Web development is the process of creating and maintaining websites and web applications, encompassing both the user-facing (frontend) and server-side (backend) aspects. </li>
                   <li style={{listStyle:'inside'}} >HTML, CSS, JavaScript, web development frameworks, database management systems, and server-side languages. </li>
                   <li style={{listStyle:'inside'}} >Handles the server-side logic, databases, and security aspects, often using languages like Python, PHP, or Node.js. </li>
                   </ul>
                   <button onClick={Handle_add_to_cart} style={{fontSize:'14px', padding:'8px 15px',backgroundColor:'blue', color:'white', borderStyle:'none', marginRight:'20px', marginTop:'5px'}}>Add to Cart</button>
                   <button style={{fontSize:'14px', padding:'8px 15px',backgroundColor:'blue', color:'white', borderStyle:'none', marginRight:'20px'}}>Buy Now</button>
                </div>
                  
            </div>
              </SwiperSlide>
            )
          })
          }
          </Swiper>
          </div>
        
        }
      </div>
      {/* cards section end here */}
      <Second/>


    </div>

    
    
    </div>
    // {/* first parent div */}
  )
}

//
