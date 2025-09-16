import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useVoice } from '../contexts/VoiceContext';
import { Search, MapPin, DollarSign, Calendar, Briefcase } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';

export const JobsAvailablePortal: React.FC = () => {
  const { user } = useAuth();
  const { speak } = useVoice();
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);

  // Mock jobs based on user skills
  const mockJobs = [
    {
      id: 1,
      title: 'Delivery Executive',
      company: 'QuickDelivery Co',
      location: 'Mumbai, Maharashtra',
      payAmount: '15000',
      payType: 'monthly',
      workType: 'Full Time',
      requirements: ['Driving', 'Delivery'],
      postedDate: '2024-01-15',
      description: 'Deliver packages across Mumbai. Two-wheeler license required.',
      startDate: '2024-02-01'
    },
    {
      id: 2,
      title: 'Sales Representative',
      company: 'ABC Electronics',
      location: 'Pune, Maharashtra',
      payAmount: '18000',
      payType: 'monthly',
      workType: 'Full Time',
      requirements: ['Sales', 'Customer Service'],
      postedDate: '2024-01-14',
      description: 'Sell electronics products to customers. Good communication skills needed.',
      startDate: '2024-02-05'
    },
    {
      id: 3,
      title: 'Factory Worker',
      company: 'Manufacturing Ltd',
      location: 'Nashik, Maharashtra',
      payAmount: '500',
      payType: 'daily',
      workType: 'Full Time',
      requirements: ['Factory Work'],
      postedDate: '2024-01-13',
      description: 'Work in textile manufacturing unit. 8-hour shifts available.',
      startDate: '2024-01-25'
    },
    {
      id: 4,
      title: 'Domestic Helper',
      company: 'HomeService Plus',
      location: 'Thane, Maharashtra',
      payAmount: '12000',
      payType: 'monthly',
      workType: 'Part Time',
      requirements: ['Domestic Help', 'Cooking', 'Cleaning'],
      postedDate: '2024-01-12',
      description: 'House cleaning and cooking for family. 4 hours daily.',
      startDate: '2024-01-30'
    }
  ];

  // Filter jobs based on user skills
  const matchingJobs = mockJobs.filter(job => 
    job.requirements.some(req => user?.skills?.includes(req))
  );

  const handleApply = (jobId: number, jobTitle: string) => {
    setAppliedJobs(prev => [...prev, jobId]);
    speak(`Applied successfully for ${jobTitle} position. The employer will review your application.`);
  };

  const formatPay = (amount: string, type: string) => {
    const payTypeText = type === 'daily' ? 'Day' : type === 'monthly' ? 'Month' : 'Hour';
    return `₹${amount}/${payTypeText}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <TranslatedText>Jobs Available</TranslatedText>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            <TranslatedText>Find jobs that match your skills and interests</TranslatedText>
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                <TranslatedText>Your Skills</TranslatedText>
              </h2>
              <div className="flex flex-wrap gap-2">
                {user?.skills?.map((skill) => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    <TranslatedText>{skill}</TranslatedText>
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <p className="text-2xl font-bold text-blue-600">{matchingJobs.length}</p>
              <p className="text-gray-600">
                <TranslatedText>Matching Jobs</TranslatedText>
              </p>
            </div>
          </div>
        </div>

        {matchingJobs.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              <TranslatedText>No jobs available for your skills</TranslatedText>
            </h3>
            <p className="text-gray-600 mb-6">
              <TranslatedText>Add more skills to your profile to see more job opportunities</TranslatedText>
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              <TranslatedText>Update Skills</TranslatedText>
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {matchingJobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                          <p className="text-lg text-gray-700 font-medium mb-2">{job.company}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600">
                            {formatPay(job.payAmount, job.payType)}
                          </p>
                          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                            <TranslatedText>{job.workType}</TranslatedText>
                          </span>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-gray-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>
                            <TranslatedText>Starts</TranslatedText>: {job.startDate}
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4">{job.description}</p>

                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">
                          <TranslatedText>Required Skills</TranslatedText>
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req) => (
                            <span 
                              key={req}
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                user?.skills?.includes(req)
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              <TranslatedText>{req}</TranslatedText>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-gray-500 text-sm">
                          <TranslatedText>Posted on</TranslatedText> {job.postedDate}
                        </p>
                        
                        {appliedJobs.includes(job.id) ? (
                          <button
                            disabled
                            className="bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-semibold cursor-not-allowed"
                          >
                            <TranslatedText>Applied</TranslatedText>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleApply(job.id, job.title)}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center"
                          >
                            <Briefcase className="w-4 h-4 mr-2" />
                            <TranslatedText>Apply Now</TranslatedText>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};