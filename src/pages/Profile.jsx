import React, { useState } from 'react';
import { useAuth } from '@/lib/AuthContext';
import { User, LogOut, Trash2, ChevronRight, Shield, Bell, HelpCircle, Waves } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function Profile() {
  const { user, logout } = useAuth();
  const [deleting, setDeleting] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    await new Promise(r => setTimeout(r, 1200));
    logout();
  };

  const initials = user?.full_name
    ? user.full_name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const menuItems = [
    { icon: Shield, label: 'Privacy & Safety', desc: 'Manage your data preferences' },
    { icon: Bell, label: 'Notifications', desc: 'Activity alerts & updates' },
    { icon: HelpCircle, label: 'Help & Support', desc: 'FAQs and contact us' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24 lg:pb-0">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/10 to-background pt-14 pb-8 px-6 lg:pt-8">
        <div className="flex items-center gap-2 mb-6">
          <Waves className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-foreground">Mornington Peninsula</span>
        </div>
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold text-foreground">{user?.full_name || 'Explorer'}</h1>
            <p className="text-sm text-muted-foreground">{user?.email || ''}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 mt-2">
        <div className="bg-card rounded-2xl border border-border overflow-hidden mb-4">
          {menuItems.map((item, i) => (
            <React.Fragment key={item.label}>
              <button
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted/50 transition-colors select-none text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
              {i < menuItems.length - 1 && <Separator />}
            </React.Fragment>
          ))}
        </div>

        {/* Logout */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden mb-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 hover:bg-muted/50 transition-colors select-none text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <LogOut className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-sm font-medium text-foreground">Sign Out</span>
          </button>
        </div>

        {/* Delete Account */}
        <div className="bg-card rounded-2xl border border-destructive/20 overflow-hidden mb-6">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button className="w-full flex items-center gap-4 px-5 py-4 hover:bg-destructive/5 transition-colors select-none text-left">
                <div className="w-9 h-9 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
                  <Trash2 className="w-4 h-4 text-destructive" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-destructive">Delete Account</p>
                  <p className="text-xs text-muted-foreground">Permanently remove your account and data</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action is permanent and cannot be undone. All your saved preferences and data will be removed immediately.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="select-none">Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDeleteAccount}
                  disabled={deleting}
                  className="bg-destructive hover:bg-destructive/90 text-destructive-foreground select-none"
                >
                  {deleting ? 'Deleting' : 'Yes, delete my account'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <p className="text-center text-xs text-muted-foreground pb-4">
          Mornington Peninsula Explorer v1.0
        </p>
      </div>
    </div>
  );
}