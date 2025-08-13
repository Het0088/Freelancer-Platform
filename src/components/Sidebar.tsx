'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';
import { Avatar } from '@/components/ui/Avatar';

const sidebarLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: 'home' },
  { href: '/projects', label: 'Projects', icon: 'folder' },
  { href: '/chat', label: 'Messages', icon: 'message' },
  { href: '/find-work', label: 'Find Work', icon: 'search' },
  { href: '/profile', label: 'Profile', icon: 'user' },
  { href: '/settings', label: 'Settings', icon: 'settings' },
];

// Pages where the sidebar should not be shown
const sidebarHiddenPaths = ['/', '/login', '/register'];

export default function Sidebar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  
  // Determine if sidebar should be visible based on the current path
  const isSidebarVisible = !sidebarHiddenPaths.includes(pathname);
  
  // Add/remove the sidebar-visible class to the body when the sidebar visibility changes
  useEffect(() => {
    if (isSidebarVisible) {
      document.body.classList.add('sidebar-visible');
    } else {
      document.body.classList.remove('sidebar-visible');
    }
    
    return () => {
      document.body.classList.remove('sidebar-visible');
    };
  }, [isSidebarVisible]);
  
  // Don't render anything if the sidebar should be hidden
  if (!isSidebarVisible) return null;
  
  const getIcon = (name: string) => {
    switch (name) {
      case 'home':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        );
      case 'folder':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          </svg>
        );
      case 'message':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        );
      case 'search':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        );
      case 'user':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        );
      case 'settings':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  // Get user name or use fallback
  const userName = session?.user?.name || 'User';
  
  // Get user initials for avatar
  const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="w-64 fixed left-0 top-0 h-full bg-[var(--card-bg)] border-r border-[var(--card-border)] flex flex-col">
      <div className="flex-1 py-5 px-4">
        <div className="mb-8">
          <Link href="/" className="text-xl font-bold text-[var(--color-primary)]">
            FreeBiz
          </Link>
        </div>
        <nav className="space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center px-4 py-3 rounded-md transition-colors ${
                pathname === link.href
                  ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                  : 'text-[var(--color-secondary-foreground)] hover:bg-[var(--color-primary)]/5 hover:text-[var(--color-foreground)]'
              }`}
            >
              <span className="mr-3 text-[var(--color-secondary-foreground)]">
                {getIcon(link.icon)}
              </span>
              <span className="text-[15px] font-medium">{link.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      
      <div className="p-4 border-t border-[var(--card-border)]">
        <div className="flex items-center">
          <div className="relative flex-shrink-0">
            <Avatar
              size="md"
              fallback={userInitials}
              className="border-2 border-[var(--card-border)]"
            />
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-[var(--color-foreground)]">{userName}</p>
            <Link href="/profile" className="text-xs text-[var(--color-primary)] hover:underline">
              View profile
            </Link>
          </div>
        </div>
        <div className="mt-4 text-xs text-[var(--color-secondary-foreground)] flex items-center">
          <div className="flex items-center mr-4">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-1"></span>
            <span>Air: Severe</span>
          </div>
          <div>Saturday</div>
        </div>
      </div>
    </div>
  );
} 