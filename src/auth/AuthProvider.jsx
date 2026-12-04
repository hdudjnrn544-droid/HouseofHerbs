import { useCallback, useEffect, useMemo, useState } from "react";
import AuthContext from "./auth-context.js";
import * as authApi from "./auth-api.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [serviceError, setServiceError] = useState("");

  useEffect(() => {
    let active = true;
    authApi.getSession()
      .then(({ user: sessionUser }) => {
        if (!active) return;
        setUser(sessionUser);
        setStatus(sessionUser ? "authenticated" : "unauthenticated");
      })
      .catch((error) => {
        if (!active) return;
        setServiceError(error.message);
        setStatus("unavailable");
      });
    return () => {
      active = false;
    };
  }, []);

  const signUp = useCallback(async (credentials) => {
    const result = await authApi.signUp(credentials);
    setUser(result.user);
    setServiceError("");
    setStatus("authenticated");
  }, []);

  const signIn = useCallback(async (credentials) => {
    const result = await authApi.signIn(credentials);
    setUser(result.user);
    setServiceError("");
    setStatus("authenticated");
  }, []);

  const signOut = useCallback(async () => {
    await authApi.signOut();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const value = useMemo(() => ({
    user,
    status,
    serviceError,
    signUp,
    signIn,
    signOut
  }), [user, status, serviceError, signUp, signIn, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
