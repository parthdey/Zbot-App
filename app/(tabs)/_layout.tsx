import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { getToken } from "../utils/authStorage";
import { Redirect } from "expo-router";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const checkToken = async () => {
      const storedToken = await getToken();
      setToken(storedToken);
      setLoading(false);
    };
    checkToken();
  }, []);

  if (loading) return null; // splash state

  if (!token) {
    return (
      <Stack>
        <Stack.Screen
            name="auth/login"
            options={{ headerShown: false, animation: "fade" }}
          />
        <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
      </Stack>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="screens/HomeScreen" />
    </Stack>
  );
}
