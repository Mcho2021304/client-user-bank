import React, { useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { usePaymentForm } from "../hooks/usePayments.js";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import Input from "../../../shared/components/Input.jsx";
import Button from "../../../shared/components/Button.jsx";
import { Card, EmptyState } from "../../../shared/components/Common.jsx";
import { formatCurrency, maskAccountNumber } from "../../../shared/utils/format.js";

const PaymentFormScreen = ({ route, navigation }) => {
    const { service } = route.params;
    const { accounts, loadingAccounts, createPayment, submitting } = usePaymentForm();

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            senderAccount: "",
            amount: "",
            description: `Pago de ${service.name}`,
        },
    });

    const senderAccount = watch("senderAccount");

    useEffect(() => {
        if (!senderAccount && accounts.length) {
            setValue("senderAccount", accounts[0].accountNumber);
        }
    }, [accounts, senderAccount, setValue]);

    const onSubmit = (data) => {
        Alert.alert(
            "Confirmar pago",
            `¿Pagar ${formatCurrency(data.amount)} a ${service.name}?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Confirmar",
                    onPress: async () => {
                        try {
                            await createPayment({ ...data, serviceId: service._id });
                            Alert.alert("Pago realizado", "Tu pago se procesó correctamente.", [
                                { text: "OK", onPress: () => navigation.popToTop() },
                            ]);
                        } catch (error) {
                            Alert.alert(
                                "Error",
                                error.response?.data?.message || "No se pudo procesar el pago",
                            );
                        }
                    },
                },
            ],
        );
    };

    if (!loadingAccounts && !accounts.length) {
        return <EmptyState message="Necesitas al menos una cuenta para pagar" />;
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.content}>
                <Card style={styles.serviceCard}>
                    <Text style={styles.serviceName}>{service.name}</Text>
                    <Text style={styles.serviceProvider}>{service.provider}</Text>
                </Card>

                <Text style={styles.label}>Cuenta a debitar</Text>
                <View style={styles.chipsRow}>
                    {accounts.map((acc) => (
                        <TouchableOpacity
                            key={acc.accountNumber}
                            style={[
                                styles.chip,
                                senderAccount === acc.accountNumber && styles.chipSelected,
                            ]}
                            onPress={() => setValue("senderAccount", acc.accountNumber)}
                        >
                            <Text
                                style={[
                                    styles.chipText,
                                    senderAccount === acc.accountNumber && styles.chipTextSelected,
                                ]}
                            >
                                {acc.accountType} · {maskAccountNumber(acc.accountNumber)}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Controller
                    control={control}
                    name="amount"
                    rules={{
                        required: "Monto requerido",
                        validate: (v) => Number(v) > 0 || "El monto debe ser mayor a 0",
                    }}
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label="Monto"
                            placeholder="0.00"
                            keyboardType="decimal-pad"
                            value={value}
                            onChangeText={onChange}
                            error={errors.amount?.message}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name="description"
                    rules={{ required: "Descripción requerida" }}
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label="Descripción"
                            value={value}
                            onChangeText={onChange}
                            error={errors.description?.message}
                        />
                    )}
                />

                <Button
                    title="Pagar"
                    onPress={handleSubmit(onSubmit)}
                    loading={submitting}
                    style={styles.button}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: SPACING.lg,
    },
    serviceCard: {
        marginBottom: SPACING.lg,
    },
    serviceName: {
        fontSize: FONT_SIZE.lg,
        fontWeight: "700",
        color: COLORS.text,
    },
    serviceProvider: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textLight,
        marginTop: 2,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        fontWeight: "600",
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    chipsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: SPACING.sm,
        marginBottom: SPACING.md,
    },
    chip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    chipSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    chipText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text,
        fontWeight: "600",
    },
    chipTextSelected: {
        color: COLORS.surface,
    },
    button: {
        marginTop: SPACING.lg,
    },
});

export default PaymentFormScreen;
