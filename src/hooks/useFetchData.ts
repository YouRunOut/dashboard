import { useState, useEffect } from "react";
import { BASE_URL } from "./config";



type RequestParams = {
  endpoint: string;
  method?: "GET" | "POST";
  body?: any;
  params?: Record<string, any>;
  onLoadingStart?: () => void;
  onLoadingEnd?: () => void;
};

export function useFetchData<T>({
  endpoint,
  method = "GET",
  body,
  params,
  onLoadingStart,
  onLoadingEnd,
}: RequestParams) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!endpoint) return;

    setLoading(true);
    setError(null);
    onLoadingStart?.();

    let url = `${BASE_URL}${endpoint}`;

    if (method === "GET" && params) {
      const query = new URLSearchParams(params).toString();
      url += `?${query}`;
    }

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "POST" ? JSON.stringify(body) : undefined,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
        return res.json();
      })
      .then((json: T) => {
        console.log("API response:", json);
        setData(json);
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
        onLoadingEnd?.();
      });
  }, [endpoint, method, JSON.stringify(body), JSON.stringify(params)]);

  return { data, loading, error };
}
