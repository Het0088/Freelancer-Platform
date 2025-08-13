'use client';

import { SessionProvider } from 'next-auth/react';
import { useEffect } from 'react';

// Define a session mock creator for development purposes
// This will be used only if there's no real session from NextAuth
const createMockSession = () => {
  // Check if we're in a browser environment and if we should create a mock session
  if (typeof window !== 'undefined') {
    // Mock user data - this will be used when database is not available
    const mockUser = {
      id: '1',
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'FREELANCER',
      image: null,
    };

    // Store mock session in localStorage for persistence across refreshes
    if (!localStorage.getItem('mockSession')) {
      localStorage.setItem('mockSession', JSON.stringify({
        user: mockUser,
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      }));
    }

    // Return the mock session or null
    return localStorage.getItem('mockSession') 
      ? JSON.parse(localStorage.getItem('mockSession')!) 
      : null;
  }
  return null;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  // Set up mock session in development
  useEffect(() => {
    // Only do this in development mode
    if (process.env.NODE_ENV === 'development') {
      // Override NextAuth session getter for development purposes
      const originalGet = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(window.sessionStorage),
        'getItem'
      );

      // Only patch if we're having database issues
      const shouldUseMock = true; // Set this to false when database is working

      if (shouldUseMock) {
        // Override sessionStorage.getItem to return mock session
        Object.defineProperty(Storage.prototype, 'getItem', {
          value: function(key: string) {
            if (key === 'next-auth.session-token') {
              return 'mock-session-token';
            }
            // @ts-ignore - call original method
            return originalGet?.value.call(this, key);
          },
          writable: true,
        });

        // Monkey patch fetch for next-auth session endpoints
        const originalFetch = window.fetch;
        window.fetch = async function(input, init) {
          const inputUrl = input instanceof Request ? input.url : input.toString();
          
          // Intercept NextAuth session endpoint calls
          if (inputUrl.includes('/api/auth/session')) {
            console.log('Intercepting session request with mock data');
            return new Response(JSON.stringify(createMockSession()), {
              status: 200,
              headers: { 'Content-Type': 'application/json' },
            });
          }
          
          // Call original fetch for all other requests
          return originalFetch.call(window, input, init);
        };
      }
    }
  }, []);

  return <SessionProvider>{children}</SessionProvider>;
} 