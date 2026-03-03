import { Stack } from 'expo-router';
import { RouteGuard } from '@/components/RouteGuard';

export default function AuthLayout() {
  return (
    <RouteGuard requireAuth={false}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="login"
          options={{
            title: 'Login',
          }}
        />
        <Stack.Screen
          name="register"
          options={{
            title: 'Register',
          }}
        />
      </Stack>
    </RouteGuard>
  );
}