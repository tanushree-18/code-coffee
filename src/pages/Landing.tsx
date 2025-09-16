import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useVoice } from '../contexts/VoiceContext';
import { Briefcase, Users } from 'lucide-react';
import { TranslatedText } from '../components/TranslatedText';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { speak } = useVoice();

  const handleEmployeeClick = () => {
    speak("I want a Job - Employee");
    localStorage.setItem('pendingRole', 'employee');
    navigate('/login');
  };

  const handleEmployerClick = () => {
    speak("I want to Hire - Employer");
    localStorage.setItem('pendingRole', 'employer');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            <TranslatedText>Phygital Job ATM</TranslatedText>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            <TranslatedText>Connect with opportunities instantly. Simple, fast, and accessible job matching.</TranslatedText>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Employee Button */}
          <button
            onClick={handleEmployeeClick}
            className="group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 md:p-12"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="relative z-10 text-center">
              <div className="bg-blue-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <Briefcase className="w-12 h-12 text-blue-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                <TranslatedText>I want a Job</TranslatedText>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                <TranslatedText>(Employee)</TranslatedText>
              </p>
              <div className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold text-lg group-hover:bg-blue-700 transition-colors duration-300">
                <TranslatedText>Find Work</TranslatedText>
              </div>
            </div>
          </button>

          {/* Employer Button */}
          <button
            onClick={handleEmployerClick}
            className="group relative overflow-hidden bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 md:p-12"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-green-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <div className="relative z-10 text-center">
              <div className="bg-green-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors duration-300">
                <Users className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                <TranslatedText>I want to Hire</TranslatedText>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                <TranslatedText>(Employer)</TranslatedText>
              </p>
              <div className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-lg group-hover:bg-green-700 transition-colors duration-300">
                <TranslatedText>Post Jobs</TranslatedText>
              </div>
            </div>
          </button>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 text-lg">
            <TranslatedText>Touch the screen or speak to get started</TranslatedText>
          </p>
        </div>
      </div>
    </div>
  );
};