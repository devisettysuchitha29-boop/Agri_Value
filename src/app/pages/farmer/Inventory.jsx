import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, TrendingDown, AlertTriangle } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import StatCard from '../../components/StatCard';

const Inventory = () => {
  const stats = [
    { icon: ShoppingBag, title: 'Total Items', value: '0', gradient: 'from-blue-500 to-blue-700' },
    { icon: TrendingDown, title: 'Low Stock Items', value: '0', gradient: 'from-amber-500 to-amber-700' },
    { icon: AlertTriangle, title: 'Out of Stock', value: '0', gradient: 'from-red-500 to-red-700' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-gray-600 mb-8">Track and manage your product inventory</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Inventory Overview</h2>
          <EmptyState
            icon={ShoppingBag}
            title="No Inventory Data"
            description="Your product inventory will be tracked and displayed here"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Inventory;
