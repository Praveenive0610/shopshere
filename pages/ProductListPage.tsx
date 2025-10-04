
import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

const ProductListPage: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    brand: 'all',
    price: 'all',
    rating: 0,
    search: searchParams.get('search') || '',
  });
  const [sort, setSort] = useState('popular');

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: name === 'rating' ? Number(value) : value }));
  };

  const filteredAndSortedProducts = useMemo(() => {
    let products: Product[] = [...PRODUCTS];

    if (filters.search) {
      products = products.filter(p => p.name.toLowerCase().includes(filters.search.toLowerCase()));
    }
    if (filters.category !== 'all') {
      products = products.filter(p => p.category === filters.category);
    }
    // More filter logic would go here (brand, price, rating)

    switch (sort) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'latest':
        products.reverse(); // simple latest sort
        break;
      case 'popular':
      default:
        products.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return products;
  }, [filters, sort]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">
        {filters.search ? `Results for "${filters.search}"` : "All Products"}
      </h1>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full md:w-1/4">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold mb-4 border-b pb-2">Filters</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                <select id="category" name="category" value={filters.category} onChange={handleFilterChange} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md">
                  <option value="all">All</option>
                  {CATEGORIES.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
              </div>
              {/* Add more filters for brand, price, rating here */}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="w-full md:w-3/4">
          <div className="flex justify-between items-center mb-4 bg-white p-4 rounded-lg shadow-sm">
            <span className="text-gray-600">{filteredAndSortedProducts.length} products found</span>
            <div>
              <label htmlFor="sort" className="mr-2 text-sm">Sort by:</label>
              <select id="sort" name="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="border-gray-300 rounded-md">
                <option value="popular">Popularity</option>
                <option value="latest">Latest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
          {filteredAndSortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
             <div className="text-center py-12">
                <p className="text-xl text-gray-500">No products found matching your criteria.</p>
             </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListPage;
