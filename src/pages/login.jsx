import React from 'react';
import Template from '../components/template';
import LoginImage from '../assets/login.png';


function Login({setLoggedIn}){
    return(
        <Template
            title="Welcome Back"
            description1="Build Skills for today, tommorow and beyond"
            description2="Education to future-proof your career"
            image={LoginImage}
            formType="login"
            setLoggedIn={setLoggedIn}
        />

    )
}

export default Login;