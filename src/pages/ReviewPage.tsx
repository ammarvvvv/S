import React from 'react';
import { useParams } from 'react-router-dom';
import abayas from '../data/abayas';
import niqab from '../data/niqab';
import scarves from '../data/scarves';
import capes from '../data/capes';
import type { Product } from '../data/types';

const collections: Record<string, Product[]> = {
  abayas,
  niqab,
  scarves,
  capes,
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    maxWidth: 1100, // reduced width a bit to bring content closer
    margin: '2rem auto',
    paddingTop: 120,
    gap: '1.5rem', // smaller gap between panes
    height: '80vh',
    fontFamily: "'Arial', sans-serif",
    position: 'relative',
  },
  leftPane: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginLeft: '1rem', // push content a bit left
  },
  rightPane: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: '-12rem', // shift image left
  },
  verticalLine: {
    position: 'absolute',
    top: 120,
    bottom: 0,
    left: '50%',
    width: 2,
    backgroundColor: '#000',
    transform: 'translateX(-50%)',
  },
  productImage: {
    height: '100%',
    width: 'auto',
    borderRadius: 10,
    objectFit: 'contain',
  },
  productInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: 400,
  },
  productName: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    padding: '0.5rem 1rem',
    border: '1px solid #ccc',
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
  },
  productPrice: {
    fontSize: '1.5rem',
    fontWeight: 600,
    color: '#555',
    padding: '0.5rem 1rem',
    border: '1px solid #ccc',
    borderRadius: 12,
    backgroundColor: '#f9f9f9',
    width: 'fit-content',
  },
  sizesContainer: {
    display: 'flex',
    gap: '0.75rem',
  },
  sizeCircle: {
    width: 40,
    height: 40,
    borderRadius: '50%',
    backgroundColor: '#eee',
    color: '#333',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    userSelect: 'none',
    fontWeight: 600,
    border: '2px solid black',
  },
  detailsBox: {
    padding: '1rem',
    border: '1px solid #ddd',
    borderRadius: 8,
    height: 200,
    overflowY: 'auto',
    color: '#444',
    lineHeight: 1.5,
  },
  buyButton: {
    backgroundColor: '#000',
    color: '#fff',
    padding: '1rem 0',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontWeight: 700,
    textAlign: 'center',
    userSelect: 'none',
    marginTop: 'auto',
    textDecoration: 'none',
  },
};

const ReviewPage: React.FC = () => {
  const { collection, id } = useParams<{ collection: string; id: string }>();
  const productList = collection ? collections[collection] : undefined;

  const product = productList?.find((p) => p.id === id);

  if (!product) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Product not found.</div>;
  }

  return (
    <div style={styles.container}>
      {/* Vertical Line Divider */}
      <div style={styles.verticalLine}></div>

      {/* Left Pane (image) */}
      <div style={styles.rightPane}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={styles.productImage}
          loading="lazy"
        />
      </div>

      {/* Right Pane (product info) */}
      <div style={{ ...styles.leftPane, ...styles.productInfo }}>
        <h1 style={styles.productName}>{product.name}</h1>
        <p style={styles.productPrice}>{product.price}</p>

        <div style={styles.sizesContainer}>
          {product.sizes.map((size) => (
            <div key={size} style={styles.sizeCircle}>
              {size}
            </div>
          ))}
        </div>

        <div style={styles.detailsBox}>
          <p>{product.description}</p>
        </div>

        <a
          href="https://whatsapp.com"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.buyButton}
        >
          Buy Now
        </a>
      </div>
    </div>
  );
};

export default ReviewPage;