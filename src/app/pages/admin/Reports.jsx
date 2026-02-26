import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Calendar } from 'lucide-react';
import EmptyState from '../../components/EmptyState';

const Reports = () => {
  const reportTypes = [
    { title: 'User Report', description: 'Comprehensive user activity and registration data' },
    { title: 'Sales Report', description: 'Detailed sales and revenue analysis' },
    { title: 'Product Report', description: 'Product listing and performance metrics' },
    { title: 'Transaction Report', description: 'Complete transaction history and analytics' }
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports</h1>
          <p className="text-gray-600">Generate and download platform reports</p>
        </div>

        {/* Report Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {reportTypes.map((report, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Download className="w-5 h-5" />
                </motion.button>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{report.description}</p>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-500">Select date range to generate</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Reports</h2>
          <EmptyState
            icon={FileText}
            title="No Reports Generated"
            description="Generated reports will appear here for easy access"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Reports;
