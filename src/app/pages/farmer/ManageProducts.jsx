import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Search, Plus, Edit, Trash2 } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import { useNavigate } from 'react-router';

const ManageProducts = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Products</h1>
            <p className="text-gray-600">View and manage your product listings</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/farmer/add-product')}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Add Product</span>
          </motion.button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all outline-none"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <EmptyState
            icon={Package}
            title="No Products Listed"
            description="Start by adding your first product to the marketplace"
            action={() => navigate('/farmer/add-product')}
            actionLabel="Add Product"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ManageProducts;
