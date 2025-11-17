import {React} from "react";
import { useState } from "react";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { AiOutlineEye } from "react-icons/ai";
import {Link,useNavigate} from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function LoginForm({setLoggedIn}){
    const navigate = useNavigate();
    const [formData,setFormData]=useState({EmailAddress:"", PassWord:""});
    function changeHandler(event){
        const {name,type,value,checked}=event.target;
        setFormData((prevFormData)=>{
            return{ 
                ...prevFormData,
                [name]:value
            }
        })
    }
    const [showPassword,setShowPassword]=useState(false);
    function showPasswordHandler(){
        setShowPassword((previous)=>!previous);
    }
    function submitHandler(event){
        event.preventDefault();
        setLoggedIn(true)
        toast.success("Successfully Logged In");
        navigate("/dashboard");
    }
    return(
        <form onSubmit={submitHandler} >
        <div>
            <div className="space-y-3">
            <label>
                <p className="text-gray-300 text-sm">
                    Email Address <sup className="text-red-500 text-lg">*</sup>
                </p>
                <input
                type="email"
                required
                placeholder="Enter email address"
                onChange={changeHandler}
                name="EmailAddress"
                value={formData.EmailAddress}
                className="bg-[#111827] border border-gray-700 text-gray-200 placeholder-gray-500 
           rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-gray-500"
            ></input>
            </label>
            </div>
            
            <div>
            <label className="space-y-3">
                <p>
                    Password 
                </p>
                <input
                    type={showPassword ? ("text"): ("password")}
                    required
                    placeholder="Enter Password"
                    onChange={changeHandler}
                    name="PassWord"
                    value={formData.PassWord}
                    className="bg-[#111827] border border-gray-700 text-gray-200 placeholder-gray-500 
           rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-gray-500"
                ></input>
                <span onClick={showPasswordHandler}>
                    {showPassword ? (<AiOutlineEyeInvisible />): (<AiOutlineEye />) }
                </span>
                <Link to="#">
                    <p className="text-blue-300">
                        Forgot Password
                    </p>
                </Link>
            </label>
            </div>
            </div>

            <button>Sign In</button>

        </form>
    )
}

export default LoginForm;