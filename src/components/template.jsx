import React from "react";
import Frame from "../assets/frame.png";
import Login from "../assets/login.png";
import SignUpForm from "./signupForm";
import LoginForm from "./loginForm";

function Template({title,description1,description2,image,formType,setLoggedIn}){
    return(
        <div className="text-white w-11/12 flex max-w-[1160px] py-12 mx-auto  gap-y-0 px-12 justify-between">

            <div className="space-y-2">
                <h1 className="text-3xl font-semibold">{title}</h1>
                <p className="flex flex-col space-y-1">
                    <span className="text-gray-300">{description1}</span>
                    <span className="text-blue-300">{description2}</span>
                </p>
                {
                    formType === "signup" ? (<SignUpForm setLoggedIn={setLoggedIn}/>) : (<LoginForm setLoggedIn={setLoggedIn} />)
                }
                <div>
                    <div></div>
                    <p>OR</p>
                    <div></div>
                </div>
                <button>
                    <p>Sign In With Google</p>
                </button>
            </div>
            
            <div className="flex relative justify-center w-1/2">
                <img src={Frame} alt="frame image" width={558} height={504} loading="lazy" ></img>
                <img src={image} alt="login image" width={558} height={504} loading="lazy" className="absolute  right-[5%] top-[-3%]"></img>
            </div>
        </div>
    )
}

export default Template;