import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVoice } from '../contexts/VoiceContext';
import { Building, User, Phone, Mail, MapPin } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';
import { VoiceButton } from '../components/VoiceButton';

export const EmployerRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    address: '',
    gstNumber: '',
    panNumber: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();
  const { speak } = useVoice();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.phone.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    try {
      const employerId = await register({
        ...formData,
        role: 'employer'
      });

      speak(`Registration successful! Your Employer ID is ${employerId}. Redirecting to job posting portal.`);
      setTimeout(() => {
        navigate('/employer/jobs');
      }, 2000);
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleVoiceInput = (field: string) => (text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <TranslatedText>Employer Registration</TranslatedText>
            </h2>
            <p className="text-gray-600">
              <TranslatedText>Create your employer account to start hiring</TranslatedText>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Full Name</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={handleVoiceInput('name')}
                    className="rounded-l-none rounded-r-lg bg-green-500 hover:bg-green-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Business Name</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={handleInputChange('businessName')}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={handleVoiceInput('businessName')}
                    className="rounded-l-none rounded-r-lg bg-green-500 hover:bg-green-600"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Phone Number</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange('phone')}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      maxLength={10}
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={(text) => setFormData(prev => ({ ...prev, phone: text.replace(/\D/g, '').slice(0, 10) }))}
                    className="rounded-l-none rounded-r-lg bg-green-500 hover:bg-green-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Email</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <VoiceButton
                    onResult={handleVoiceInput('email')}
                    className="rounded-l-none rounded-r-lg bg-green-500 hover:bg-green-600"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <TranslatedText>Business Address</TranslatedText>
              </label>
              <div className="flex">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={handleInputChange('address')}
                    rows={3}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                    required
                  />
                </div>
                <VoiceButton
                  onResult={handleVoiceInput('address')}
                  className="rounded-l-none rounded-r-lg bg-green-500 hover:bg-green-600 self-start"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>GST Number</TranslatedText>
                  <span className="text-gray-400 text-xs ml-1">(<TranslatedText>Optional</TranslatedText>)</span>
                </label>
                <input
                  type="text"
                  value={formData.gstNumber}
                  onChange={handleInputChange('gstNumber')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Mock verification"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>PAN Number</TranslatedText>
                  <span className="text-gray-400 text-xs ml-1">(<TranslatedText>Optional</TranslatedText>)</span>
                </label>
                <input
                  type="text"
                  value={formData.panNumber}
                  onChange={handleInputChange('panNumber')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Mock KYC"
                />
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>
            )}

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors"
            >
              <TranslatedText>Register as Employer</TranslatedText>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};