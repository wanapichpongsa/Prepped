import { Stack } from "expo-router";
import './global.css';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: "#ffffff" }, // or any color you want
        headerShown: false, // optional: hide header if needed
      }}
    />
  );
}