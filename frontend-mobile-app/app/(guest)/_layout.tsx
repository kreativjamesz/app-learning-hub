import { Stack } from 'expo-router';
import { RouteGuard } from '@/components/RouteGuard';

export default function GuestLayout() {
  return (
    <RouteGuard requireAuth={false}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="landing"
          options={{
            title: 'Welcome',
          }}
        />
      </Stack>
    </RouteGuard>
  );
}
