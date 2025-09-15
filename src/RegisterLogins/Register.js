import React from 'react'
import { Formik,Form,ErrorMessage,Field } from "formik";
import * as YUP from "yup";
import './Register.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminRegister from './AdminRegister';

export default function Register() {

    const navigate=useNavigate( );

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
        ,
        role:YUP.string()
    });

    const Handle_Registration=async (values,{resetForm})=>{
        console.log("btn called");
        console.log(values);
        try{
            const response=await axios.post('https://e-learning-backend-1-b4g9.onrender.com/registration',values)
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
    <div>
        <Formik
        initialValues={{email:'',password:'',role:''}}
        validationSchema={ValidateRegistration}
        onSubmit={Handle_Registration}
        >
            {
                ({onSubmitting})=>{

                    return(

                        <div id='form_box'>
                            <h1 id='heading' style={{width:'30vw'}}>Student/Instructor Register</h1>
                            <Form id='form'>
                            <label>Email:</label>
                            <Field id='email' name='email'></Field>
                            <ErrorMessage id='email_error' component='div' name='email'></ErrorMessage>

                            <label>Password:</label>
                                <Field 
                                id='password'
                                type='password'     // ✅ Correct way
                                name='password'
                                />
                                <ErrorMessage id='password_error' component='div' name='password' />

                                <label>Role:</label>
                                <Field as="select" name="role">
                                <option value="">-- Select Role --</option>
                                <option value="Student">Student</option>
                                <option value="Teacher">Teacher</option>
                                </Field>
                            <button id='btn_register' type='submit' disabled={onSubmitting} >Register</button>
                            </Form>
                        </div>
                    )
                }
            }
        </Formik>
    </div>
  )
}
