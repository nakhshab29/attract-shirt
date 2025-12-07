import React from "react";
import { Link } from "react-router-dom";
import styles from "../App.module.css";

const products = [
  { id: 1, name: "Milano", file: "shirt1.jpeg" },
  { id: 2, name: "Bordeaux", file: "shirt2.jpeg" },
  { id: 3, name: "Oslo", file: "shirt3.jpeg" },
  { id: 4, name: "Napoli", file: "shirt4.jpeg" },
  { id: 5, name: "Madrid", file: "shirt5.jpeg" },
  { id: 6, name: "Berlin", file: "shirt6.jpeg" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section id="top" className={styles.hero}>
        <h1 className={styles.heroTitle}>ATTRACT</h1>
        <p className={styles.heroSub}>
          Premium Shirt Edition — Wear the Confidence
        </p>
        <a
          href="https://wa.me/919004909051"
          className={styles.heroBtn}
          target="_blank"
          rel="noreferrer"
        >
          Order Now
        </a>
      </section>

      {/* SHIRTS SECTION */}
      <section id="shirts" className={styles.section}>
  <div className={styles.sectionInner}>
    <h2 className={styles.sectionTitle}>Featured Shirts</h2>

    <div className={styles.grid}>
      {products.map((p) => (
        <Link key={p.id} to={`/product/${p.id}`}>
          <div className={styles.card}>
            <img src={`/${p.file}`} alt={p.name} />
            <div className={styles.cardName}>{p.name}</div>
          </div>
        </Link>
      ))}
    </div>
  </div>
</section>

     

      {/* ABOUT SECTION (FULL-WIDTH BLACK, JUST ABOVE FOOTER) */}
      <section id="about" className={styles.aboutSection}>
        <h2 className={styles.sectionTitle}>About Attract</h2>
        <p className={styles.aboutText}>
          Designed in Mumbai — Crafted for daily confidence.
        </p>
      </section>

      {/* FOOTER (BLACK) */}
      <footer className={styles.footer}>
        <div>© {new Date().getFullYear()} Attract — All Rights Reserved.</div>
        <div>Developed by Nakhshab</div>
      </footer>
    </>
  );
}
