import React, { Component } from 'react';
import { Share2Icon } from 'lucide-react';
interface ShareButtonProps {
  message: string;
  url?: string;
  className?: string;
}
export function ShareButton({
  message,
  url = 'https://afribridge.app',
  className = ''
}: ShareButtonProps) {
  const handleShare = () => {
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`;
    window.open(shareUrl, '_blank', 'width=550,height=420');
  };
  return <button onClick={handleShare} className={`flex items-center justify-center gap-2 ${className}`}>
      <Share2Icon className="w-4 h-4" />
      <span>Share on X</span>
    </button>;
}