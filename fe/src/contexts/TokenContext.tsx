import { createContext, useState, useEffect } from "react";
import { getAccessToken, saveAccessToken } from "../utils/token";
import apiClient from "../services/apiClient";
import { CanceledError } from "axios";

interface TokenContextType {
  isLoading: boolean;
  error: string;
}

const TokenContext = createContext<TokenContextType>({
  isLoading: false,
  error: "",
});

const TokenProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);

    const getToken = async () => {
      const requestConfig = {
        headers: {
          Autnorization: `Bearer ${getAccessToken()}`,
        },
      };

      try {
        const res = await apiClient.get("/token", {
          signal: controller.signal,
          ...requestConfig,
        });

        saveAccessToken(res.data.token);
      } catch (err) {
        if (!(err instanceof CanceledError)) setError((err as Error).message);
      } finally {
        setTimeout(() => {
          setIsLoading(false);
        }, 1000);
      }

      setIsLoading(false);
    };

    getToken();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <TokenContext.Provider value={{ isLoading, error }}>
      {children}
    </TokenContext.Provider>
  );
};

export { TokenContext, TokenProvider };
