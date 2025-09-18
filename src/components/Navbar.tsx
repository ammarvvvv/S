import React, { useEffect, useState } from "react";

const styles: Record<string, React.CSSProperties> = {
  navbar: {
    width: "100%",
    backgroundColor: "#000",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: 120, // large initial height
    boxSizing: "border-box",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 1000,
    transition: "height 0.3s ease",
  },
  navbarScrolled: {
    height: 70, // smaller height when scrolled
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
  logo: {
    height: "90%", // responsive height relative to navbar height
    objectFit: "contain",
    transition: "height 0.3s ease",
  },
  logoScrolled: {
    height: 50,
  },
};

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50 && !scrolled) {
        setScrolled(true);
      } else if (window.scrollY <= 50 && scrolled) {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <nav
      style={{
        ...styles.navbar,
        ...(scrolled ? styles.navbarScrolled : {}),
      }}
    >
      <img
        src={'../assets/logo/solafa.png'}
        alt="Solafa Logo"
        style={{
          ...styles.logo,
          ...(scrolled ? styles.logoScrolled : {}),
        }}
        loading="lazy"
        draggable={false}
      />
    </nav>
  );
};

export default Navbar;