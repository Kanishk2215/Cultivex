'use client';

import { MessageCircle, Mic, BarChart3, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AIAssistant() {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-primary rounded-lg">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-foreground">
              AI Farming Assistant
            </h3>
            <p className="text-sm text-muted-foreground">
              Get instant answers with chat and voice
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 mt-6">
          <div className="p-3 bg-background/80 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <MessageCircle className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold text-foreground">
                Chat
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Ask farming questions and get AI responses
            </p>
          </div>

          <div className="p-3 bg-background/80 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Mic className="w-4 h-4 text-accent" />
              <span className="text-xs font-semibold text-foreground">
                Voice
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Speak queries in English, Hindi, or Tamil
            </p>
          </div>

          <div className="p-3 bg-background/80 rounded-lg border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <BarChart3 className="w-4 h-4 text-secondary" />
              <span className="text-xs font-semibold text-foreground">
                Analytics
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Track questions and usage patterns
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Link href="/ai-assistant" className="block">
          <Button variant="default" className="w-full group">
            Launch AI Assistant
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
