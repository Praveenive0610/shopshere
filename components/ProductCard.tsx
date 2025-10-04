import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="bg-white border rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <Link to={`/products/${product.id}`} className="block">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className="w-full h-48 object-cover" 
          loading="lazy"
        />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-text-primary mb-2 truncate">
          <Link to={`/products/${product.id}`} className="hover:text-primary">{product.name}</Link>
        </h3>
        <div className="flex items-center mb-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500 ml-2">({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline mb-4">
          <span className="text-xl font-bold text-primary">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through ml-2">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>
        <div className="mt-auto">
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-secondary text-white font-bold py-2 px-4 rounded-md hover:bg-secondary-dark transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;