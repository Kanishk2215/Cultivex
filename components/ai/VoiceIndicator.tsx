'use client';

import { Mic } from 'lucide-react';

interface VoiceIndicatorProps {
  isListening: boolean;
  transcript?: string;
}

export function VoiceIndicator({
  isListening,
  transcript = 'Listening...',
}: VoiceIndicatorProps) {
  if (!isListening) return null;

  return (
    <div className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/20 rounded-lg animate-pulse">
      <div className="flex gap-1">
        <div className="w-1 h-4 bg-primary rounded-full animate-bounce" />
        <div
          className="w-1 h-4 bg-primary rounded-full animate-bounce"
          style={{ animationDelay: '0.2s' }}
        />
        <div
          className="w-1 h-4 bg-primary rounded-full animate-bounce"
          style={{ animationDelay: '0.4s' }}
        />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-primary">{transcript}</p>
      </div>
      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
        <Mic className="w-4 h-4 text-primary" />
      </div>
    </div>
  );
}
