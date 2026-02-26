import React from 'react';
import { motion } from 'motion/react';
import { Package, ShoppingCart, DollarSign, TrendingUp, Eye, Star } from 'lucide-react';
import StatCard from '../../components/StatCard';
import EmptyState from '../../components/EmptyState';

const FarmerDashboard = () => {
  const stats = [
    { icon: Package, title: 'Total Products', value: '0', gradient: 'from-green-500 to-green-700' },
    { icon: ShoppingCart, title: 'Active Orders', value: '0', gradient: 'from-blue-500 to-blue-700' },
    { icon: DollarSign, title: 'Total Earnings', value: '$0', gradient: 'from-emerald-500 to-emerald-700' },
    { icon: Eye, title: 'Profile Views', value: '0', gradient: 'from-purple-500 to-purple-700' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Farmer Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome back! Manage your farm and products.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
            <EmptyState
              icon={ShoppingCart}
              title="No Orders Yet"
              description="Your incoming orders will appear here"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Product Performance</h2>
            <EmptyState
              icon={TrendingUp}
              title="No Data Available"
              description="Product performance metrics will be displayed here"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default FarmerDashboard;
