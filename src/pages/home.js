import React from 'react';
import Header from '../comp/Header';
import Footer from '../comp/Footer';
import Maincontent from '../comp/Maincontent';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../firebase/config';
import { Link} from "react-router-dom";
const Home = () => {
     const [user, loading, error] = useAuthState(auth);
     console.log(user);
    return (
        <div>
  <Header/>
  {user &&  <Maincontent NamePage="HOME" designer="ahmad"/>}
  {!user && <main>
    <p className='cls'>
        please <Link style={{fontSize:"30px"}} to="/signin">sign in</Link> to continue <span>🧡</span>
    </p>
  </main>
  }
  
  <Footer/>
        </div>
    );
}

export default Home;
