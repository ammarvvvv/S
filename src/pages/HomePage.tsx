import React from "react";

const styles: Record<string, React.CSSProperties> = {
  homepage: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "2rem 1rem",
    paddingTop: 160,
    fontFamily: "'Arial', sans-serif",
    color: "#222222",
    backgroundColor: "#fdfdfd",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  pageTitleContainer: {
    padding: "0.5rem 2rem",
    borderRadius: 20,
    border: "1px solid #000",
    marginBottom: "3rem",
    userSelect: "none",
  },
  pageTitle: {
    fontSize: "2.5rem",
    fontWeight: 700,
    textAlign: "center",
    color: "#4a4a4a",
    fontFamily: "'Dancing Script', cursive", // smooth girly font example, ensure font loaded in project
    lineHeight: 1.2,
  },
  cardsRow: {
    display: "flex",
    justifyContent: "center",
    gap: "2rem",
    width: "100%",
    padding: "0 1rem",
  },
  card: {
    flex: "1 1 0",
    maxWidth: 280,
    minHeight: 460,
    border: "2px solid #000", // changed to solid black border
    borderRadius: 12,
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    overflow: "hidden",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "0",
  },
  cardImage: {
    width: "100%",
    height: 320,
    objectFit: "cover",
    display: "block",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardTitleContainer: {
    marginTop: 10,
    borderRadius: 30,
    border: "1px solid #000",
    padding: "0.25rem 1rem",
    maxWidth: "80%",
  },
  cardTitle: {
    fontSize: "1.3rem",
    fontWeight: 600,
    color: "#333",
    textAlign: "center",
    fontFamily: "'Dancing Script', cursive",
    userSelect: "none",
    margin: 0,
  },
  separator: {
    width: "90%",
    height: 1,
    backgroundColor: "#000",
    margin: "10px auto",
  },
  button: {
    marginTop: 15,
    marginBottom: 15,
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    padding: "0.6rem 1.2rem",
    borderRadius: 20,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "1.1rem",
    width: "80%",
    userSelect: "none",
    textAlign: "center",
    textDecoration: "none",
    fontFamily: "'Dancing Script', cursive",
  },
};

const collections = [
  {
    title: "Abayas",
    linkTo: "/abayas",
    imageUrl: '/assets/sections/abaya.webp',
  },
  {
    title: "Capes",
    linkTo: "/capes",
    imageUrl: '/assets/sections/cape.webp',
  },
  {
    title: "Niqabs",
    linkTo: "/niqab",
    imageUrl: '/assets/sections/niqab.webp',
  },
  {
    title: "Scarves",
    linkTo: "/scarves",
    imageUrl: '/assets/sections/scarf.jpg',
  },
];

const HomePage: React.FC = () => {
  return (
    <div style={styles.homepage}>
      <div style={styles.pageTitleContainer}>
        <h1 style={styles.pageTitle}>Hijab Wear Collections</h1>
      </div>
      <div style={styles.cardsRow}>
        {collections.map((collection) => (
          <div key={collection.title} style={styles.card}>
            <img
              src={collection.imageUrl}
              alt={collection.title}
              style={styles.cardImage}
              loading="lazy"
            />
            <div style={styles.separator} />
            <div style={styles.cardTitleContainer}>
              <h2 style={styles.cardTitle}>{collection.title}</h2>
            </div>
            <div style={styles.separator} />
            <a
              href={collection.linkTo}
              style={styles.button}
            >
              Get Navigated
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;