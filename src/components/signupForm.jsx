import React, { useState } from "react";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import { AiOutlineEye } from "react-icons/ai";
import { ToastContainer,toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function SignupForm(props){
    const navigate=useNavigate();
    const [formData,setFormData]=useState({firstName:"",lastName:"",email:"",password:"",confirmPassword:""});
    function changeHandler(event){
        const {name,value}=event.target;
        setFormData((previousData)=>{
            return{
                ...previousData,
                [name]:value
            }
        })
    }
    const [showPassword,setShowPassword]=useState(false);
    function showPasswordHandler(){
        setShowPassword((previous)=>!previous)
    }
    function submitHandler(event){
        event.preventDefault();
        if(formData.password!=formData.confirmPassword){
            toast.error("Passwords do not match");
            return;
        }
        toast.success("Account created successfully");
        props.setLoggedIn(true);
        console.log("Finally printing form data:");
        console.log(formData);
        const accountData={
            ...formData
        }
        navigate("/dashboard");
    }
    return(
        <div>
            {/* Student instrctor tab  */}
            <div>
                <button>
                    Student
                </button>
                <button>
                    Instructor
                </button>
            </div>
            {/* form  */}
            <form onSubmit={submitHandler}>

                <div>
                    <label>
                        <p>First Name <sup>*</sup></p>
                        <input
                            required
                            type="text" 
                            name="firstName"
                            onChange={changeHandler}
                            value={formData.firstName}
                            placeholder="Enter First Name"
                        ></input>
                    </label>

                    <label>
                        <p>Last Name <sup>*</sup></p>
                        <input
                            required
                            type="text" 
                            name="lastName"
                            onChange={changeHandler}
                            value={formData.lastName}
                            placeholder="Enter Last Name"
                        ></input>
                    </label>
                </div>

                <div>
                    <label>
                        <p>Email<sup>*</sup></p>
                        <input
                            required
                            type="email" 
                            name="email"
                            onChange={changeHandler}
                            value={formData.email}
                            placeholder="Enter Email"
                        ></input>
                    </label>
                </div>

                <div>
                    <label>
                        <p>Password<sup>*</sup></p>
                        <input
                            required
                            type={showPassword? ("text"):("password")} 
                            name="password"
                            onChange={changeHandler}
                            value={formData.password}
                            placeholder="Enter Password"
                        ></input>
                        <span onClick={showPasswordHandler}>
                            {showPassword ? (<AiOutlineEyeInvisible/>) : (<AiOutlineEye/>) }
                        </span>
                    </label>

                    <label>
                        <p>Confirm Password<sup>*</sup></p>
                        <input
                            required
                            type={showPassword? ("text"):("password")} 
                            name="confirmPassword"
                            onChange={changeHandler}
                            value={formData.confirmPassword}
                            placeholder="Confirm Your Password"
                        ></input>
                        <span onClick={showPasswordHandler}>
                            {showPassword ? (<AiOutlineEyeInvisible/>) : (<AiOutlineEye/>) }
                        </span>
                    </label>

                </div>
                
                <div>
                    <button>
                        Create Account
                    </button>
                </div>

                <div>
                    <div></div>
                    <p>OR</p>
                    <div></div>
                </div>

                <div>
                    <button>Sign in with Google</button>
                </div>
                
            </form>
        </div>
    )
}

export default SignupForm;