import './App.css'
import Navbar from './components/navbar'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Login from './pages/login'
import Signup from './pages/signup'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function App() {
  const [isLoggedIn,setIsLoggedIn]=useState(false);
  return (
    <div className='bg-black h-screen w-screen'>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}/>
      <Routes>
          <Route path="/" element={<Home/>}/>
            <Route path="/login" element={<Login setLoggedIn={setIsLoggedIn}/>}/>
            <Route path="/signUp" element={<Signup setLoggedIn={setIsLoggedIn}/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/> 
      </Routes>
    </div>
  )
}

export default App
