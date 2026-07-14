import axios from "axios";
import { ENDPOINTS } from "../constants/endpoints";
import { useAuthStore } from "../store/authStore";

const bankClient = axios.create({
    baseURL: ENDPOINTS.USER,
    headers: {
        "Content-Type": "application/json",
    },
});

bankClient.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// SistemaBancario-user no soporta refresh de token: si el JWT expiró (8h)
// o el rol no es válido, cerramos sesión para forzar un nuevo login.
bankClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            useAuthStore.getState().logout();
        }
        return Promise.reject(error);
    },
);

export default bankClient;
