import AsyncStorage from "@react-native-async-storage/async-storage";

const AUTH_KEY = "user_token";

export const saveToken = async (token: string) => {
  await AsyncStorage.setItem(AUTH_KEY, token);
};

export const getToken = async () => {
  return await AsyncStorage.getItem(AUTH_KEY);
};

export const logout = async () => {
  await AsyncStorage.removeItem(AUTH_KEY);
};

export const removeToken = async () => {
  await AsyncStorage.removeItem("token");
};