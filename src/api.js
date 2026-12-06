import axios from "axios";
import { BASE_URL } from "./config.js";
const api = axios.create({ baseURL: BASE_URL });
api.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && localStorage.getItem("token") && !e.config.url.includes("/users/sign")) {
    localStorage.removeItem("token"); window.location.hash = "#/login"; window.location.reload();
  }
  return Promise.reject(e);
});
export const errMsg = (e) => {
  const d = e.response?.data;
  const errs = Array.isArray(d?.errors) ? d.errors.map((x) => (typeof x === "string" ? x : JSON.stringify(x))) : [];
  return [d?.message, ...errs].filter(Boolean).join(" - ") || e.message;
};
export const toList = (res, keys) => {
  const d = res.data?.data;
  if (Array.isArray(d)) return d;
  for (const k of keys) if (Array.isArray(d?.[k])) return d[k];
  return [];
};
export const toOne = (res, key) => res.data?.data?.[key] || res.data?.data || {};
export const idOf = (o) => o?._id || o?.id;
export default api;
