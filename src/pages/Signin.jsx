import  { useState } from 'react';
import React from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';
import { Link } from "react-router";
import { Helmet } from 'react-helmet-async';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase/config';
const Signin = () => {
   const [ email , setEmail] = useState("");
  const [ password , setPassword] = useState("");
    return (
        <div> <Helmet>
                    <title>Sign in page</title>
                  </Helmet>
   <Header/>
  <main>
    <form action="">
        {}
        <input onChange={(eo) => {
          setEmail(eo.target.value)
        }}
         required type="email" />
        <input onChange={(eo) => {
          setPassword(eo.target.value)
        }}
         required type="password" />
        <button onClick={(eo) => {
          eo.preventDefault();
          signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    // ...
    console.log("doneeeeeeeeee")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage)
  });
        }}>Signin</button>
        <p className='account'>Do not have account <Link to="/Signup">Sign up</Link></p>
    </form>
  </main>
  <Footer/>
        </div>
    );
}

export default Signin;
