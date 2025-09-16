import React from 'react';
import { useVoice } from '../contexts/VoiceContext';
import { Mic, MicOff } from 'lucide-react';

interface VoiceButtonProps {
  onResult: (text: string) => void;
  placeholder?: string;
  className?: string;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({ 
  onResult, 
  placeholder = "Speak...", 
  className = "" 
}) => {
  const { isListening, startListening, stopListening } = useVoice();

  const handleVoiceClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(onResult);
    }
  };

  return (
    <button
      type="button"
      onClick={handleVoiceClick}
      className={`p-2 rounded-lg transition-colors ${
        isListening 
          ? 'bg-red-500 text-white hover:bg-red-600' 
          : 'bg-blue-500 text-white hover:bg-blue-600'
      } ${className}`}
      title={isListening ? 'Stop listening' : 'Start voice input'}
    >
      {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
    </button>
  );
};