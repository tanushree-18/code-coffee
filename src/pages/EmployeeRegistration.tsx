import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useVoice } from '../contexts/VoiceContext';
import { User, Phone, Mail, MapPin, CheckSquare } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';
import { VoiceButton } from '../components/VoiceButton';

export const EmployeeRegistration: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    skills: [] as string[]
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { register } = useAuth();
  const { speak } = useVoice();

  const availableSkills = [
    'Driving', 'Delivery', 'Factory Work', 'Sales', 'Domestic Help',
    'Security', 'Cooking', 'Cleaning', 'Construction', 'Electrician',
    'Plumbing', 'Gardening', 'Tailoring', 'Data Entry', 'Customer Service'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.phone.length !== 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    if (formData.skills.length === 0) {
      setError('Please select at least one skill');
      return;
    }

    try {
      const employeeId = await register({
        ...formData,
        role: 'employee'
      });

      speak(`Registration successful! Your Employee ID is ${employeeId}. Redirecting to jobs portal.`);
      setTimeout(() => {
        navigate('/employee/jobs');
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

  const toggleSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              <TranslatedText>Employee Registration</TranslatedText>
            </h2>
            <p className="text-gray-600">
              <TranslatedText>Create your profile to find great job opportunities</TranslatedText>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <VoiceButton
                  onResult={handleVoiceInput('name')}
                  className="rounded-l-none rounded-r-lg"
                />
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
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      maxLength={10}
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={(text) => setFormData(prev => ({ ...prev, phone: text.replace(/\D/g, '').slice(0, 10) }))}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Email</TranslatedText>
                  <span className="text-gray-400 text-xs ml-1">(<TranslatedText>Optional</TranslatedText>)</span>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange('email')}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <VoiceButton
                    onResult={handleVoiceInput('email')}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <TranslatedText>Address</TranslatedText>
              </label>
              <div className="flex">
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={handleInputChange('address')}
                    rows={3}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    required
                  />
                </div>
                <VoiceButton
                  onResult={handleVoiceInput('address')}
                  className="rounded-l-none rounded-r-lg self-start"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <TranslatedText>Skills</TranslatedText>
                <span className="text-gray-500 text-xs ml-1">(<TranslatedText>Select multiple</TranslatedText>)</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {availableSkills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`flex items-center p-3 rounded-lg border transition-all ${
                      formData.skills.includes(skill)
                        ? 'bg-blue-50 border-blue-300 text-blue-700'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <CheckSquare
                      className={`w-4 h-4 mr-2 ${
                        formData.skills.includes(skill) ? 'text-blue-600' : 'text-gray-400'
                      }`}
                    />
                    <span className="text-sm font-medium">
                      <TranslatedText>{skill}</TranslatedText>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg">{error}</div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
            >
              <TranslatedText>Register as Employee</TranslatedText>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};