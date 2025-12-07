import React from "react";
import { useParams, Link } from "react-router-dom";
import styles from "../App.module.css";

const products = [
  { id: 1, name: "Milano", file: "shirt1.jpeg", meta: "Urban Classic", price: "₹1,799" },
  { id: 2, name: "Bordeaux", file: "shirt2.jpeg", meta: "Premium Formal", price: "₹1,999" },
  { id: 3, name: "Oslo", file: "shirt3.jpeg", meta: "Smart Travel Wear", price: "₹1,899" },
  { id: 4, name: "Napoli", file: "shirt4.jpeg", meta: "Slim Trend Fit", price: "₹1,749" },
  { id: 5, name: "Madrid", file: "shirt5.jpeg", meta: "Street Smart", price: "₹1,699" },
  { id: 6, name: "Berlin", file: "shirt6.jpeg", meta: "Modern Minimal", price: "₹1,899" },
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2 style={{ marginTop: "100px", textAlign: "center" }}>Product not found</h2>;
  }

  return (
    <section className={styles.productDetailsWhite}>
      <div className={styles.detailsWrap}>
        <img
          src={`/${product.file}`}
          alt={product.name}
          className={styles.detailsImg}
        />

        <div className={styles.detailsInfo}>
          <Link to="/" className={styles.backLinkTop}>← Back</Link>

          <h2 className={styles.detailsTitle}>{product.name}</h2>
          <p className={styles.detailsMeta}>{product.meta}</p>
          <p className={styles.detailsPrice}>{product.price}</p>

          <p className={styles.detailsDesc}>
            Premium cotton blend shirt designed for all-day comfort. Tailored for a sharp
            silhouette that works from weekday office to weekend plans.
          </p>

          <a
            href={`https://wa.me/919004909051?text=Hi,%20I%20want%20to%20order%20the%20${encodeURIComponent(
              product.name
            )}%20shirt%20from%20Attract.`}
            target="_blank"
            rel="noreferrer"
            className={styles.primaryBtn}
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
