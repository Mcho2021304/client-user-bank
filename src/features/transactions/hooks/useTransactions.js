import { useState, useEffect, useCallback } from "react";
import bankClient from "../../../shared/api/bankClient.js";

export const useTransactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [typeFilter, setTypeFilter] = useState(null);

    const getTransactions = useCallback(async (type) => {
        try {
            setLoading(true);
            setError(null);
            const response = await bankClient.get("/transactions/my-history", {
                params: type ? { type } : undefined,
            });
            setTransactions(response.data.transactions || []);
        } catch (err) {
            setError(err.response?.data?.message || "Error al obtener movimientos");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getTransactions(typeFilter);
    }, [typeFilter, getTransactions]);

    return {
        transactions,
        loading,
        error,
        typeFilter,
        setTypeFilter,
        refresh: () => getTransactions(typeFilter),
    };
};
