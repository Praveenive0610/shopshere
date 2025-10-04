import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PRODUCTS } from '../data';
import StarRating from '../components/StarRating';
import { useCart } from '../context/CartContext';
import NotFoundPage from './NotFoundPage';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images[0]);
  const { addToCart } = useCart();

  if (!product) {
    return <NotFoundPage />;
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optionally show a confirmation message
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="mb-4">
              <img src={mainImage} alt={product.name} className="w-full h-auto max-h-96 object-contain rounded-lg shadow-md" />
            </div>
            <div className="flex space-x-2">
              {product.images.map((img, index) => (
                <img 
                  key={index} 
                  src={img} 
                  alt={`${product.name} thumbnail ${index + 1}`} 
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${mainImage === img ? 'border-primary' : 'border-transparent'}`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-500 mb-4">{product.brand}</p>
            <div className="flex items-center mb-4">
              <StarRating rating={product.rating} />
              <span className="text-gray-600 ml-2">{product.reviewCount} reviews</span>
            </div>
            <p className="text-3xl font-bold text-primary mb-4">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="text-gray-700 mb-6">{product.description}</p>
            
            <div className="flex items-center mb-6">
              <label htmlFor="quantity" className="font-semibold mr-4">Quantity:</label>
              <input 
                type="number" 
                id="quantity" 
                name="quantity" 
                min="1" 
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-20 p-2 border border-gray-300 rounded-md text-center"
              />
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button onClick={handleAddToCart} className="flex-1 bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-secondary-dark transition-colors">
                Add to Cart
              </button>
              <button className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-dark transition-colors">
                Buy Now
              </button>
            </div>

             <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4 border-t pt-4">Specifications</h3>
                <ul className="space-y-2 text-gray-600">
                    {Object.entries(product.specs).map(([key, value]) => (
                        <li key={key} className="flex justify-between">
                            <span className="font-medium">{key}:</span>
                            <span>{value}</span>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;