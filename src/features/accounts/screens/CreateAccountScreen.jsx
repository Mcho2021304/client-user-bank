import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAccounts } from "../hooks/useAccounts.js";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import Button from "../../../shared/components/Button.jsx";

const ACCOUNT_TYPES = [
    { value: "Monetaria", label: "Cuenta Monetaria", icon: "account-balance-wallet", description: "Ideal para tu día a día." },
    { value: "Ahorro", label: "Cuenta de Ahorro", icon: "savings", description: "Ideal para hacer crecer tus ahorros." },
];

const CreateAccountScreen = ({ navigation }) => {
    const { createAccount, creating } = useAccounts();
    const [selected, setSelected] = useState("Monetaria");

    const onSubmit = async () => {
        try {
            await createAccount(selected);
            Alert.alert("Cuenta creada", "Tu nueva cuenta ya está disponible.", [
                { text: "OK", onPress: () => navigation.goBack() },
            ]);
        } catch (error) {
            Alert.alert(
                "Error",
                error.response?.data?.message || "No se pudo crear la cuenta",
            );
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Elige el tipo de cuenta</Text>
            {ACCOUNT_TYPES.map((type) => (
                <TouchableOpacity
                    key={type.value}
                    style={[styles.option, selected === type.value && styles.optionSelected]}
                    onPress={() => setSelected(type.value)}
                >
                    <View style={styles.optionIcon}>
                        <MaterialIcons name={type.icon} size={24} color={COLORS.primary} />
                    </View>
                    <View style={styles.optionText}>
                        <Text style={styles.optionLabel}>{type.label}</Text>
                        <Text style={styles.optionDescription}>{type.description}</Text>
                    </View>
                    <MaterialIcons
                        name={selected === type.value ? "radio-button-checked" : "radio-button-unchecked"}
                        size={22}
                        color={selected === type.value ? COLORS.primary : COLORS.secondary}
                    />
                </TouchableOpacity>
            ))}

            <Button
                title="Crear cuenta"
                onPress={onSubmit}
                loading={creating}
                style={styles.button}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SPACING.lg,
    },
    title: {
        fontSize: FONT_SIZE.lg,
        fontWeight: "700",
        color: COLORS.text,
        marginBottom: SPACING.lg,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: SPACING.md,
        marginBottom: SPACING.md,
    },
    optionSelected: {
        borderColor: COLORS.primary,
        borderWidth: 2,
    },
    optionIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        marginRight: SPACING.md,
    },
    optionText: {
        flex: 1,
    },
    optionLabel: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
    optionDescription: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textLight,
        marginTop: 2,
    },
    button: {
        marginTop: SPACING.lg,
    },
});

export default CreateAccountScreen;
