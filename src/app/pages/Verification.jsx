import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Shield, ArrowLeft } from 'lucide-react';
import { verifyCode, rotateVerificationCode, getCurrentVerificationCode } from '../utils/verificationCodes';
import { saveAuthData } from '../utils/auth';
import { useAuth } from '../context/AuthContext';
import { toast } from 'sonner';

const Verification = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  useEffect(() => {
    // Check if there's pending auth data
    const pendingAuth = localStorage.getItem('pendingAuth');
    if (!pendingAuth) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    // Countdown timer for resend button
    if (resendCountdown > 0) {
      const timer = setTimeout(() => setResendCountdown(resendCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const handleChange = (index, value) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError(false);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newCode = pastedData.split('');
      setCode([...newCode, ...Array(6 - newCode.length).fill('')]);
      
      // Focus last filled input
      const lastIndex = Math.min(pastedData.length, 5);
      const lastInput = document.getElementById(`code-${lastIndex}`);
      if (lastInput) lastInput.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredCode = code.join('');
    
    if (enteredCode.length !== 6) {
      toast.error('Please enter a 6-digit code');
      return;
    }

    const isValid = verifyCode(enteredCode);
    
    if (isValid) {
      // Get pending auth data
      const pendingAuth = JSON.parse(localStorage.getItem('pendingAuth') || '{}');
      
      // Save auth data
      const userData = {
        name: pendingAuth.name || 'User',
        email: pendingAuth.email,
        role: pendingAuth.role,
        phone: pendingAuth.phone,
        location: pendingAuth.location,
        businessName: pendingAuth.businessName
      };
      
      saveAuthData(userData);
      login(userData);
      
      // Clear pending auth
      localStorage.removeItem('pendingAuth');
      
      toast.success('Verification successful!');
      
      // Navigate to appropriate dashboard
      switch (userData.role) {
        case 'admin':
          navigate('/admin/dashboard');
          break;
        case 'farmer':
          navigate('/farmer/dashboard');
          break;
        case 'buyer':
          navigate('/buyer/dashboard');
          break;
        default:
          navigate('/');
      }
    } else {
      setError(true);
      setCode(['', '', '', '', '', '']);
      toast.error('Invalid verification code');
      
      // Rotate to next code after wrong entry
      rotateVerificationCode();
      
      // Focus first input
      const firstInput = document.getElementById('code-0');
      if (firstInput) firstInput.focus();
    }
  };

  const handleResend = () => {
    if (resendCountdown > 0) return;
    
    // Rotate to new verification code
    const newCode = rotateVerificationCode();
    setResendCountdown(60);
    setCode(['', '', '', '', '', '']);
    setError(false);
    
    toast.success('New verification code generated');
    
    // Focus first input
    const firstInput = document.getElementById('code-0');
    if (firstInput) firstInput.focus();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        {/* Back Button */}
        <button
          onClick={() => navigate('/login')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Login</span>
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Verify Your Account
            </h1>
            <p className="text-gray-600">
              Enter the 6-digit verification code to continue
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* OTP Input */}
            <div className="flex justify-center space-x-3">
              {code.map((digit, index) => (
                <motion.input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                  transition={{ duration: 0.4 }}
                  className={`w-12 h-14 text-center text-2xl font-bold rounded-xl border-2 ${
                    error
                      ? 'border-red-500 bg-red-50'
                      : digit
                      ? 'border-green-600 bg-green-50'
                      : 'border-gray-300'
                  } focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all outline-none`}
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-center text-sm"
              >
                Invalid verification code. Please try again.
              </motion.p>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              Verify Account
            </motion.button>

            {/* Resend Code */}
            <div className="text-center">
              <p className="text-gray-600 text-sm mb-2">
                Didn't receive the code?
              </p>
              <button
                type="button"
                onClick={handleResend}
                disabled={resendCountdown > 0}
                className={`text-sm font-semibold ${
                  resendCountdown > 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-green-600 hover:text-green-700'
                } transition-colors`}
              >
                {resendCountdown > 0
                  ? `Resend Code (${resendCountdown}s)`
                  : 'Resend Code'}
              </button>
            </div>
          </form>

          {/* Dev Hint (only visible in development) */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center">
              <p className="text-xs text-gray-600">
                Dev Mode: Current code is <span className="font-mono font-bold">{getCurrentVerificationCode()}</span>
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Verification;
