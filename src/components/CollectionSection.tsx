import React from 'react';
import { Link } from 'react-router-dom';

interface CollectionSectionProps {
  title: string;
  imageUrl: string;
  linkTo: string;
}

const CollectionSection: React.FC<CollectionSectionProps> = ({ title, imageUrl, linkTo }) => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <Link to={linkTo} style={{ textDecoration: 'none', color: 'inherit' }}>
        <h2>{title}</h2>
        <img src={imageUrl} alt={title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: '8px' }} />
      </Link>
    </div>
  );
};

export default CollectionSection;