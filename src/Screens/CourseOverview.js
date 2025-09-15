import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CourseOverview.css";

export default function CourseOverview() {
  const location = useLocation();
  const navigate = useNavigate();
  const { course } = location.state || {};

  if (!course) {
    return <p style={{ textAlign: "center" }}>No course selected.</p>;
  }

  return (
    <div style={{display:'flex', justifyContent:'center'}}>
    <div className="course-container">
      <button
        style={{
          margin: "10px",
          padding: "6px 12px",
          background: "gray",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1>{course.course_name}</h1>
      <p>{course.course_desc}</p>
      <h3>Author: {course.author}</h3>
      <h4>Price: ₹ {course.price}</h4>
      <img
        src={course.c_image}
        alt={course.course_name}
        style={{ width: "300px", borderRadius: "8px" }}
      />
    <br></br>
      <button
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Enroll Now
      </button>
    </div>

    <div id=''>

    <div className="instructor-card">
            <img
              src="https://www.usetiful.com/build/images/web/feature8.png"
              alt="Instructor"
              className="instructor-img"
            />
            <h3>Author: {course.author}</h3>
            <p className="instructor-role">Expert Data Scientist</p>
            <button className="enroll-btn">Enroll Now</button>
            <p className="guarantee">30-Day Money-Back Guarantee</p>
          </div>


    <div className="card">
            <h2 className="card-heading">Course Overview</h2>
            <p>
              This course is designed for individuals seeking to enhance their
              data analysis skills using Python. Through hands-on projects and
              real-world examples, you’ll gain proficiency in data manipulation,
              statistical analysis, and effective data visualization.
            </p>
          </div>
          
    <div className="card">
            <h2 className="card-heading">What You'll Learn</h2>
            <ul className="learn-list">
              <li>✔ Master data manipulation with Pandas</li>
              <li>✔ Perform statistical analysis using SciPy</li>
              <li>✔ Create compelling data visualizations with Matplotlib and Seaborn</li>
            </ul>
          </div> 
    <h2 className="card-heading">Course Modules</h2>
            <ul className="module-list">
              <li>📘 Module 1: Introduction to Python for Data Analysis</li>
              <li>📘 Module 2: Data Cleaning and Transformation</li>
              <li>📘 Module 3: Statistical Analysis Techniques</li>
              <li>📘 Module 4: Data Visualization Best Practices</li>
              <li>📘 Module 5: Advanced Topics and Case Studies</li>
            </ul>
    </div>



{/* Flex div  */}
    </div>
  );
}
