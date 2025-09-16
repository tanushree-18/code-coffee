import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface TranslatedTextProps {
  children: string;
  className?: string;
}

export const TranslatedText: React.FC<TranslatedTextProps> = ({ children, className }) => {
  const { translate } = useLanguage();
  const [translatedText, setTranslatedText] = useState(children);

  useEffect(() => {
    translate(children).then(setTranslatedText);
  }, [children, translate]);

  return <span className={className}>{translatedText}</span>;
};