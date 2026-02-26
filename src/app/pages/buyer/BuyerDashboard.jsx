import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ShoppingCart, Heart, TrendingUp } from 'lucide-react';
import StatCard from '../../components/StatCard';
import EmptyState from '../../components/EmptyState';

const BuyerDashboard = () => {
  const stats = [
    { icon: ShoppingCart, title: 'Active Orders', value: '0', gradient: 'from-blue-500 to-blue-700' },
    { icon: ShoppingBag, title: 'Total Orders', value: '0', gradient: 'from-green-500 to-green-700' },
    { icon: Heart, title: 'Wishlist Items', value: '0', gradient: 'from-pink-500 to-pink-700' },
    { icon: TrendingUp, title: 'Total Spent', value: '$0', gradient: 'from-purple-500 to-purple-700' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Buyer Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome back! Explore quality agricultural products.</p>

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
              description="Your order history will be displayed here"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recommended Products</h2>
            <EmptyState
              icon={ShoppingBag}
              title="No Recommendations"
              description="Browse products to get personalized recommendations"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default BuyerDashboard;
