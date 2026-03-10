'use client';

import { Leaf, Settings, LogOut, Menu, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-primary-foreground rounded-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Sidebar */}
      <aside className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative w-64 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border p-6 transition-transform duration-300 z-40 overflow-y-auto`}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">Crop Advisory</h2>
            <p className="text-xs text-sidebar-foreground/70">Smart Farming System</p>
          </div>
        </div>

        <nav className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3">
              Main Features
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Crop Recommendation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Disease Detection
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Weather Analysis
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Market Prices
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3 mt-6">
              AI Assistant
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="/ai-assistant"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat & Voice
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider mb-3 mt-6">
              Tools
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Analytics
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 rounded-lg text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
                >
                  Reports
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div className="border-t border-sidebar-border mt-8 pt-6">
          <div className="flex items-center gap-3 mb-4 px-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
              F
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">Farmer User</p>
              <p className="text-xs text-sidebar-foreground/70">farmer@email.com</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-sidebar-accent transition-colors text-sm">
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-destructive/20 transition-colors text-sm">
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
