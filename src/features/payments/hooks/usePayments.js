import { useState, useEffect, useCallback } from "react";
import bankClient from "../../../shared/api/bankClient.js";

export const useServices = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getServices = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await bankClient.get("/services");
            setServices(response.data.services || []);
        } catch (err) {
            setError(err.response?.data?.message || "Error al obtener servicios");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        getServices();
    }, [getServices]);

    return { services, loading, error, getServices };
};

export const usePaymentForm = () => {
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

    const createPayment = async (data) => {
        try {
            setSubmitting(true);
            const response = await bankClient.post("/payments", {
                senderAccount: data.senderAccount,
                serviceId: data.serviceId,
                amount: Number(data.amount),
                description: data.description,
            });
            return response.data.transaction;
        } finally {
            setSubmitting(false);
        }
    };

    return { accounts, loadingAccounts, createPayment, submitting };
};
