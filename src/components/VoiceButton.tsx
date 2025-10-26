import React from 'react';
import { Volume2Icon } from 'lucide-react';
interface VoiceButtonProps {
  text: string;
  language?: 'en-US' | 'yo-NG';
  className?: string;
}
export function VoiceButton({
  text,
  language = 'en-US',
  className = ''
}: VoiceButtonProps) {
  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };
  return <button onClick={handleSpeak} className={`p-2 rounded-lg hover:bg-gray-100 transition-colors ${className}`} aria-label="Read aloud">
      <Volume2Icon className="w-4 h-4 text-gray-600" />
    </button>;
}