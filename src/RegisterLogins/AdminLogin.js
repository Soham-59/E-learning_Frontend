import React, { useCallback, useContext } from 'react'
import { Formik,Form,ErrorMessage,Field } from "formik";
import * as YUP from "yup";
import './Register.css'
import './AdminLogin.css'
import UserLogin from './UserLogin';
import { Link,useNavigate } from 'react-router-dom';
import axios from "axios";
import { MyContext } from '../Context/MyContext';

export default function AdminLogin() {
    let username;

    const{adminData,SetadminData,adminUsername,SetadminUsername}=useContext(MyContext)


    
    const navigate=useNavigate();
    const ValidateRegistration=YUP.object({
        username:YUP.string()
            .required("Please Set Username.")
            .min(3,"Username is too short")
            .max(15,"Username is too long"),
        email:YUP.string().email()
            .required("Please Enter Email")
            .min(4,"Email is too short")
            .max(50,"Email is too large."),
        password:YUP.string()
            .required("Please Set password")
            .min(7,"Password is too short")
            .max(12,"Password is too large.")
        ,
       
    });

    const Handle_Login=async (values,{resetForm})=>{
        console.log("btn called")
        console.log(values);
        
        try{
            const response=await axios.post('https://e-learning-backend-1-b4g9.onrender.com/adminlogin',values)
            console.log(response.data);
            alert(response.data.msg1)
            username=response.data.username
            console.log(username);
            SetadminUsername(username);
            console.log("Succesflly works");
            SetadminData(values)
            
            resetForm()
            navigate('/admindashboard');
        }
        catch(err){
            console.log(err); 
            alert(err);
            navigate('/')
        }
        
    }


  return (
    <div id='login_page_div' style={{display:'flex', justifyContent:'center',alignItems:'center', height:'100vh', width:'100vw', gap:'20px'}}>
        
        <UserLogin/>
    </div>
  )
}

