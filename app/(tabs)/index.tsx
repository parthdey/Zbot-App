import { Redirect } from "expo-router";
import { getToken } from "../utils/authStorage";
import { useEffect, useState } from "react";

export default function Index() {
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const check = async () => {
      const storedToken = await getToken();
      setToken(storedToken);
      setLoading(false);
    };
    check();
  }, []);

  if (loading) return null;

  if (!token) return <Redirect href="/auth/login" />;

  return <Redirect href="/screens/HomeScreen" />;
}
