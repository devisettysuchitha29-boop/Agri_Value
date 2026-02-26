import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Search, Filter, Heart } from 'lucide-react';
import EmptyState from '../../components/EmptyState';

const BrowseProducts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Products</h1>
        <p className="text-gray-600 mb-8">Discover quality agricultural products from verified farmers</p>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-2">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all outline-none"
              />
            </div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all outline-none"
            >
              <option value="all">All Categories</option>
              <option value="vegetables">Vegetables</option>
              <option value="fruits">Fruits</option>
              <option value="grains">Grains</option>
              <option value="dairy">Dairy</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium text-sm"
            >
              <Filter className="w-4 h-4 inline mr-2" />
              More Filters
            </motion.button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <EmptyState
            icon={ShoppingBag}
            title="No Products Available"
            description="Products from farmers will be displayed here"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default BrowseProducts;
