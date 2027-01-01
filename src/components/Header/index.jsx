// Dependencies
import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import styles from "./Header.module.scss";

function Header() {
  // State
  let { user, logoutUser } = useContext(AuthContext),
    location = useLocation();

  // If the user is logged in and it is not the login view
  if (user && !(location.pathname === "/login")) {
    return (
      <header className={styles.header}>
        <div className={styles.branding}>
          <Link to={"/"}>
            <img className={styles.branding__image} src={`${import.meta.env.BASE_URL}media/branding.svg`} alt="" />
            Stockpile
          </Link>
          <span className={styles.beta}>Beta</span>
        </div>
        <nav className={styles.nav}>
          <Link to="/" className={styles.nav_link}>
            Home
          </Link>
          <Link to="/stockpiles" className={styles.nav_link}>
            Stockpiles
          </Link>
          <Link to="/symbols" className={styles.nav_link}>
            Symbols
          </Link>
          <Link to="/profile" className={styles.nav_link}>
            Profile
          </Link>
          <button type="button" className={styles.nav_link} data-contact-open>
            Contact
          </button>
          <button onClick={logoutUser} className={styles.nav_link}>
            Logout
          </button>
        </nav>
      </header>
    );
  } else {
    return (
      <header className={styles.header}>
        <h1 className={styles.branding}>
          <img className={styles.branding__image} src={`${import.meta.env.BASE_URL}media/branding.svg`} alt="" />
          Stockpile
          <span className={styles.beta}>Beta</span>
        </h1>
        <nav className={styles.nav}>
          <button type="button" className={styles.nav_link} data-contact-open>
            Contact
          </button>
        </nav>
      </header>
    );
  }
}

export default Header;
