'use client';

import { useState, useCallback } from 'react';
import { Mic, StopCircle, Volume2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { VoiceIndicator } from './VoiceIndicator';
import {
  VoiceRecognitionService,
  LanguageCode,
  SUPPORTED_LANGUAGES,
} from '@/lib/services/voiceService';

interface VoiceAssistantProps {
  language?: LanguageCode;
  onTranscript?: (text: string) => void;
  onError?: (error: string) => void;
}

export function VoiceAssistant({
  language = 'en',
  onTranscript,
  onError,
}: VoiceAssistantProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lastTranscript, setLastTranscript] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(
    language
  );
  const [error, setError] = useState<string | null>(null);

  const voiceService = new VoiceRecognitionService(selectedLanguage);
  const isSupported = voiceService.isSupported();

  const startListening = useCallback(() => {
    if (!isSupported) {
      const errorMsg =
        'Voice recognition is not supported in your browser. Please use Chrome, Edge, or Safari.';
      setError(errorMsg);
      onError?.(errorMsg);
      return;
    }

    setError(null);
    setTranscript('');
    setIsListening(true);

    voiceService.startListening(
      (finalTranscript) => {
        console.log('[v0] Final transcript:', finalTranscript);
        setTranscript(finalTranscript);
        setLastTranscript(finalTranscript);
        setIsListening(false);
        onTranscript?.(finalTranscript);
      },
      (errorMsg) => {
        console.error('[v0] Voice error:', errorMsg);
        setError(errorMsg);
        onError?.(errorMsg);
        setIsListening(false);
      }
    );
  }, [isSupported, onTranscript, onError, selectedLanguage]);

  const stopListening = useCallback(() => {
    voiceService.stopListening();
    setIsListening(false);
  }, []);

  const handleLanguageChange = (lang: LanguageCode) => {
    setSelectedLanguage(lang);
    voiceService.setLanguage(lang);
  };

  if (!isSupported) {
    return (
      <Card className="p-6 bg-card border border-border">
        <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
          <AlertCircle className="w-5 h-5" />
          <div>
            <p className="font-medium">Voice Assistant Not Supported</p>
            <p className="text-sm text-muted-foreground">
              Your browser doesn't support voice recognition. Please use Chrome,
              Edge, or Safari.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6 bg-card border border-border space-y-4">
      {/* Language Selector */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Select Language</label>
        <div className="flex gap-2 flex-wrap">
          {Object.entries(SUPPORTED_LANGUAGES).map(([code, { name, flag }]) => (
            <button
              key={code}
              onClick={() => handleLanguageChange(code as LanguageCode)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedLanguage === code
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {flag} {name}
            </button>
          ))}
        </div>
      </div>

      {/* Voice Input Area */}
      <div className="space-y-4">
        <div className="flex justify-center">
          <Button
            onClick={isListening ? stopListening : startListening}
            variant={isListening ? 'destructive' : 'default'}
            size="lg"
            className="w-32 h-32 rounded-full"
          >
            <div className="flex flex-col items-center gap-2">
              {isListening ? (
                <>
                  <StopCircle className="w-8 h-8 animate-pulse" />
                  <span className="text-xs">Stop</span>
                </>
              ) : (
                <>
                  <Mic className="w-8 h-8" />
                  <span className="text-xs">Listen</span>
                </>
              )}
            </div>
          </Button>
        </div>

        {/* Listening Indicator */}
        {isListening && (
          <VoiceIndicator isListening={isListening} transcript={transcript} />
        )}

        {/* Error Message */}
        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Last Transcript */}
        {lastTranscript && !isListening && (
          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg space-y-2">
            <p className="text-xs font-medium text-muted-foreground">
              You said:
            </p>
            <p className="text-sm text-foreground">{lastTranscript}</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onTranscript?.(lastTranscript)}
              className="w-full"
            >
              Send to Chat
            </Button>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="pt-4 border-t border-border">
        <p className="text-xs font-medium text-muted-foreground mb-2">Tips:</p>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• Speak clearly and pause between words</li>
          <li>• Choose your preferred language before speaking</li>
          <li>• The transcription appears automatically</li>
          <li>• Click "Send to Chat" to process your question</li>
        </ul>
      </div>
    </Card>
  );
}
