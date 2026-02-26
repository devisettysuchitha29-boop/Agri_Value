import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Download, Calendar } from 'lucide-react';
import StatCard from '../../components/StatCard';
import EmptyState from '../../components/EmptyState';

const Earnings = () => {
  const stats = [
    { icon: DollarSign, title: 'Total Earnings', value: '$0', gradient: 'from-emerald-500 to-emerald-700' },
    { icon: TrendingUp, title: 'This Month', value: '$0', gradient: 'from-blue-500 to-blue-700' },
    { icon: Calendar, title: 'Pending', value: '$0', gradient: 'from-amber-500 to-amber-700' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Earnings</h1>
            <p className="text-gray-600">Track your revenue and payments</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-lg"
          >
            <Download className="w-5 h-5" />
            <span>Download Report</span>
          </motion.button>
        </div>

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Transactions</h2>
            <EmptyState
              icon={DollarSign}
              title="No Transactions"
              description="Your earnings history will be displayed here"
            />
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Earnings Chart</h2>
            <EmptyState
              icon={TrendingUp}
              title="No Data"
              description="Your earnings trend will be visualized here"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Earnings;
