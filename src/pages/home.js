import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import Maincontent from "../comp/Maincontent";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { sendEmailVerification } from "firebase/auth";

const Home = () => {
  const [user, loading, error] = useAuthState(auth);
  console.log(user);
  const sendEmail = () => {
    sendEmailVerification(auth.currentUser).then(() => {
      // Email verification sent!
      console.log("Send a user a verification email");
    });
  };
  if (loading) {
    return (
      <div>
        <header />
        <main className="load">
          <p>loading .........</p>
        </main>
        <footer />
      </div>
    );
  }
  if (error) {
    return (
      <div>
        <p>Error :{error}</p>
      </div>
    );
  }
  if (user) {
    if (user.emailVerified) {
      return (
        <div>
          <Helmet>
            <title>Home page</title>
          </Helmet>
          <Header />
          <main>
            welcome :{user.displayName}
            <span></span>
          </main>
          <Footer />
        </div>
      );
    }

    if (!user.emailVerified) {
      return (
        <div>
          <Helmet>
            <title>Home page</title>
          </Helmet>
          <Header />
          <main>
            welcome :{user.displayName}
            <span>🧡</span>
            <p className="pro">please verify your email to continue</p>
            <button
              onClick={() => {
                sendEmail();
              }}
              className="delete"
            >
              send email
            </button>
          </main>
          <Footer />
        </div>
      );
    }
  }
  if (!user) {
    return (
      <div>
        <Header />
        {user && <Maincontent NamePage="HOME" designer="ahmad" />}
        <main>
          <p className="cls">
            please{" "}
            <Link style={{ fontSize: "30px" }} to="/signin">
              sign in
            </Link>{" "}
            to continue <span>🧡</span>
          </p>
        </main>

        <Footer />
      </div>
    );
  }
};

export default Home;
