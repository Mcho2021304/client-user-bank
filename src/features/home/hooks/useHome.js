import { useState, useEffect, useCallback } from "react";
import bankClient from "../../../shared/api/bankClient.js";

export const useHome = () => {
    const [accounts, setAccounts] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadDashboard = useCallback(async () => {
        setLoading(true);
        setError(null);

        const [accountsResult, transactionsResult] = await Promise.allSettled([
            bankClient.get("/accounts"),
            bankClient.get("/transactions/my-history"),
        ]);

        if (accountsResult.status === "fulfilled") {
            setAccounts(accountsResult.value.data.accounts || []);
        } else {
            setError(
                accountsResult.reason?.response?.data?.message ||
                    "Error al obtener cuentas",
            );
        }

        if (transactionsResult.status === "fulfilled") {
            setTransactions(transactionsResult.value.data.transactions || []);
        }

        setLoading(false);
    }, []);

    useEffect(() => {
        loadDashboard();
    }, [loadDashboard]);

    const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);
    const recentTransactions = transactions.slice(0, 5);
    const previewAccounts = accounts.slice(0, 3);

    return {
        accounts,
        previewAccounts,
        transactions,
        recentTransactions,
        totalBalance,
        loading,
        error,
        refresh: loadDashboard,
    };
};
