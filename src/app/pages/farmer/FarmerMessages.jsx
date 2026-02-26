import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Send } from 'lucide-react';
import EmptyState from '../../components/EmptyState';

const FarmerMessages = () => {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
        <p className="text-gray-600 mb-8">Communicate with buyers and support</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Conversations</h2>
            <EmptyState
              icon={MessageSquare}
              title="No Messages"
              description="Your conversations will appear here"
            />
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Select a conversation to start messaging</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FarmerMessages;
