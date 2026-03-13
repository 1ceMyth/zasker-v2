/**
 * Authentication Context
 * Manages user authentication state across the app
 * This is a mock implementation - replace with actual backend auth
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

// Context type definition
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

// Create context with default values
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  // State to hold current user
  const [user, setUser] = useState<User | null>(() => {
    try {
      // Load from local storage on initial render
      const savedUser = localStorage.getItem('zasker_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error('Failed to parse user from local storage:', error);
      localStorage.removeItem('zasker_user');
      return null;
    }
  });

  // Check if user is logged in
  const isAuthenticated = user !== null;

  /**
   * Mock login function
   * In real app, this would call your MERN backend API
   */
  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock validation - in real app, validate against database
    if (email && password.length >= 6) {
      // Create mock user based on email pattern
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split('@')[0],
        role: email.includes('company') ? 'company' : 'solver',
      };
      setUser(mockUser);
      localStorage.setItem('zasker_user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  /**
   * Mock signup function
   * In real app, this would call your MERN backend API
   */
  const signup = async (
    email: string,
    password: string,
    name: string,
    role: UserRole
  ): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock validation
    if (email && password.length >= 6 && name) {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        role,
      };
      setUser(newUser);
      localStorage.setItem('zasker_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  /**
   * Logout function - clears user state
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('zasker_user');
  };

  /**
   * Update current user profile fields
   * Merges partial updates and saves to localStorage
   */
  const updateUser = (updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('zasker_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
