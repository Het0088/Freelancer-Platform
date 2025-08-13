'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export default function Navbar() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isAuthenticated = status === 'authenticated';
  const isAuthPage = pathname.includes('/login') || pathname.includes('/register');
  
  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Don't show navbar on auth pages
  if (isAuthPage) return null;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  const handleSignOut = async () => {
    closeMenus();
    await signOut({ callbackUrl: '/' });
  };

  // Get user role if authenticated
  const userRole = session?.user?.role || null;

  // Get user initials for avatar
  const userInitials = session?.user?.name 
    ? session.user.name.split(' ').map(n => n[0]).join('').toUpperCase() 
    : '';

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    ...(isAuthenticated ? [{ href: '/dashboard', label: 'Dashboard' }] : []),
    ...(isAuthenticated ? [{ href: '/chat', label: 'Messages' }] : []),
  ];

  // Role-specific links
  if (isAuthenticated && userRole === 'BUSINESS') {
    navLinks.push({ href: '/projects/post', label: 'Post a Project' });
  } else if (isAuthenticated && userRole === 'FREELANCER') {
    navLinks.push({ href: '/find-work', label: 'Find Work' });
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[var(--color-background)] shadow-md py-2' 
        : 'bg-[var(--color-background)] py-3'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <div className="flex items-center">
            <Link href="/" className="font-bold text-xl text-[var(--color-primary)]">
              FreeBiz
            </Link>
            <div className="hidden ml-8 md:flex md:space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center px-2 py-1 text-sm font-medium ${
                    pathname === link.href
                      ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)]'
                      : 'text-[var(--color-secondary-foreground)] hover:text-[var(--color-foreground)] hover:border-b-2 hover:border-[var(--color-primary)]/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  className="flex items-center text-sm rounded-full focus:outline-none"
                  onClick={toggleUserMenu}
                >
                  <span className="mr-2 text-[var(--color-foreground)]">{session?.user?.name}</span>
                  <Avatar 
                    src={session?.user?.image}
                    fallback={userInitials}
                    size="sm"
                  />
                  <svg className="ml-1 h-4 w-4 text-[var(--color-secondary-foreground)]" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-[var(--color-background)] border border-[var(--card-border)] ring-1 ring-[var(--color-foreground)]/5 focus:outline-none z-50">
                    <div className="px-4 py-3 border-b border-[var(--card-border)]">
                      <p className="text-sm text-[var(--color-foreground)]">{session?.user?.name}</p>
                      <p className="text-xs text-[var(--color-secondary-foreground)] truncate">{session?.user?.email}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      className="block px-4 py-2 text-sm text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                      onClick={closeMenus}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      className="block px-4 py-2 text-sm text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                      onClick={closeMenus}
                    >
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      className="block px-4 py-2 text-sm text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                      onClick={closeMenus}
                    >
                      Settings
                    </Link>
                    <div className="border-t border-[var(--card-border)] my-1"></div>
                    <button
                      onClick={handleSignOut}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-[var(--color-primary)]/10"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link href="/login">
                  <Button variant="outline" size="sm">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Register</Button>
                </Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-[var(--color-secondary-foreground)] hover:text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10 focus:outline-none"
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              <svg
                className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[var(--color-background)] border-t border-[var(--card-border)] shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  pathname === link.href
                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                    : 'text-[var(--color-secondary-foreground)] hover:bg-[var(--color-primary)]/5 hover:text-[var(--color-foreground)]'
                }`}
                onClick={closeMenus}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          {isAuthenticated ? (
            <div className="pt-4 pb-3 border-t border-[var(--card-border)]">
              <div className="flex items-center px-5">
                <div className="flex-shrink-0">
                  <Avatar 
                    src={session?.user?.image}
                    fallback={userInitials}
                    size="md"
                  />
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-[var(--color-foreground)]">
                    {session?.user?.name}
                  </div>
                  <div className="text-sm text-[var(--color-secondary-foreground)]">
                    {session?.user?.email}
                  </div>
                </div>
              </div>
              <div className="mt-3 px-2 space-y-1">
                <Link
                  href="/dashboard"
                  className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                  onClick={closeMenus}
                >
                  Dashboard
                </Link>
                <Link
                  href="/profile"
                  className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                  onClick={closeMenus}
                >
                  Profile
                </Link>
                <Link
                  href="/settings"
                  className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-foreground)] hover:bg-[var(--color-primary)]/10"
                  onClick={closeMenus}
                >
                  Settings
                </Link>
                <button
                  onClick={handleSignOut}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 dark:text-red-400 hover:bg-[var(--color-primary)]/10"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <div className="pt-4 pb-3 border-t border-[var(--card-border)] px-5 space-y-2">
              <Link
                href="/login"
                className="block w-full text-center rounded-md py-2 bg-white dark:bg-gray-800 text-[var(--color-foreground)] border border-[var(--card-border)]"
                onClick={closeMenus}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="block w-full text-center rounded-md py-2 bg-[var(--color-primary)] text-white"
                onClick={closeMenus}
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
} 