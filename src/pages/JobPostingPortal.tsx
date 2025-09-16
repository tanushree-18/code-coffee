import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoice } from '../contexts/VoiceContext';
import { 
  Truck, 
  ShoppingBag, 
  Factory, 
  Home, 
  Car, 
  Shield, 
  ChefHat, 
  Wrench,
  Plus,
  Calendar,
  MapPin,
  DollarSign
} from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';
import { VoiceButton } from '../components/VoiceButton';

export const JobPostingPortal: React.FC = () => {
  const navigate = useNavigate();
  const { speak } = useVoice();
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    domain: '',
    payType: 'monthly',
    payAmount: '',
    workType: 'full-time',
    location: '',
    startDate: '',
    endDate: '',
    requirements: ''
  });

  const jobDomains = [
    { id: 'delivery', name: 'Delivery', icon: Truck, color: 'bg-blue-500' },
    { id: 'sales', name: 'Sales', icon: ShoppingBag, color: 'bg-green-500' },
    { id: 'factory', name: 'Factory Work', icon: Factory, color: 'bg-orange-500' },
    { id: 'domestic', name: 'Domestic Work', icon: Home, color: 'bg-purple-500' },
    { id: 'driver', name: 'Driver', icon: Car, color: 'bg-red-500' },
    { id: 'security', name: 'Security', icon: Shield, color: 'bg-indigo-500' },
    { id: 'cooking', name: 'Cooking', icon: ChefHat, color: 'bg-yellow-500' },
    { id: 'maintenance', name: 'Maintenance', icon: Wrench, color: 'bg-gray-500' }
  ];

  const toggleDomain = (domainId: string) => {
    setSelectedDomains(prev => 
      prev.includes(domainId) 
        ? prev.filter(id => id !== domainId)
        : [...prev, domainId]
    );
  };

  const handleCreateJob = (domain: string) => {
    setFormData(prev => ({ ...prev, domain }));
    setShowJobForm(true);
    speak(`Creating job post for ${domain}`);
  };

  const handleSubmitJob = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock job creation
    speak(`Job posted successfully! Your ${formData.title} position is now live.`);
    setTimeout(() => {
      navigate('/employer');
    }, 2000);
  };

  const handleVoiceInput = (field: string) => (text: string) => {
    setFormData(prev => ({ ...prev, [field]: text }));
  };

  if (showJobForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                <TranslatedText>Create Job Post</TranslatedText>
              </h1>
              <p className="text-gray-600">
                <TranslatedText>Domain</TranslatedText>: <TranslatedText>{formData.domain}</TranslatedText>
              </p>
            </div>

            <form onSubmit={handleSubmitJob} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Job Title</TranslatedText>
                </label>
                <div className="flex">
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g. Delivery Executive"
                    required
                  />
                  <VoiceButton
                    onResult={handleVoiceInput('title')}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Job Description</TranslatedText>
                </label>
                <div className="flex">
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Describe the job responsibilities and requirements"
                    required
                  />
                  <VoiceButton
                    onResult={handleVoiceInput('description')}
                    className="rounded-l-none rounded-r-lg self-start"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Pay Amount</TranslatedText>
                  </label>
                  <div className="flex">
                    <div className="relative flex-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="number"
                        value={formData.payAmount}
                        onChange={(e) => setFormData(prev => ({ ...prev, payAmount: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="15000"
                        required
                      />
                    </div>
                    <select
                      value={formData.payType}
                      onChange={(e) => setFormData(prev => ({ ...prev, payType: e.target.value }))}
                      className="px-4 py-3 border-t border-b border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="daily">/<TranslatedText>Day</TranslatedText></option>
                      <option value="monthly">/<TranslatedText>Month</TranslatedText></option>
                      <option value="hourly">/<TranslatedText>Hour</TranslatedText></option>
                    </select>
                    <VoiceButton
                      onResult={(text) => setFormData(prev => ({ ...prev, payAmount: text.replace(/\D/g, '') }))}
                      className="rounded-l-none rounded-r-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Work Type</TranslatedText>
                  </label>
                  <select
                    value={formData.workType}
                    onChange={(e) => setFormData(prev => ({ ...prev, workType: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="full-time"><TranslatedText>Full Time</TranslatedText></option>
                    <option value="part-time"><TranslatedText>Part Time</TranslatedText></option>
                    <option value="contract"><TranslatedText>Contract</TranslatedText></option>
                    <option value="temporary"><TranslatedText>Temporary</TranslatedText></option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <TranslatedText>Work Location</TranslatedText>
                </label>
                <div className="flex">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Mumbai, Maharashtra"
                      required
                    />
                  </div>
                  <VoiceButton
                    onResult={handleVoiceInput('location')}
                    className="rounded-l-none rounded-r-lg"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>Start Date</TranslatedText>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <TranslatedText>End Date</TranslatedText>
                    <span className="text-gray-400 text-xs ml-1">(<TranslatedText>Optional</TranslatedText>)</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
                >
                  <TranslatedText>Post Job</TranslatedText>
                </button>
                <button
                  type="button"
                  onClick={() => setShowJobForm(false)}
                  className="px-8 border border-gray-300 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  <TranslatedText>Cancel</TranslatedText>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <TranslatedText>Job Posting Portal</TranslatedText>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            <TranslatedText>Select job domains and create positions to connect with talented workers</TranslatedText>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {jobDomains.map((domain) => {
            const Icon = domain.icon;
            const isSelected = selectedDomains.includes(domain.id);
            
            return (
              <div key={domain.id} className="relative">
                <button
                  onClick={() => toggleDomain(domain.id)}
                  className={`w-full p-6 rounded-xl shadow-sm transition-all transform hover:-translate-y-1 ${
                    isSelected 
                      ? 'bg-white ring-2 ring-blue-500 shadow-lg' 
                      : 'bg-white hover:shadow-md'
                  }`}
                >
                  <div className={`${domain.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    <TranslatedText>{domain.name}</TranslatedText>
                  </h3>
                </button>
                
                {isSelected && (
                  <button
                    onClick={() => handleCreateJob(domain.name)}
                    className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white rounded-full p-2 shadow-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {selectedDomains.length > 0 && (
          <div className="text-center">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                <TranslatedText>Selected Domains</TranslatedText>
              </h2>
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {selectedDomains.map((domainId) => {
                  const domain = jobDomains.find(d => d.id === domainId);
                  return (
                    <span key={domainId} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">
                      <TranslatedText>{domain?.name}</TranslatedText>
                    </span>
                  );
                })}
              </div>
              <p className="text-gray-600 mb-6">
                <TranslatedText>Click the + button on any domain to create a job post</TranslatedText>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};