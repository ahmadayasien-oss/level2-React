import React from 'react';
import { Helmet } from 'react-helmet-async';

import Header from '../comp/Header';
import Footer from '../comp/Footer';
import Maincontent from '../comp/Maincontent';
import { useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { useNavigate } from "react-router";

const Css = () => {
     let navigate = useNavigate();
          const [user, loading, error] = useAuthState(auth);
    
         useEffect(() => {
        if(!user){
            navigate("/")
        }
      });
    return (
        <div>
             <Helmet>
        <title>Css page</title>
        <meta name='discription' content='cssssss'/>
      

      </Helmet>

       <Header/>
  <Maincontent NamePage="CSS" designer="ahmad"/>
  
  <Footer/>
        </div>
    );
}

export default Css;
