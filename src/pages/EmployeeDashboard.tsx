import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, FileText, CheckCircle, Clock, User } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';

export const EmployeeDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'applied' | 'selected' | 'profile'>('applied');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: user?.address || '',
    skills: user?.skills || []
  });

  // Mock data
  const mockAppliedJobs = [
    {
      id: 1,
      title: 'Delivery Driver',
      company: 'ABC Logistics',
      location: 'Mumbai',
      pay: '₹15,000/month',
      appliedDate: '2024-01-15',
      status: 'pending'
    },
    {
      id: 2,
      title: 'Sales Executive',
      company: 'XYZ Corp',
      location: 'Pune',
      pay: '₹20,000/month',
      appliedDate: '2024-01-14',
      status: 'pending'
    }
  ];

  const mockSelectedJobs = [
    {
      id: 1,
      title: 'Factory Worker',
      company: 'Manufacturing Co',
      location: 'Nashik',
      pay: '₹18,000/month',
      startDate: '2024-02-01',
      status: 'accepted'
    }
  ];

  const availableSkills = [
    'Driving', 'Delivery', 'Factory Work', 'Sales', 'Domestic Help',
    'Security', 'Cooking', 'Cleaning', 'Construction', 'Electrician',
    'Plumbing', 'Gardening', 'Tailoring', 'Data Entry', 'Customer Service'
  ];

  const handleProfileUpdate = () => {
    updateProfile(profileData);
    setIsEditingProfile(false);
  };

  const toggleSkill = (skill: string) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                <TranslatedText>Employee Dashboard</TranslatedText>
              </h1>
              <p className="text-gray-600">
                <TranslatedText>Welcome back</TranslatedText>, {user?.name}
              </p>
            </div>
            <button
              onClick={() => navigate('/employee/jobs')}
              className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
            >
              <Search className="w-5 h-5 mr-2" />
              <TranslatedText>Find Jobs</TranslatedText>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 rounded-full p-3 mr-4">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {mockAppliedJobs.length}
                </h3>
                <p className="text-gray-600">
                  <TranslatedText>Jobs Applied</TranslatedText>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-green-100 rounded-full p-3 mr-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {mockSelectedJobs.length}
                </h3>
                <p className="text-gray-600">
                  <TranslatedText>Jobs Selected</TranslatedText>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="bg-orange-100 rounded-full p-3 mr-4">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {user?.skills?.length || 0}
                </h3>
                <p className="text-gray-600">
                  <TranslatedText>Skills</TranslatedText>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'applied', label: 'Jobs Applied', icon: FileText },
                { key: 'selected', label: 'Jobs Selected', icon: CheckCircle },
                { key: 'profile', label: 'Profile', icon: User }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key as any)}
                  className={`flex items-center py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  <TranslatedText>{label}</TranslatedText>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'applied' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  <TranslatedText>Your Job Applications</TranslatedText>
                </h3>
                {mockAppliedJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{job.title}</h4>
                        <p className="text-gray-600 text-sm">{job.company} • {job.location}</p>
                        <p className="text-green-600 font-medium">{job.pay}</p>
                        <p className="text-gray-500 text-sm">
                          <TranslatedText>Applied on</TranslatedText>: {job.appliedDate}
                        </p>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                          <TranslatedText>Pending</TranslatedText>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'selected' && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  <TranslatedText>Selected Jobs</TranslatedText>
                </h3>
                {mockSelectedJobs.map((job) => (
                  <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{job.title}</h4>
                        <p className="text-gray-600 text-sm">{job.company} • {job.location}</p>
                        <p className="text-green-600 font-medium">{job.pay}</p>
                        <p className="text-gray-500 text-sm">
                          <TranslatedText>Start Date</TranslatedText>: {job.startDate}
                        </p>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          <TranslatedText>Accepted</TranslatedText>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="max-w-2xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    <TranslatedText>Your Profile</TranslatedText>
                  </h3>
                  {!isEditingProfile && (
                    <button
                      onClick={() => setIsEditingProfile(true)}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      <TranslatedText>Edit Profile</TranslatedText>
                    </button>
                  )}
                </div>

                {isEditingProfile ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <TranslatedText>Name</TranslatedText>
                      </label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <TranslatedText>Email</TranslatedText>
                      </label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <TranslatedText>Address</TranslatedText>
                      </label>
                      <textarea
                        value={profileData.address}
                        onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        <TranslatedText>Skills</TranslatedText>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {availableSkills.map((skill) => (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`p-3 rounded-lg border text-sm transition-all ${
                              profileData.skills.includes(skill)
                                ? 'bg-blue-50 border-blue-300 text-blue-700'
                                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            <TranslatedText>{skill}</TranslatedText>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        onClick={handleProfileUpdate}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <TranslatedText>Save Changes</TranslatedText>
                      </button>
                      <button
                        onClick={() => {
                          setIsEditingProfile(false);
                          setProfileData({
                            name: user?.name || '',
                            email: user?.email || '',
                            address: user?.address || '',
                            skills: user?.skills || []
                          });
                        }}
                        className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <TranslatedText>Cancel</TranslatedText>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          <TranslatedText>Employee ID</TranslatedText>
                        </label>
                        <p className="text-gray-900 font-medium">{user?.id}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          <TranslatedText>Name</TranslatedText>
                        </label>
                        <p className="text-gray-900 font-medium">{user?.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          <TranslatedText>Phone</TranslatedText>
                        </label>
                        <p className="text-gray-900 font-medium">{user?.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          <TranslatedText>Email</TranslatedText>
                        </label>
                        <p className="text-gray-900 font-medium">{user?.email || 'Not provided'}</p>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-500">
                        <TranslatedText>Address</TranslatedText>
                      </label>
                      <p className="text-gray-900 font-medium">{user?.address}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-500 mb-2 block">
                        <TranslatedText>Skills</TranslatedText>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {user?.skills?.map((skill) => (
                          <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            <TranslatedText>{skill}</TranslatedText>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};