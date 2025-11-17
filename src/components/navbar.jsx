import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from '../assets/Logo.svg';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Navbar(props){
    let isLoggedIn=props.isLoggedIn;
    let setIsLoggedIn=props.setIsLoggedIn;
    return(
        <div className='flex text-white justify-evenly'>
            <Link to="/">
                <img src={Logo} alt="Logo here" className="w-40 h-[100px]" loading='lazy'></img>
            </Link>
            <nav className="flex">
                <ul className='flex text-xl mt-10 space-x-4'>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/">About</Link>
                    </li>
                    <li>
                        <Link to="/">Contact</Link>
                    </li>
                </ul>
            </nav>
            <div id="Button" className="flex space-x-4 mt-2 bg-[#0a0a0a] p-6">
    
                {                       // This section runs only when isLoggedIn is marked as false
                    !isLoggedIn && 
                    <Link to="login">
                        <button className="bg-[#111827] text-xl  px-4 py-2 rounded-md text-gray-300 border border-gray-700 hover:bg-[#1f2937] active:bg-[#0f172a] transition">Log In</button>
                    </Link>
                }       

                {   
                    !isLoggedIn &&
                    <Link to="signUp">
                        <button className="bg-[#111827] text-xl  px-4 py-2 rounded-md text-gray-300 border border-gray-700 hover:bg-[#1f2937] active:bg-[#0f172a] transition" >SignUp</button>
                    </Link>
                }
                { 
                    isLoggedIn &&
                    <Link to="/">
                        <button className='bg-[#111827] text-xl  px-4 py-2 rounded-md text-gray-300 border border-gray-700 hover:bg-[#1f2937] active:bg-[#0f172a] transition'
                                onClick={()=>{
                                    setIsLoggedIn(false);
                                    toast.success("Logged Out!");
                                }}
                        >Log Out</button>
                    </Link>
                }
                {   
                    isLoggedIn && 
                    <Link to="/dashBoard">
                        <button className='bg-[#111827] text-xl  px-4 py-2 rounded-md text-gray-300 border border-gray-700 hover:bg-[#1f2937] active:bg-[#0f172a] transition'>DashBoard</button>
                    </Link>
                }
            </div>

        </div>
    )
}

export default Navbar;