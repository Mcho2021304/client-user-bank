import { useState, useEffect, useCallback } from "react";
import bankClient from "../../../shared/api/bankClient.js";

export const useTransfers = () => {
    const [accounts, setAccounts] = useState([]);
    const [loadingAccounts, setLoadingAccounts] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const loadAccounts = useCallback(async () => {
        try {
            setLoadingAccounts(true);
            const response = await bankClient.get("/accounts");
            setAccounts(response.data.accounts || []);
        } finally {
            setLoadingAccounts(false);
        }
    }, []);

    useEffect(() => {
        loadAccounts();
    }, [loadAccounts]);

    const createTransfer = async (data) => {
        try {
            setSubmitting(true);
            const response = await bankClient.post("/transfers", {
                senderAccount: data.senderAccount,
                receptorAccount: data.receptorAccount,
                amount: Number(data.amount),
                description: data.description,
            });
            return response.data.transaction;
        } finally {
            setSubmitting(false);
        }
    };

    return { accounts, loadingAccounts, createTransfer, submitting };
};
