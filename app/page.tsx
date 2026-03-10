'use client';

import { useState } from 'react';
import { Layout, BarChart3, Leaf, Cloud, TrendingUp, MessageCircle } from 'lucide-react';
import CropRecommender from '@/components/modules/CropRecommender';
import DiseaseScanner from '@/components/modules/DiseaseScanner';
import WeatherAdvisor from '@/components/modules/WeatherAdvisor';
import MandiPriceChecker from '@/components/modules/MandiPriceChecker';
import AnalyticsDashboard from '@/components/modules/AnalyticsDashboard';
import AIAssistant from '@/components/modules/AIAssistant';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import { Card } from '@/components/ui/card';

type ModuleView = 'overview' | 'crop' | 'disease' | 'weather' | 'prices' | 'analytics' | 'ai';

export default function Home() {
  const [activeModule, setActiveModule] = useState<ModuleView>('overview');

  const modules = [
    {
      id: 'crop',
      title: 'Crop Recommendation',
      description: 'Get AI-powered crop recommendations based on soil and weather',
      icon: Leaf,
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: 'disease',
      title: 'Disease Scanner',
      description: 'Upload leaf images to detect diseases and get treatment plans',
      icon: BarChart3,
      color: 'from-red-500 to-orange-600',
    },
    {
      id: 'weather',
      title: 'Weather Advisor',
      description: 'Check weather conditions and get farming advice',
      icon: Cloud,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 'prices',
      title: 'Mandi Price Checker',
      description: 'Monitor market prices across different regions',
      icon: TrendingUp,
      color: 'from-yellow-500 to-orange-600',
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'View price trends and predictions',
      icon: BarChart3,
      color: 'from-purple-500 to-pink-600',
    },
    {
      id: 'ai',
      title: 'AI Farming Assistant',
      description: 'Chat with AI and use voice commands for instant farming advice',
      icon: MessageCircle,
      color: 'from-indigo-500 to-purple-600',
    },
  ];

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {activeModule === 'overview' && (
              <div>
                <div className="mb-8">
                  <h1 className="text-4xl font-bold text-foreground mb-2">
                    Smart Crop Advisory System
                  </h1>
                  <p className="text-muted-foreground">
                    Empowering farmers with AI-driven insights for better harvest decisions
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {modules.map((module) => {
                    const IconComponent = module.icon;
                    return (
                      <Card
                        key={module.id}
                        className="p-6 cursor-pointer hover:shadow-lg transition-shadow group border-l-4 border-primary"
                        onClick={() => setActiveModule(module.id as ModuleView)}
                      >
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${module.color} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                          <IconComponent className="w-full h-full text-white" />
                        </div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          {module.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{module.description}</p>
                      </Card>
                    );
                  })}
                </div>

                <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-4">
                    <Layout className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        Welcome to Smart Crop Advisory
                      </h3>
                      <p className="text-muted-foreground">
                        This system helps farmers make informed decisions about crop selection, disease management, and market opportunities. Start by selecting a module above to explore different agricultural advisory features.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'crop' && <CropRecommender />}
            {activeModule === 'disease' && <DiseaseScanner />}
            {activeModule === 'weather' && <WeatherAdvisor />}
            {activeModule === 'prices' && <MandiPriceChecker />}
            {activeModule === 'analytics' && <AnalyticsDashboard />}
            {activeModule === 'ai' && <AIAssistant />}
          </div>
        </main>
      </div>
    </div>
  );
}
