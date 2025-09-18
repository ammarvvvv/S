import React from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

const styles: Record<string, React.CSSProperties> = {
  footer: {
    width: "100%",
    padding: "0.5rem 3rem",
    borderTop: "1px solid #ccc",
    marginTop: "2rem",
    backgroundColor: "#000",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxSizing: "border-box",
  },
  logo: {
    height: 100, // bigger height
    width: 200, // wider width
    objectFit: "contain",
    userSelect: "none",
  },
  socialIcons: {
    display: "flex",
    gap: "1rem",
  },
  socialIconLink: {
    width: 36, // smaller square
    height: 36,
    borderRadius: 12,
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#000",
    textDecoration: "none",
    cursor: "pointer",
    fontSize: 18, // smaller icon size
    userSelect: "none",
    transition: "background-color 0.3s ease",
  },
};

const Footer: React.FC = () => {
  return (
    <footer style={styles.footer}>
      <img
        src={'../assets/logo/solafa.png'}
        alt="Solafa Logo"
        style={styles.logo}
        loading="lazy"
        draggable={false}
      />
      <div style={styles.socialIcons}>
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.socialIconLink}
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.socialIconLink}
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.socialIconLink}
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <a
          href="https://www.tiktok.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.socialIconLink}
          aria-label="TikTok"
        >
          <FaTiktok />
        </a>
      </div>
    </footer>
  );
};

export default Footer;