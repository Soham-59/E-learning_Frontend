import React, { useContext, useEffect, useState } from "react";
import "./AdminDashboard.css";
import { MyContext } from "../Context/MyContext";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as YUP from "yup";
import axios from "axios";

// global variable
let final_values;

export default function AdminDashboard() {

  async function deleteCourseById(id) {
    try {
      let response = await axios.post("https://e-learning-backend-1-b4g9.onrender.com/delete_item_id", { id: id });
      console.log(response.data.msg);
      alert(response.data.msg);
    } catch (err) {
      console.error(err);
      alert("Error deleting course");
    }
  }
  


  const { adminData, setAdminData } = useContext(MyContext); // useContext at top
  const [adminAllCourses, setAdminAllCourses] = useState([]);
  const [logOut, setLogOut] = useState(false);
  const [addCourse, setAddCourse] = useState(false);
  const [view, setView] = useState(true);

  const navigate = useNavigate();

  // Fetch courses of this admin
  useEffect(() => {
    if (adminData && adminData.email) {
      const handle_allcourses_of_admin = async () => {
        try {
          let response = await axios.get(
            "https://e-learning-backend-1-b4g9.onrender.com/singleadmincourses",
            {
              params: { email: adminData.email },
            }
          );
          console.log("Courses fetched:", response.data);
          setAdminAllCourses(response.data.data);
        } catch (err) {
          console.log("Error fetching courses:", err);
        }
      };
      handle_allcourses_of_admin();
    }
  }, [adminData]);

  // logout
  const HandleLogout = () => {
    localStorage.setItem("email",adminData.email);
    setLogOut(true);
    localStorage.getItem("email");
    console.log(localStorage.getItem("email"));
    localStorage.removeItem("email");    
    alert("Log out Successfully !");
    navigate("/");
  };

  // yup validation
  const Validate_course = YUP.object({
    email: YUP.string().required("Please enter admin email"),
    course_name: YUP.string().required("Please enter course name"),
    course_desc: YUP.string().required("Please enter description"),
    author: YUP.string().required("Please enter author name"),
    price: YUP.string().required("Please enter price"),
    c_image: YUP.string().required("Please add image link"),
  });

  // add course
  const Handle_add_course = async (values, { resetForm }) => {
    final_values = {
      ...values,
      email: adminData.email, // ✅ attach logged-in admin email
    };
    try {
      const response = await axios.post(
        "https://e-learning-backend-1-b4g9.onrender.com/add_my_course",
        final_values
      );
      console.log(response.data);
      console.log(adminAllCourses);
      
      alert("Course added!");
      resetForm();
      setTimeout(() => {
        setAddCourse(false);
      }, 100);
    } catch (err) {
      alert(err);
    }
  };

  return (
    <div id="dashboard_main_div">
      {/* Left panel */}
      <div id="dash_div_1">
        <div
          id="user_div"
          style={{
            clipPath: "circle",
            borderBottom: "2px solid black",
            borderBottomLeftRadius: "10px",
            borderBottomRightRadius: "10px",
            display: "flex",
            gap: "15px",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width={120} height={120} shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 494 511.5"><path fill="#D9E9F0" fill-rule="nonzero" d="M246.999 0c139.846 0 247 118.492 247 255.749 0 137.286-107.146 255.751-247 255.751C107.136 511.5 0 393.041 0 255.749 0 119.253 106.347 0 246.999 0z"/><path fill="#194794" fill-rule="nonzero" d="M443.262 410.755c-44.365 60.337-114.245 100.375-195.179 100.731a485.973 485.973 0 01-10.864-.202c-77.469-3.082-144.112-42.601-186.864-101.048 14.588-29.09 45.279-46.423 76.205-50.56 31.076-4.154 56.937-8.371 67.876-45.937 2.831 2.48 5.803 4.983 8.835 7.677 28.308 25.167 60.205 26.261 87.478-.041 2.24-2.168 4.433-4.208 6.53-6.193 13.959 31.067 46.917 36.552 74.708 41.926 28.807 5.565 57.181 26.462 71.275 53.647z"/><path fill="#D2A75F" fill-rule="nonzero" d="M297.279 315.189c7.303 16.248 19.804 25.504 34.034 31.396-48.137 35.317-114.594 33.276-164.102 3.093 14.996-8.076 22.505-19.772 27.209-35.947 2.83 2.479 5.812 4.982 8.849 7.685 28.31 25.169 60.208 26.261 87.481-.04 2.24-2.168 4.432-4.209 6.529-6.187z"/><path fill="#DBB26F" fill-rule="nonzero" d="M249.676 372.686c-28.788.127-57.743-7.941-82.465-23.008 14.94-8.044 22.641-19.923 27.217-35.947 2.838 2.479 5.804 4.982 8.841 7.685 14.869 13.218 30.742 19.795 46.407 19.253v32.017z"/><path fill="#E9BE79" d="M149.695 229.121c3.736-10.692 12.422-7.254 24.8-2.737-4.944-22.418.89-39.929 18.442-52.069 37.446-25.908 54.37-3.733 94.957-36.414 23.316 11.743 44.177 31.595 33.547 93.617 11.252-8.527 27.477-7.732 22.374 11.156l-6.972 19.747c-1.667 4.726-2.782 6.44-8.754 6.119-2.64-.14-5.293-1.156-7.94-2.906 2.445 29.138-11.701 38.645-29.404 55.732-27.267 26.312-59.166 25.226-87.468.048-16.578-14.745-31.301-23.7-32.035-54.014-4.3 1.317-8.362 1.557-11.912-.461-7.072-4.025-9.648-15.739-10.035-23.243-.154-3.015-.026-11.503.4-14.575z"/><path fill="#F2CD8C" d="M149.696 229.121c3.739-10.693 12.419-7.251 24.799-2.737l-.111-.534.111.061c6.452-67.735 40.082-57.55 75.178-66.2v180.957c-15.661.548-31.528-6.024-46.398-19.254-16.577-14.745-31.301-23.697-32.031-54.012-4.297 1.314-8.364 1.555-11.911-.463-10.301-5.863-11.132-27.064-9.637-37.818z"/><path fill="#462917" d="M128.296 133.328c54.61-67.481 117.552-104.183 164.815-44.153 57.919 3.041 78.011 97.546 29.434 134.416 3.891-51.331-11.304-74.352-34.8-85.921-44.719 48.763-104.421-4.43-113.25 88.238l-21.432-11.162c-2.128-26.578 4.097-72.688-24.767-81.418z"/></svg>
          <div>
            {adminData && adminData.email ? (
              <div>
                <h4>Hii {adminData.email}</h4>
                <div>
                  {view ? (
                    <button onClick={() => setView(false)}>Show</button>
                  ) : (
                    <button onClick={() => setView(true)}>Hide</button>
                  )}
                </div>
                <div>
                  Password is:
                  {view ? (
                    <h4>*****************</h4>
                  ) : (
                    <h4>{adminData.password}</h4>
                  )}
                </div>
              </div>
            ) : (
              <div>Unauthorized Access</div>
            )}
          </div>
          <button id="log_out" onClick={HandleLogout} style={{width:'16vw', borderStyle:'none', border:'0px'}}>
            Logout
          </button>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <ul>
            <li>
              <button style={{width:'16vw'}} onClick={() => setAddCourse(true)} id="add_course">
                Add Course
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Right panel */}
      <div id="dash_div_2">
        <div>
          {adminData && adminData.email ? (
            <div>
              <h2>Hello, Admin 🚀</h2>
              <h3>Your dashboard is all set. Let’s achieve something great!</h3>
              
            </div>
          ) : (
            <div>Name not found</div>
          )}
        </div>

        {/* Add course form */}
        <div>
          {addCourse && (
            <Formik
              initialValues={{
                email: "",
                course_name: "",
                course_desc: "",
                author: "",
                price: "",
                c_image: "",
              }}
              validationSchema={Validate_course}
              onSubmit={Handle_add_course}
            >
              {({ isSubmitting }) => (
                <div 
                id="add_course_form" 
              >
                <Form 
                  id="form_div" 
                  style={{ 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: "15px", 
                    backgroundColor: "white", 
                    padding: "30px", 
                    borderRadius: "12px", 
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)", 
                    width: "80%",         
                    maxWidth: "900px",     
                    minWidth: "400px"      
                  }}
                >
                  <label style={{ fontWeight: "600" }}>Admin Email:</label>
                  <Field 
                    type="text" 
                    name="email" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc"
                    }}
                  />
                  <ErrorMessage name="email" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <label style={{ fontWeight: "600" }}>Course Name:</label>
                  <Field 
                    type="text" 
                    name="course_name" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc"
                    }}
                  />
                  <ErrorMessage name="course_name" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <label style={{ fontWeight: "600" }}>Course Description:</label>
                  <Field 
                    as="textarea" 
                    name="course_desc" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      minHeight: "80px"
                    }}
                  />
                  <ErrorMessage name="course_desc" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <label style={{ fontWeight: "600" }}>Author:</label>
                  <Field 
                    type="text" 
                    name="author" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc"
                    }}
                  />
                  <ErrorMessage name="author" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <label style={{ fontWeight: "600" }}>Price:</label>
                  <Field 
                    type="number" 
                    name="price" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc"
                    }}
                  />
                  <ErrorMessage name="price" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <label style={{ fontWeight: "600" }}>Image Link:</label>
                  <Field 
                    type="text" 
                    name="c_image" 
                    style={{
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc"
                    }}
                  />
                  <ErrorMessage name="c_image" component="div" style={{ color: "red", fontSize: "12px" }} />
              
                  <button 
                    type="submit" 
                    style={{
                      marginTop: "15px",
                      padding: "12px",
                      border: "none",
                      borderRadius: "8px",
                      backgroundColor: "#007bff",
                      color: "white",
                      fontWeight: "600",
                      cursor: "pointer",
                      transition: "0.3s"
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#0056b3"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#007bff"}
                  >
                    Submit
                  </button>
                </Form>
              </div>              
              )}
            </Formik>
          )}
        </div>

        {/* Courses display */}
        <div>
          {adminAllCourses.length > 0 ? (
            <div className="card_div" style={{ display: "flex" }}>
              {adminAllCourses.map((single_course, idx) => (
                <div
                  key={idx}
                  className="course_div"
                  style={{ border: "1px solid black" }}
                >
                  <div className="C_image_div">
                    <img
                      id="c_image"
                      width="100%"
                      height="100%"
                      src={single_course.c_image}
                      alt="course_image"
                    />
                  </div>
                  <h4 className="course_name">{single_course.course_name}</h4>
                  <p className="course_author">{single_course.author}</p>
                  <h4 className="price">₹ {single_course.price}</h4>
                  <button id='add_to_cart' onClick={()=>navigate('/CourseOverview',{ state: { course: single_course } }) }>Course info</button>
                  <button id='add_to_cart' onClick={() => deleteCourseById(single_course.id)}
                  >Delete Course</button>
                </div>
              ))}
            </div>
          ) : (
            <h4>You have not added any courses yet. Please add a course to get started</h4>
          )}
        </div>
      </div>
    </div>
  );
}
