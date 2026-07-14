import React, { useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAccounts } from "../hooks/useAccounts.js";
import { COLORS, SPACING, FONT_SIZE, ACCOUNT_TYPE_LABEL } from "../../../shared/constants/theme.js";
import { LoadingSpinner, EmptyState, Badge } from "../../../shared/components/Common.jsx";
import Button from "../../../shared/components/Button.jsx";
import { formatCurrency, maskAccountNumber } from "../../../shared/utils/format.js";

const AccountCard = ({ item, onTransfer }) => (
    <View style={styles.card}>
        <View style={styles.cardTop}>
            <View style={styles.iconCircle}>
                <MaterialIcons
                    name={item.accountType === "Ahorro" ? "savings" : "account-balance-wallet"}
                    size={24}
                    color={COLORS.surface}
                />
            </View>
            <Badge
                label={item.status ? "Activa" : "Inactiva"}
                tone={item.status ? "success" : "error"}
            />
        </View>
        <Text style={styles.accountType}>
            {ACCOUNT_TYPE_LABEL[item.accountType] || item.accountType}
        </Text>
        <Text style={styles.accountNumber}>{maskAccountNumber(item.accountNumber)}</Text>
        <Text style={styles.balance}>{formatCurrency(item.balance)}</Text>
        <TouchableOpacity style={styles.transferLink} onPress={onTransfer}>
            <Text style={styles.transferLinkText}>Transferir desde esta cuenta</Text>
            <MaterialIcons name="chevron-right" size={18} color={COLORS.primary} />
        </TouchableOpacity>
    </View>
);

const AccountsScreen = ({ navigation }) => {
    const { accounts, loading, error, getAccounts } = useAccounts();

    const onRefresh = useCallback(() => {
        getAccounts();
    }, [getAccounts]);

    if (loading && !accounts.length) return <LoadingSpinner />;

    return (
        <View style={styles.container}>
            {error && !accounts.length ? (
                <EmptyState message={error} />
            ) : (
                <FlatList
                    data={accounts}
                    keyExtractor={(item) => item.accountNumber}
                    renderItem={({ item }) => (
                        <AccountCard
                            item={item}
                            onTransfer={() => navigation.navigate("Transfer", { senderAccount: item.accountNumber })}
                        />
                    )}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={onRefresh} colors={[COLORS.primary]} />
                    }
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={<EmptyState message="Todavía no tienes cuentas" />}
                />
            )}
            <View style={styles.footer}>
                <Button title="Abrir nueva cuenta" onPress={() => navigation.navigate("CreateAccount")} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SPACING.md,
        paddingBottom: SPACING.xxl,
    },
    card: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        padding: SPACING.lg,
        marginBottom: SPACING.md,
    },
    cardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: SPACING.md,
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "rgba(255,255,255,0.15)",
        alignItems: "center",
        justifyContent: "center",
    },
    accountType: {
        color: COLORS.surface,
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
    },
    accountNumber: {
        color: "#cbd5e1",
        fontSize: FONT_SIZE.sm,
        marginTop: 2,
        letterSpacing: 1,
    },
    balance: {
        color: COLORS.surface,
        fontSize: FONT_SIZE.xxl,
        fontWeight: "800",
        marginTop: SPACING.md,
    },
    transferLink: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: SPACING.md,
        paddingTop: SPACING.md,
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.2)",
    },
    transferLinkText: {
        color: COLORS.surface,
        fontSize: FONT_SIZE.sm,
        fontWeight: "600",
        marginRight: SPACING.xs,
    },
    footer: {
        padding: SPACING.md,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
    },
});

export default AccountsScreen;
