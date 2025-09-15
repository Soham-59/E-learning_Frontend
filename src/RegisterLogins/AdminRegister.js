import React from 'react'
import { Formik,Form,ErrorMessage,Field } from "formik";
import * as YUP from "yup";
import './Register.css'
import Register from './Register';
import { useNavigate } from 'react-router-dom';
import axios from "axios";

export default function AdminRegister() {

    const navigate=useNavigate();

    const ValidateRegistration=YUP.object({
        email:YUP.string().email()
        .required("Please Enter Email")
        .min(4,"Email is too short")
        .max(50,"Email is too large.")
        ,
        password:YUP.string()
        .required("Please Set password")
        .min(7,"Password is too short")
        .max(12,"Password is too large.")
    });

    const Handle_Registration=async (values,{resetForm})=>{
        try{
            const response=await axios.post('https://e-learning-backend-1-b4g9.onrender.com/adminregistration',values)
            console.log(response.data);
            alert(response.data.msg)
            console.log("Succesflly works");
            resetForm()
            navigate('/');
        }
        catch(err){
            console.log(err); 
            alert(err);
            navigate('/')
        }
    }
  return (
    <div id='login_page_div' style={{display:'flex', justifyContent:'center',alignItems:'center', height:'100vh', width:'100vw', gap:'20px'}} >
        
        <Register/>
    </div>
  )
}

