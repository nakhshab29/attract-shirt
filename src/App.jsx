import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import styles from "./App.module.css";

function Navbar() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const goHomeAndScroll = (sectionId) => {
    setMobileMenuOpen(false); // Close menu on navigation
    navigate("/");

    // wait for Home to render
    setTimeout(() => {
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 100);
  };

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={styles.navbar}>
      <button
        className={styles.navLogo}
        onClick={() => goHomeAndScroll("top")}
      >
        ATTRACT
      </button>

      {/* Hamburger Icon */}
      <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
        <span className={styles.bar}></span>
      </button>

      {/* Desktop Menu */}
      <div className={`${styles.navRight} ${styles.desktopMenu}`}>
        <button
          className={styles.navItem}
          onClick={() => goHomeAndScroll("shirts")}
        >
          Shirts
        </button>
        <button
          className={styles.navItem}
          onClick={() => goHomeAndScroll("about")}
        >
          About
        </button>

        <a
          href="https://wa.me/919004909051"
          target="_blank"
          rel="noreferrer"
          className={styles.whatsappBtn}
        >
          WhatsApp
        </a>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${mobileMenuOpen ? styles.open : ""}`}>
        <button className={styles.closeBtn} onClick={toggleMenu}>&times;</button>
        <button
          className={styles.mobileNavItem}
          onClick={() => goHomeAndScroll("shirts")}
        >
          Shirts
        </button>
        <button
          className={styles.mobileNavItem}
          onClick={() => goHomeAndScroll("about")}
        >
          About
        </button>
        <a
          href="https://wa.me/919004909051"
          target="_blank"
          rel="noreferrer"
          className={styles.whatsappBtnMobile}
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
