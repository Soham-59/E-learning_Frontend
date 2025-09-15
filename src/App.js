import './App.css';
import Navbar from './Navbar';
import { BrowserRouter as Router,Route,Routes } from "react-router-dom";
import First from './Screens/First';
import React, { useContext } from 'react'
import { MyContext, MyProvider } from './Context/MyContext';
import Card from './Screens/Card';
import Register from './RegisterLogins/Register';
import AdminRegister from './RegisterLogins/AdminRegister';
import AdminLogin from './RegisterLogins/AdminLogin';
import AdminDashboard from './Screens/AdminDashboard';
import MyCart from './Screens/MyCart';
import CourseOverview from './Screens/CourseOverview';

function App() {

  return (

    <Router>
      <MyProvider>
      <Routes>
      <Route path='/' element={<AdminLogin/>}></Route>
      <Route path='/admindashboard' element={<AdminDashboard/>}></Route>
      <Route path='/courseOverview' element={<CourseOverview/>}/>
      <Route path='/registration' element={<AdminRegister/>}></Route>
      <Route path='/home' element={<First/>}></Route>
      <Route path='/mycart' element={<MyCart/>}></Route>
      
      </Routes>
      </MyProvider>
    <div className="App">

    
        {/* <Card/> */}
      {/* <Navbar/> */}
      {/* <First/> */}
   

    </div>
    </Router>

  );
}

export default App;
