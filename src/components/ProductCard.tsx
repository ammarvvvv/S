import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  id: string;
  name: string;
  imageUrl: string;
  collection: string; // e.g. "abayas"
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, imageUrl, collection }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/review/${collection}/${id}`);
  };

  return (
    <div onClick={handleClick} style={{ cursor: 'pointer', border: '1px solid #ccc', padding: '1rem', borderRadius: '8px' }}>
      <img src={imageUrl} alt={name} style={{ width: '100%', height: 'auto', borderRadius: '6px' }} />
      <h3>{name}</h3>
    </div>
  );
};

export default ProductCard;