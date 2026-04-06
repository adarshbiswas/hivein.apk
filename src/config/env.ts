const fallbackApiUrl = "http://localhost:8080/api/v1";

export const env = {
  appName: "HiveIn PG",
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? fallbackApiUrl,
};

export const isUsingLocalhost = env.apiUrl.includes("localhost");
