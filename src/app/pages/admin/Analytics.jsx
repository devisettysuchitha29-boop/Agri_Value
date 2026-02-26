import React from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import EmptyState from '../../components/EmptyState';

const Analytics = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Platform Analytics</h1>
          <p className="text-gray-600">Detailed insights and performance metrics</p>
        </div>

        {/* Chart Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* User Growth Chart */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">User Growth</h2>
            <EmptyState
              icon={Users}
              title="No Data Available"
              description="User growth analytics will be displayed here"
            />
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue Trends</h2>
            <EmptyState
              icon={DollarSign}
              title="No Data Available"
              description="Revenue analytics will be displayed here"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Order Statistics */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Order Statistics</h2>
            <EmptyState
              icon={TrendingUp}
              title="No Data Available"
              description="Order analytics will be displayed here"
            />
          </div>

          {/* Product Performance */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Product Performance</h2>
            <EmptyState
              icon={BarChart3}
              title="No Data Available"
              description="Product performance metrics will be displayed here"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
