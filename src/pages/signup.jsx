import React from 'react';
import Template from '../components/template';
import signUpImage from '../assets/signup.png';

// title,description1,description2,image,formType,setLoggedIn

function SignUp({setLoggedIn}){
    return(
        <Template
            title="Join the millions learning to code With Study Notion for free"
            description="Build Skills for today, tommorow, and beyond."
            description2="Education to future-proof your career"
            image={signUpImage}
            formType="signup"
            setLoggedIn={setLoggedIn}
        />
    )
}

export default SignUp;