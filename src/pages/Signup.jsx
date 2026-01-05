import React from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';
import { Link } from "react-router";
import { Helmet } from 'react-helmet-async';
const Signup = () => {
    return (
        <div>
                    <Helmet>
                    <title>Sign up page</title>
                  </Helmet>
   <Header/>
  <main>
    <form action="">
        <p>create new account <span>🧡</span></p>
        <input required type="email" />
        <input required type="password" />
        <button>Signup</button>
        <p className='account'>Already have an acoount <Link to="/Signin">Sign in</Link></p>
    </form>
  </main>
  <Footer/>
        </div>
    );
}

export default Signup;
