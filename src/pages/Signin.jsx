import React from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';
import { Link } from "react-router";
import { Helmet } from 'react-helmet-async';
const Signin = () => {
    return (
        <div> <Helmet>
                    <title>Sign in page</title>
                  </Helmet>
   <Header/>
  <main>
    <form action="">
        
        <input required type="email" />
        <input required type="password" />
        <button>Signup</button>
        <p className='account'>Do not have account <Link to="/Signup">Sign up</Link></p>
    </form>
  </main>
  <Footer/>
        </div>
    );
}

export default Signin;
