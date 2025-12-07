import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "../App.module.css";

export default function Navbar() {
  const navigate = useNavigate();

  const goToSection = (id) => {
    navigate("/"); // Step 1: Go to home

    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 300); // Wait for home page to load
  };

  return (
    <header className={styles.navbar}>
      <Link to="/" className={styles.navLogo}>ATTRACT</Link>

      <div className={styles.navRight}>
        <button onClick={() => goToSection("shirts")} className={styles.navItem}>
          Shirts
        </button>

        <button onClick={() => goToSection("about")} className={styles.navItem}>
          About
        </button>

        <a
          href="https://wa.me/919004909051"
          className={styles.whatsappBtn}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
