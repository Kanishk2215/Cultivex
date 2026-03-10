'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { ChatInterface } from '@/components/ai/ChatInterface';
import { VoiceAssistant } from '@/components/ai/VoiceAssistant';
import { AssistantAnalytics } from '@/components/ai/AssistantAnalytics';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LanguageCode } from '@/lib/services/voiceService';

export default function AIAssistantPage() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');
  const [voiceTranscript, setVoiceTranscript] = useState('');

  const handleVoiceTranscript = (transcript: string) => {
    setVoiceTranscript(transcript);
    // The transcript will be shown in the chat interface via state
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-4 md:p-6">
            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                AI Farming Assistant
              </h1>
              <p className="text-muted-foreground">
                Get instant answers to your farming questions using AI-powered
                chat and voice assistant
              </p>
            </div>

            {/* Main Tabs */}
            <Tabs defaultValue="chat" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="voice">Voice Assistant</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              {/* Chat Tab */}
              <TabsContent value="chat" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                  {/* Chat Interface - Takes 3 columns */}
                  <div className="lg:col-span-3 h-96 md:h-full lg:h-screen lg:max-h-none">
                    <ChatInterface language={selectedLanguage} />
                  </div>

                  {/* Right Sidebar */}
                  <div className="space-y-4">
                    {/* Language Selector */}
                    <Card className="p-4 bg-card border border-border">
                      <label className="block text-sm font-semibold text-foreground mb-3">
                        Chat Language
                      </label>
                      <div className="space-y-2">
                        {[
                          { code: 'en' as LanguageCode, name: '🇺🇸 English' },
                          {
                            code: 'hi' as LanguageCode,
                            name: '🇮🇳 हिन्दी',
                          },
                          { code: 'ta' as LanguageCode, name: '🇮🇳 தமிழ்' },
                        ].map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => setSelectedLanguage(lang.code)}
                            className={`w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                              selectedLanguage === lang.code
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                          >
                            {lang.name}
                          </button>
                        ))}
                      </div>
                    </Card>

                    {/* Quick Tips */}
                    <Card className="p-4 bg-card border border-border">
                      <h3 className="font-semibold text-foreground mb-3 text-sm">
                        Quick Tips
                      </h3>
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <p>
                          ✓ Ask about crop recommendations based on your soil
                        </p>
                        <p>✓ Get disease detection and treatment advice</p>
                        <p>✓ Check current mandi prices</p>
                        <p>✓ Get fertilizer recommendations</p>
                        <p>✓ Receive weather-based farming tips</p>
                      </div>
                    </Card>

                    {/* Sample Questions */}
                    <Card className="p-4 bg-card border border-border">
                      <h3 className="font-semibold text-foreground mb-3 text-sm">
                        Example Questions
                      </h3>
                      <div className="space-y-2 text-xs">
                        {[
                          'What crop should I grow?',
                          'How to treat tomato disease?',
                          'Current rice prices?',
                          'Best fertilizer for wheat?',
                        ].map((question, index) => (
                          <button
                            key={index}
                            className="w-full text-left px-2 py-1 rounded text-primary hover:bg-primary/10 transition-colors text-xs"
                          >
                            {question}
                          </button>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Voice Assistant Tab */}
              <TabsContent value="voice" className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2">
                    <VoiceAssistant
                      language={selectedLanguage}
                      onTranscript={handleVoiceTranscript}
                    />
                  </div>

                  <div className="space-y-4">
                    {/* Voice Status */}
                    <Card className="p-4 bg-card border border-border">
                      <h3 className="font-semibold text-foreground mb-3 text-sm">
                        How It Works
                      </h3>
                      <ol className="space-y-2 text-xs text-muted-foreground">
                        <li>1. Select your preferred language</li>
                        <li>2. Click the microphone button to start</li>
                        <li>3. Speak clearly and naturally</li>
                        <li>4. Your speech is converted to text</li>
                        <li>5. Click "Send to Chat" to get an answer</li>
                        <li>6. Listen to the AI response</li>
                      </ol>
                    </Card>

                    {/* Supported Languages */}
                    <Card className="p-4 bg-card border border-border">
                      <h3 className="font-semibold text-foreground mb-3 text-sm">
                        Supported Languages
                      </h3>
                      <div className="space-y-2 text-xs text-muted-foreground">
                        <div>🇺🇸 English</div>
                        <div>🇮🇳 हिन्दी (Hindi)</div>
                        <div>🇮🇳 தமிழ் (Tamil)</div>
                      </div>
                    </Card>

                    {/* Browser Support */}
                    <Card className="p-4 bg-card border border-border bg-amber-950/20 border-amber-700/30">
                      <h3 className="font-semibold text-amber-600 dark:text-amber-400 mb-2 text-sm">
                        Browser Support
                      </h3>
                      <p className="text-xs text-amber-600/80 dark:text-amber-400/80">
                        Works best with Chrome, Edge, or Safari on desktop and
                        mobile.
                      </p>
                    </Card>
                  </div>
                </div>
              </TabsContent>

              {/* Analytics Tab */}
              <TabsContent value="analytics">
                <AssistantAnalytics />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
