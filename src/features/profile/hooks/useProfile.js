import { useState, useEffect, useCallback } from "react";
import authClient from "../../../shared/api/authClient.js";

export const useProfile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getProfile = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await authClient.get("/profile");
            setProfile(response.data.data);
        } catch (err) {
            setError(err.response?.data?.message || "Error al obtener el perfil");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getProfile();
    }, [getProfile]);

    return { profile, loading, error, getProfile };
};
