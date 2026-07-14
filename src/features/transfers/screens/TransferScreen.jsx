import React, { useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { useTransfers } from "../hooks/useTransfers.js";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import Input from "../../../shared/components/Input.jsx";
import Button from "../../../shared/components/Button.jsx";
import { EmptyState } from "../../../shared/components/Common.jsx";
import { formatCurrency, maskAccountNumber } from "../../../shared/utils/format.js";

const TransferScreen = ({ route, navigation }) => {
    const { accounts, loadingAccounts, createTransfer, submitting } = useTransfers();
    const preselected = route.params?.senderAccount;

    const {
        control,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            senderAccount: preselected || "",
            receptorAccount: "",
            amount: "",
            description: "",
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
            "Confirmar transferencia",
            `¿Transferir ${formatCurrency(data.amount)} a la cuenta ${data.receptorAccount}?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Confirmar",
                    onPress: async () => {
                        try {
                            await createTransfer(data);
                            Alert.alert("Transferencia exitosa", "El dinero fue enviado correctamente.", [
                                { text: "OK", onPress: () => navigation.goBack() },
                            ]);
                        } catch (error) {
                            Alert.alert(
                                "Error",
                                error.response?.data?.message || "No se pudo completar la transferencia",
                            );
                        }
                    },
                },
            ],
        );
    };

    if (!loadingAccounts && !accounts.length) {
        return <EmptyState message="Necesitas al menos una cuenta para transferir" />;
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Cuenta de origen</Text>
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
                    name="receptorAccount"
                    rules={{ required: "Cuenta destino requerida" }}
                    render={({ field: { onChange, value } }) => (
                        <Input
                            label="Cuenta destino"
                            placeholder="Número de cuenta"
                            keyboardType="number-pad"
                            value={value}
                            onChangeText={onChange}
                            error={errors.receptorAccount?.message}
                        />
                    )}
                />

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
                            placeholder="Ej: Pago de renta"
                            value={value}
                            onChangeText={onChange}
                            error={errors.description?.message}
                        />
                    )}
                />

                <Button
                    title="Transferir"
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

export default TransferScreen;
