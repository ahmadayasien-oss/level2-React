import React from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';
import Maincontent from '../comp/Maincontent';
import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { useNavigate } from "react-router";
import { Link, NavLink } from "react-router-dom";


const Html = () => {
     let navigate = useNavigate();
      const [user, loading, error] = useAuthState(auth);

     useEffect(() => {
    if(!user){
        navigate("/")
    }
  },[]);
    return (
        <div>
              <Helmet>
                    <title>About page</title>
                  </Helmet>
   <Header/>
   {user && <main> 
    welcome :{user.displayName}
    </main>}
    {!user && <main> <p className='cls'>
         please <Link style={{fontSize:"30px"}} to="/signin">sign in</Link> to continue <span>🧡</span>
         </p>
        </main>}
  <Maincontent NamePage="HTML" designer="ahmad"/>
  <Footer/>
        </div>
    );
}

export default Html;
