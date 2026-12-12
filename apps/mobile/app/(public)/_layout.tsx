import { Stack } from 'expo-router';

/** Screens that anyone can open. */
export default function PublicLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
