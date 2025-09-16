import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVoice } from '../contexts/VoiceContext';
import { Phone, Lock } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';
import { VoiceButton } from '../components/VoiceButton';

export const Login: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();
  const { speak } = useVoice();

  const pendingRole = localStorage.getItem('pendingRole') as 'employer' | 'employee';

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 10) {
      setStep('otp');
      speak('OTP sent to your phone. Enter the 4 digit code.');
    } else {
      setError('Please enter a valid 10-digit phone number');
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = await login(phone, otp, pendingRole);
    if (success) {
      speak(`Welcome! Redirecting to ${pendingRole} dashboard.`);
      navigate(pendingRole === 'employer' ? '/employer' : '/employee');
      localStorage.removeItem('pendingRole');
    } else {
      setError('Invalid OTP. Please try again.');
      speak('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <TranslatedText>Login</TranslatedText>
            </h2>
            <p className="text-gray-600">
              <TranslatedText>
                {pendingRole === 'employer' ? 'Employer Login' : 'Employee Login'}
              </TranslatedText>
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Phone Number</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                      placeholder="Enter 10-digit number"
                      maxLength={10}
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={(text) => setPhone(text.replace(/\D/g, '').slice(0, 10))}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center">{error}</div>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
              >
                <TranslatedText>Send OTP</TranslatedText>
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Enter OTP</TranslatedText>
                </label>
                <p className="text-sm text-gray-600 mb-3">
                  <TranslatedText>OTP sent to</TranslatedText> +91 {phone}
                </p>
                <div className="flex">
                  <div className="relative flex-1">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg text-center tracking-widest"
                      placeholder="0000"
                      maxLength={4}
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={(text) => setOtp(text.replace(/\D/g, '').slice(0, 4))}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <TranslatedText>Mock OTP: Any 4-digit number works</TranslatedText>
                </p>
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center">{error}</div>
              )}

              <div className="space-y-3">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
                >
                  <TranslatedText>Verify OTP</TranslatedText>
                </button>
                
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="w-full text-blue-600 py-2 font-medium hover:text-blue-700 transition-colors"
                >
                  <TranslatedText>Change Phone Number</TranslatedText>
                </button>
              </div>
            </form>
          )}

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              <TranslatedText>New User?</TranslatedText>{' '}
              <Link
                to={`/register/${pendingRole}`}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                <TranslatedText>Register</TranslatedText>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};