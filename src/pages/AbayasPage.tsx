import React from "react";
import { useNavigate } from "react-router-dom";
import abayas from "../data/abayas";

const styles: Record<string, React.CSSProperties> = {
  pageContainer: {
    maxWidth: 1200,
    margin: "2rem auto",
    padding: "1rem",
    paddingTop: 120,
    fontFamily: "'Arial', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  pageTitle: {
    fontSize: "2.5rem",
    fontWeight: 700,
    marginBottom: "3rem",
    borderRadius: 20,
    border: "1px solid #000",
    padding: "0.5rem 2rem",
    fontFamily: "'Dancing Script', cursive",
    userSelect: "none",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "2rem",
    width: "100%",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    border: "2px solid #000", // solid black frame
    borderRadius: 12,
    boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
    overflow: "hidden",
    backgroundColor: "#fff",
    minHeight: 520,
    paddingBottom: 16,
  },
  productImage: {
    width: "100%",
    height: 320,
    objectFit: "cover",
    cursor: "default", // not clickable
  },
  productNameContainer: {
    marginTop: 10,
    borderRadius: 30,
    border: "1px solid #000",
    padding: "0.25rem 1rem",
    maxWidth: "80%",
    textAlign: "center",
  },
  productName: {
    fontSize: "1.3rem",
    fontWeight: 600,
    fontFamily: "'Dancing Script', cursive",
    margin: 0,
    color: "#333",
    userSelect: "none",
  },
  separator: {
    width: "90%",
    height: 1,
    backgroundColor: "#000",
    margin: "10px auto",
  },
  buttonsContainer: {
    display: "flex",
    gap: "1rem",
    marginTop: 12,
    width: "80%",
    justifyContent: "center",
  },
  buttonBuyNow: {
    backgroundColor: "#000",
    color: "#fff",
    border: "1px solid #fff",
    padding: "0.6rem 1.2rem",
    borderRadius: 20,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "1.1rem",
    userSelect: "none",
    fontFamily: "'Dancing Script', cursive",
    textDecoration: "none",
    flex: 1,
    textAlign: "center",
  },
  buttonSeeDetails: {
    backgroundColor: "#fff",
    color: "#000",
    border: "1px solid #000",
    padding: "0.6rem 1.2rem",
    borderRadius: 20,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "1.1rem",
    userSelect: "none",
    fontFamily: "'Dancing Script', cursive",
    textDecoration: "none",
    flex: 1,
    textAlign: "center",
  },
  rowSpacer: {
    height: "3rem",
  },
};

const AbayasPage: React.FC = () => {
  const navigate = useNavigate();

  const handleBuyNowClick = () => {
    window.open("https://whatsapp.com", "_blank", "noopener,noreferrer");
  };

  const handleSeeDetailsClick = (id: string) => {
    navigate(`/review/abayas/${id}`);
  };

  // Split abayas into rows of 4 products each
  const chunkedAbayas = [];
  for (let i = 0; i < abayas.length; i += 4) {
    chunkedAbayas.push(abayas.slice(i, i + 4));
  }

  return (
    <div style={styles.pageContainer}>
      <h1 style={styles.pageTitle}>Abayas Collection</h1>

      {chunkedAbayas.map((productsChunk, idx) => (
        <React.Fragment key={idx}>
          <div style={styles.gridContainer}>
            {productsChunk.map((product) => (
              <div key={product.id} style={styles.card}>
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={styles.productImage}
                  loading="lazy"
                  draggable={false}
                />
                <div style={styles.separator} />
                <div style={styles.productNameContainer}>
                  <h2 style={styles.productName}>{product.name}</h2>
                </div>
                <div style={styles.separator} />
                <div style={styles.buttonsContainer}>
                  <button style={styles.buttonBuyNow} onClick={handleBuyNowClick}>
                    Buy Now
                  </button>
                  <button
                    style={styles.buttonSeeDetails}
                    onClick={() => handleSeeDetailsClick(product.id)}
                  >
                    See Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          {idx !== chunkedAbayas.length - 1 && <div style={styles.rowSpacer} />}
        </React.Fragment>
      ))}
    </div>
  );
};

export default AbayasPage;