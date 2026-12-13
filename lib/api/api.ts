import axios from "axios";

const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL || "https://09-auth-eta-weld.vercel.app"}/api`,
  withCredentials: true,
});

export default api;
