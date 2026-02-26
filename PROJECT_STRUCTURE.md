# AgriValue - Agriculture Marketplace Platform

A premium, high-end web application connecting Farmers and Global Buyers to promote rural entrepreneurship through technology.

## 🌟 Features

### Public Pages
- **Landing Page**: Hero section, features, how it works, testimonials
- **About Us**: Company mission, vision, values, and story
- **Contact**: Contact form with validation
- **FAQ**: Comprehensive question and answer sections
- **Privacy Policy**: Detailed privacy information
- **Terms & Conditions**: Platform terms of service

### Authentication System
- **Role Selection**: Choose between Admin, Farmer, or Buyer
- **Sign Up**: Register with role-specific fields
- **Login**: Secure login with role selection
- **Verification**: 6-digit code verification system
  - 150 pre-generated verification codes
  - Code rotation on wrong entry, logout, or re-login
  - Animated OTP input with error feedback
  - Resend code with countdown timer

### Admin Dashboard (8 Pages)
1. **Dashboard**: Platform overview with stats and recent activity
2. **Manage Users**: View and manage all platform users
3. **Manage Farmers**: Monitor farmer accounts and listings
4. **Manage Buyers**: Track buyer accounts and purchases
5. **Transaction Monitoring**: Track all platform transactions
6. **Platform Analytics**: Detailed insights and performance metrics
7. **Reports**: Generate and download platform reports
8. **Settings**: Platform configuration and preferences

### Farmer Dashboard (8 Pages)
1. **Dashboard**: Farm overview with stats and recent orders
2. **Add Product**: List new products with images and details
3. **Manage Products**: View and edit product listings
4. **Inventory Management**: Track product stock levels
5. **Orders Received**: Manage incoming orders from buyers
6. **Messages**: Communicate with buyers and support
7. **Earnings**: Track revenue and payment history
8. **Profile Settings**: Manage account and farm information

### Buyer Dashboard (7 Pages)
1. **Dashboard**: Account overview with order stats
2. **Browse Products**: Search and filter agricultural products
3. **Product Detail**: Detailed product information page
4. **Cart**: Review items before checkout
5. **Orders**: Track order history and status
6. **Messages**: Communicate with farmers and support
7. **Wishlist**: Save products for later
8. **Profile Settings**: Manage account information

## 🎨 Design Features

### UI/UX
- Ultra-clean, professional, minimal interface
- Classic yet modern enterprise aesthetic
- High-end SaaS dashboard styling
- Soft shadows and subtle gradients
- Rounded corners (8px-12px)
- Professional typography
- Neutral backgrounds with agricultural accent colors (deep green, earthy tones)

### Animations
- Smooth page transitions using Motion (Framer Motion)
- Hover animations on cards and buttons
- Input focus animations
- Sidebar collapse/expand transitions
- OTP verification shake animation on error
- Elegant modal transitions
- Fade-in and slide-up effects

### Empty States
- Beautiful empty state components
- No demo data or fake names
- Professional placeholder UI
- Clear call-to-action buttons

## 🛠 Technical Stack

- **React**: UI framework
- **React Router 7**: Data mode routing
- **Motion**: Animation library
- **Tailwind CSS v4**: Styling
- **Lucide React**: Icon library
- **Recharts**: Charts and graphs
- **Sonner**: Toast notifications
- **LocalStorage**: Auth and verification code management

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── EmptyState.jsx
│   │   ├── PublicNavbar.jsx
│   │   ├── Footer.jsx
│   │   ├── DashboardNavbar.jsx
│   │   ├── DashboardSidebar.jsx
│   │   └── StatCard.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── layouts/
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── FAQ.jsx
│   │   ├── Privacy.jsx
│   │   ├── Terms.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── RoleSelection.jsx
│   │   ├── Login.jsx
│   │   ├── SignUp.jsx
│   │   ├── Verification.jsx
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── ManageUsers.jsx
│   │   │   ├── ManageFarmers.jsx
│   │   │   ├── ManageBuyers.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── AdminSettings.jsx
│   │   ├── farmer/
│   │   │   ├── FarmerDashboard.jsx
│   │   │   ├── AddProduct.jsx
│   │   │   ├── ManageProducts.jsx
│   │   │   ├── Inventory.jsx
│   │   │   ├── FarmerOrders.jsx
│   │   │   ├── FarmerMessages.jsx
│   │   │   ├── Earnings.jsx
│   │   │   └── FarmerProfile.jsx
│   │   └── buyer/
│   │       ├── BuyerDashboard.jsx
│   │       ├── BrowseProducts.jsx
│   │       ├── Cart.jsx
│   │       ├── BuyerOrders.jsx
│   │       ├── BuyerMessages.jsx
│   │       ├── Wishlist.jsx
│   │       └── BuyerProfile.jsx
│   ├── utils/
│   │   ├── auth.js
│   │   └── verificationCodes.js
│   ├── App.tsx
│   └── routes.js
└── styles/
    ├── index.css
    ├── tailwind.css
    ├── theme.css
    └── fonts.css
```

## 🔐 Authentication Flow

1. User selects role (Admin/Farmer/Buyer)
2. Fills registration form with role-specific fields
3. Receives 6-digit verification code
4. Code rotates after wrong entry or logout
5. Upon successful verification, redirected to role-specific dashboard

## 🎯 Verification Code System

- 150 pre-generated codes stored in `verificationCodes.js`
- Current code tracked via localStorage
- Automatic rotation on:
  - Wrong code entry
  - User logout
  - Re-login attempt
- Resend functionality with 60-second countdown
- Visual feedback for correct/incorrect entries

## 🚀 Getting Started

The application is production-ready with:
- Complete routing structure
- Role-based access control
- Empty states instead of demo data
- Professional animations and transitions
- Responsive design
- Clean, maintainable code structure

## 📝 Development Notes

- All pages use empty states - no fake data
- Verification code visible in dev mode for testing
- Authentication uses localStorage (suitable for Supabase integration)
- All components are functional React components
- Motion library used for all animations
- Tailwind CSS for all styling

## 🎨 Color Palette

- **Primary Green**: #16a34a (green-600) to #15803d (green-700)
- **Accent Amber**: #f59e0b (amber-500) to #d97706 (amber-700)
- **Neutral Grays**: #f9fafb (gray-50) to #111827 (gray-900)
- **Background**: White with soft gray accents

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Collapsible sidebar for dashboards
- Mobile menu for public pages
- Touch-friendly buttons and interactions

---

Built with ❤️ for agriculture professionals worldwide.
