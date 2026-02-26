import React from 'react';
import { motion } from 'motion/react';
import { Users, UserCheck, ShoppingCart, TrendingUp, Package, DollarSign } from 'lucide-react';
import StatCard from '../../components/StatCard';
import EmptyState from '../../components/EmptyState';

const AdminDashboard = () => {
  const stats = [
    { icon: Users, title: 'Total Users', value: '0', gradient: 'from-blue-500 to-blue-700' },
    { icon: UserCheck, title: 'Active Farmers', value: '0', gradient: 'from-green-500 to-green-700' },
    { icon: ShoppingCart, title: 'Active Buyers', value: '0', gradient: 'from-amber-500 to-amber-700' },
    { icon: Package, title: 'Total Products', value: '0', gradient: 'from-purple-500 to-purple-700' },
    { icon: TrendingUp, title: 'Total Orders', value: '0', gradient: 'from-pink-500 to-pink-700' },
    { icon: DollarSign, title: 'Revenue', value: '$0', gradient: 'from-emerald-500 to-emerald-700' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome back! Here's your platform overview.</p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Users</h2>
            <EmptyState
              icon={Users}
              title="No Users Yet"
              description="New user registrations will appear here"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h2>
            <EmptyState
              icon={TrendingUp}
              title="No Transactions Yet"
              description="Recent platform transactions will be displayed here"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminDashboard;
