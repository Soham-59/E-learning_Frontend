import React, { useContext } from 'react'
import { Formik,Form,ErrorMessage,Field } from "formik";
import * as YUP from "yup";
import './Register.css'
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import { MyContext } from '../Context/MyContext';


export default function UserLogin() {

      const{adminData,SetadminData,adminUsername,SetadminUsername}=useContext(MyContext);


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
        .max(12,"Password is too large."),
        role:YUP.string()
    });

    const Handle_Login = async (values, { resetForm }) => {
        console.log("student btn called");
        try {
          const response = await axios.post("https://e-learning-backend-1-b4g9.onrender.com/login", values);
      
          console.log(response.data);
      
          if (response.data.token) {
            // ✅ Save token & user info in localStorage
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("role", response.data.role); // if you send role from backend
            localStorage.setItem("email", values.email);
      
            alert(response.data.msg);
            console.log("Login Successful & Token Stored");
            resetForm();

            if (response.data.role === "Student") {
                navigate("/home");
            } else if (response.data.role === "Teacher") {
                SetadminData(values)
                navigate("/admindashboard");
            }
            
          } else {
            alert("Login failed. No token received.");
          }
        } catch (err) {
          console.error("Login error:", err);
          alert("Invalid credentials or server error");
          navigate("/");
        }
      };
      
  return (
    <div>
        <Formik
        initialValues={{email:'',password:'',role:''}}
        validationSchema={ValidateRegistration}
        onSubmit={Handle_Login}
        >
            {
                ({isSubmitting})=>{

                    return(

                        <div id='form_box'>
                            <h1 id='heading'>Student/Instructor Login</h1>
                            <Form id='form'>
                            <label>Email:</label>
                            <Field id='email' name='email'></Field>
                            <ErrorMessage id='email_error' component='div' name='email'></ErrorMessage>

                            <label>Password:</label>
                            <Field id='password' type='password' name='password' />
                            <ErrorMessage id='password_error' component='div' name='password'></ErrorMessage>
                            <label>Role:</label>
                            <Field as="select" name="role">
                                                            <option value="">-- Select Role --</option>
                                                            <option value="Student">Student</option>
                                                            <option value="Teacher">Teacher</option>
                                                            </Field>
                            <button id='btn_register' type='submit' disabled={isSubmitting} >Login</button>
                            <Link to='/registration' id='hyper_link_register' style={{textAlign:'right'}} >If Not Register? Register Here</Link>
                            </Form>
                        </div>
                    )
                }
            }
        </Formik>
    </div>
  )
}

