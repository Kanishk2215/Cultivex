'use client';

import { Bell, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search crops, diseases, markets..."
            className="pl-10 bg-background"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <Button
          variant="ghost"
          size="icon"
          className="relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full"></span>
        </Button>

        <div className="hidden md:flex items-center gap-2 pl-4 border-l border-border">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
            F
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Farmer</p>
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
        </div>
      </div>
    </header>
  );
}
