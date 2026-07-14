import { useState, useEffect, useCallback } from "react";
import bankClient from "../../../shared/api/bankClient.js";

export const useAccounts = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [creating, setCreating] = useState(false);

    const getAccounts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await bankClient.get("/accounts");
            setAccounts(response.data.accounts || []);
        } catch (err) {
            setError(err.response?.data?.message || "Error al obtener cuentas");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getAccounts();
    }, [getAccounts]);

    const createAccount = async (accountType) => {
        try {
            setCreating(true);
            const response = await bankClient.post("/accounts", { accountType });
            await getAccounts();
            return response.data.account;
        } finally {
            setCreating(false);
        }
    };

    return { accounts, loading, error, getAccounts, createAccount, creating };
};
