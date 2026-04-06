import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, List, User, CalendarDays } from 'lucide-react';

const tabs = [
  { label: 'Explore', icon: List, path: '/Explore' },
  { label: 'Map', icon: Map, path: '/Home' },
  { label: 'Trips', icon: CalendarDays, path: '/Trips' },
  { label: 'Profile', icon: User, path: '/Profile' },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      className="fixed bottom-4 left-4 right-4 z-[900]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
        {tabs.map(({ label, icon: Icon, path }) => {
          const active = pathname === path || (path === '/Home' && pathname.startsWith('/Home'));
          return (
            <Link
              key={path}
              to={path}
              className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors select-none ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${active ? 'scale-110' : ''}`} />
              <span className="text-[10px] font-medium">{label}</span>
              {active && (
                <span className="absolute bottom-0 w-6 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}