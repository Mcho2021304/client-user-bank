import { useState } from "react";
import authClient from "../../../shared/api/authClient.js";
import { useAuthStore } from "../../../shared/store/authStore.js";

export const useAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const login = useAuthStore((state) => state.login);
    const logout = useAuthStore((state) => state.logout);

    const handleLogin = async (data) => {
        try {
            setLoading(true);
            setError(null);
            const response = await authClient.post("/login", {
                emailOrUsername: data.emailOrUsername,
                password: data.password,
            });

            // AuthResponseDto: { success, message, token, userDetails: { id, username, profilePicture, role }, expiresAt }
            const { token, userDetails } = response.data;

            // Esta app es exclusiva para clientes (misma regla que la web).
            if (userDetails?.role === "ADMIN_ROLE") {
                throw {
                    response: {
                        data: {
                            message:
                                "Esta aplicación es exclusiva para clientes. Usa el portal de administración.",
                        },
                    },
                };
            }

            login(token, userDetails);
            return response.data;
        } catch (err) {
            setError(err.response?.data?.message || "Error al iniciar sesión");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (data) => {
        try {
            setLoading(true);
            setError(null);

            const formData = new FormData();
            formData.append("Name", data.name);
            formData.append("Surname", data.surname);
            formData.append("Username", data.username);
            formData.append("Email", data.email);
            formData.append("Password", data.password);
            formData.append("Phone", data.phone);

            const response = await authClient.post("/register", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            return response.data;
        } catch (err) {
            setError(err.response?.data?.message || "Error al registrarse");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return { handleLogin, handleRegister, loading, error, logout };
};
