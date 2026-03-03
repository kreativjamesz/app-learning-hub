import React, { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { View, ActivityIndicator } from 'react-native';

interface RouteGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
}

export const RouteGuard: React.FC<RouteGuardProps> = ({ children, requireAuth = false }) => {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const hasRedirected = useRef(false);

  useEffect(() => {
    // Prevent multiple redirects
    if (hasRedirected.current) return;
    
    if (!isLoading) {
      if (requireAuth && !user) {
        hasRedirected.current = true;
        router.replace('/(guest)/landing');
      } else if (!requireAuth && user) {
        hasRedirected.current = true;
        router.replace('/(tabs)');
      }
    }
  }, [user, isLoading]); // Only depend on auth state changes

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  // Don't render children if redirecting
  if (requireAuth && !user) return null;
  if (!requireAuth && user) return null;

  return <>{children}</>;
};
