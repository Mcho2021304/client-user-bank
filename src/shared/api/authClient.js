import axios from "axios";
import { useAuthStore } from "../store/authStore";
import { ENDPOINTS } from "../constants/endpoints";

const authClient = axios.create({
    baseURL: ENDPOINTS.AUTH,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor: attach token (usado por /profile)
authClient.interceptors.request.use(async (config) => {
    const token = useAuthStore.getState().token;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// El auth service (.NET) no expone /refresh: un 401 aquí significa
// credenciales inválidas o sesión vencida, así que solo cerramos sesión.
authClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const requestUrl = error.config?.url || "";
        const isAuthEndpoint =
            requestUrl.includes("/login") ||
            requestUrl.includes("/register") ||
            requestUrl.includes("/forgot-password") ||
            requestUrl.includes("/reset-password") ||
            requestUrl.includes("/verify-email") ||
            requestUrl.includes("/resend-verification");

        if (error.response?.status === 401 && !isAuthEndpoint) {
            useAuthStore.getState().logout();
        }
        return Promise.reject(error);
    },
);

export default authClient;
