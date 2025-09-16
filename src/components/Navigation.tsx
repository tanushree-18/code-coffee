import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useVoice } from '../contexts/VoiceContext';
import { User, LogOut, Globe, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { TranslatedText } from './TranslatedText';

export const Navigation: React.FC = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { isListening, isSpeaking, stopListening, stopSpeaking } = useVoice();
  const [showProfile, setShowProfile] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'mr', name: 'मराठी' }
  ];

  if (!user) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-blue-600">
              <TranslatedText>Phygital Job ATM</TranslatedText>
            </h1>
            {user.role === 'employer' && (
              <span className="text-sm text-gray-600">
                <TranslatedText>Employer ID</TranslatedText>: {user.id}
              </span>
            )}
            {user.role === 'employee' && (
              <span className="text-sm text-gray-600">
                <TranslatedText>Employee ID</TranslatedText>: {user.id}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* Voice Controls */}
            <div className="flex items-center space-x-2">
              {isListening ? (
                <button
                  onClick={stopListening}
                  className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  title="Stop Listening"
                >
                  <MicOff className="w-4 h-4" />
                </button>
              ) : (
                <Mic className="w-4 h-4 text-gray-400" />
              )}
              
              {isSpeaking ? (
                <button
                  onClick={stopSpeaking}
                  className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-colors"
                  title="Stop Speaking"
                >
                  <VolumeX className="w-4 h-4" />
                </button>
              ) : (
                <Volume2 className="w-4 h-4 text-gray-400" />
              )}
            </div>

            {/* Language Selector */}
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
              <Globe className="absolute right-2 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <User className="w-4 h-4" />
                <span className="font-medium">{user.name}</span>
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-10">
                  <div className="px-4 py-2 text-sm text-gray-700 border-b">
                    <div className="font-medium">{user.name}</div>
                    <div className="text-gray-500">{user.phone}</div>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    <TranslatedText>Logout</TranslatedText>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};