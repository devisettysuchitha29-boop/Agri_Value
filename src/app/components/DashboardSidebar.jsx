import React from 'react';
import { useNavigate, useLocation } from 'react-router';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Users, UserCheck, ShoppingCart, TrendingUp, 
  BarChart3, FileText, Settings, Package, Inbox, DollarSign,
  Heart, MessageSquare, PlusCircle, ShoppingBag
} from 'lucide-react';

const DashboardSidebar = ({ isOpen, role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const adminMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Users, label: 'Manage Users', path: '/admin/users' },
    { icon: UserCheck, label: 'Manage Farmers', path: '/admin/farmers' },
    { icon: ShoppingCart, label: 'Manage Buyers', path: '/admin/buyers' },
    { icon: TrendingUp, label: 'Transactions', path: '/admin/transactions' },
    { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
    { icon: FileText, label: 'Reports', path: '/admin/reports' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' }
  ];

  const farmerMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/farmer/dashboard' },
    { icon: PlusCircle, label: 'Add Product', path: '/farmer/add-product' },
    { icon: Package, label: 'Manage Products', path: '/farmer/products' },
    { icon: ShoppingBag, label: 'Inventory', path: '/farmer/inventory' },
    { icon: ShoppingCart, label: 'Orders', path: '/farmer/orders' },
    { icon: MessageSquare, label: 'Messages', path: '/farmer/messages' },
    { icon: DollarSign, label: 'Earnings', path: '/farmer/earnings' },
    { icon: Settings, label: 'Profile', path: '/farmer/profile' }
  ];

  const buyerMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/buyer/dashboard' },
    { icon: ShoppingBag, label: 'Browse Products', path: '/buyer/browse' },
    { icon: ShoppingCart, label: 'Cart', path: '/buyer/cart' },
    { icon: Inbox, label: 'Orders', path: '/buyer/orders' },
    { icon: MessageSquare, label: 'Messages', path: '/buyer/messages' },
    { icon: Heart, label: 'Wishlist', path: '/buyer/wishlist' },
    { icon: Settings, label: 'Profile', path: '/buyer/profile' }
  ];

  const getMenuItems = () => {
    switch (role) {
      case 'admin': return adminMenuItems;
      case 'farmer': return farmerMenuItems;
      case 'buyer': return buyerMenuItems;
      default: return [];
    }
  };

  const menuItems = getMenuItems();
  const isActive = (path) => location.pathname === path;

  if (!isOpen) return null;

  return (
    <motion.aside
      initial={{ x: -264 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 overflow-y-auto z-30"
    >
      <nav className="p-4 space-y-2">
        {menuItems.map((item, index) => (
          <motion.button
            key={index}
            onClick={() => navigate(item.path)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              isActive(item.path)
                ? 'bg-green-600 text-white shadow-lg'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </motion.button>
        ))}
      </nav>
    </motion.aside>
  );
};

export default DashboardSidebar;
