'use client';

import { Leaf, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TextToSpeechService } from '@/lib/services/voiceService';
import { useState, useEffect } from 'react';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  language?: 'en' | 'hi' | 'ta';
  showVoiceButton?: boolean;
  timestamp?: Date;
}

export function ChatMessage({
  role,
  content,
  language = 'en',
  showVoiceButton = true,
  timestamp,
}: ChatMessageProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [formattedTime, setFormattedTime] = useState<string>('');
  const ttsService = new TextToSpeechService();

  useEffect(() => {
    if (timestamp) {
      const formatted = new Date(timestamp).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setFormattedTime(formatted);
    }
  }, [timestamp]);

  const handleSpeak = () => {
    if (isSpeaking) {
      ttsService.stop();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      ttsService.speak(content, language as 'en' | 'hi' | 'ta', () => {
        setIsSpeaking(false);
      });
    }
  };

  const isUser = role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
          <Leaf className="w-4 h-4 text-primary" />
        </div>
      )}

      <div className={`max-w-xs lg:max-w-md xl:max-w-lg`}>
        <div
          className={`rounded-lg px-4 py-3 ${
            isUser
              ? 'bg-primary text-primary-foreground rounded-br-none'
              : 'bg-card text-card-foreground border border-border rounded-bl-none'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {content}
          </p>
        </div>

        {!isUser && showVoiceButton && (
          <div className="flex items-center gap-2 mt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSpeak}
              className="h-8 w-8 p-0"
              title={isSpeaking ? 'Stop speaking' : 'Read aloud'}
            >
              <Volume2
                className={`w-4 h-4 ${
                  isSpeaking ? 'text-primary animate-pulse' : ''
                }`}
              />
            </Button>

            {formattedTime && (
              <span className="text-xs text-muted-foreground">
                {formattedTime}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
