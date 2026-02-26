import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import { useNavigate } from 'react-router';

const Wishlist = () => {
  const navigate = useNavigate();

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Wishlist</h1>
            <p className="text-gray-600">Save products for later</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/buyer/browse')}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-lg"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Browse Products</span>
          </motion.button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <EmptyState
            icon={Heart}
            title="Your Wishlist is Empty"
            description="Start adding products you love to your wishlist"
            action={() => navigate('/buyer/browse')}
            actionLabel="Browse Products"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Wishlist;
