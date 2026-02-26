import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import { useNavigate } from 'react-router';

const Cart = () => {
  const navigate = useNavigate();

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
        <p className="text-gray-600 mb-8">Review your items before checkout</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <EmptyState
              icon={ShoppingCart}
              title="Your Cart is Empty"
              description="Start adding products to your cart"
              action={() => navigate('/buyer/browse')}
              actionLabel="Browse Products"
            />
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 h-fit">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span>$0.00</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled
              className="w-full px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed"
            >
              Proceed to Checkout
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Cart;
