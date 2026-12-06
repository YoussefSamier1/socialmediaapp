import { createContext, useContext, useState, useEffect } from "react";
import api, { toOne } from "./api.js";
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [token, setTok] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const setToken = (t) => {
    if (t) localStorage.setItem("token", t); else { localStorage.removeItem("token"); setUser(null); }
    setTok(t);
  };
  useEffect(() => {
    if (token) api.get("/users/profile-data").then((r) => setUser(toOne(r, "user"))).catch(() => {});
  }, [token]);
  return <Ctx.Provider value={{ token, setToken, user, setUser }}>{children}</Ctx.Provider>;
}
