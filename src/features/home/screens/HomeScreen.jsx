import React, { useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useHome } from "../hooks/useHome.js";
import { useAuthStore } from "../../../shared/store/authStore.js";
import { COLORS, SPACING, FONT_SIZE, TRANSACTION_TYPE_LABEL } from "../../../shared/constants/theme.js";
import { Card, LoadingSpinner, EmptyState } from "../../../shared/components/Common.jsx";
import { formatCurrency, maskAccountNumber, formatDate } from "../../../shared/utils/format.js";

const QuickAction = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.quickAction} onPress={onPress}>
        <View style={styles.quickActionIcon}>
            <MaterialIcons name={icon} size={24} color={COLORS.primary} />
        </View>
        <Text style={styles.quickActionLabel}>{label}</Text>
    </TouchableOpacity>
);

const TransactionRow = ({ item }) => (
    <View style={styles.transactionRow}>
        <View>
            <Text style={styles.transactionType}>
                {TRANSACTION_TYPE_LABEL[item.type] || item.type}
            </Text>
            <Text style={styles.transactionDate}>{formatDate(item.date)}</Text>
        </View>
        <Text style={styles.transactionAmount}>{formatCurrency(item.amount)}</Text>
    </View>
);

const HomeScreen = ({ navigation }) => {
    const user = useAuthStore((state) => state.user);
    const {
        previewAccounts,
        recentTransactions,
        totalBalance,
        loading,
        error,
        refresh,
    } = useHome();

    const onRefresh = useCallback(() => {
        refresh();
    }, [refresh]);

    if (loading && !previewAccounts.length) return <LoadingSpinner />;

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            refreshControl={
                <RefreshControl refreshing={loading} onRefresh={onRefresh} colors={[COLORS.primary]} />
            }
        >
            <Text style={styles.greeting}>
                Hola, {user?.username || "cliente"} 👋
            </Text>

            <Card style={styles.balanceCard}>
                <Text style={styles.balanceLabel}>Saldo total</Text>
                <Text style={styles.balanceValue}>{formatCurrency(totalBalance)}</Text>
                <Text style={styles.balanceSub}>
                    {previewAccounts.length} cuenta{previewAccounts.length === 1 ? "" : "s"} activa{previewAccounts.length === 1 ? "" : "s"}
                </Text>
            </Card>

            <View style={styles.quickActions}>
                <QuickAction
                    icon="swap-horiz"
                    label="Transferir"
                    onPress={() => navigation.navigate("Transfer")}
                />
                <QuickAction
                    icon="add"
                    label="Nueva cuenta"
                    onPress={() => navigation.getParent()?.navigate("Cuentas", { screen: "CreateAccount" })}
                />
            </View>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Mis cuentas</Text>
            </View>
            {error && !previewAccounts.length ? (
                <EmptyState message={error} />
            ) : (
                previewAccounts.map((account) => (
                    <Card key={account.accountNumber} style={styles.accountCard}>
                        <View>
                            <Text style={styles.accountType}>{account.accountType}</Text>
                            <Text style={styles.accountNumber}>
                                {maskAccountNumber(account.accountNumber)}
                            </Text>
                        </View>
                        <Text style={styles.accountBalance}>{formatCurrency(account.balance)}</Text>
                    </Card>
                ))
            )}

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Movimientos recientes</Text>
            </View>
            {recentTransactions.length ? (
                <Card style={styles.transactionsCard}>
                    {recentTransactions.map((tx) => (
                        <TransactionRow key={tx._id} item={tx} />
                    ))}
                </Card>
            ) : (
                <EmptyState message="Aún no tienes movimientos" />
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: SPACING.md,
        paddingBottom: SPACING.xxl,
    },
    greeting: {
        fontSize: FONT_SIZE.xl,
        fontWeight: "700",
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    balanceCard: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    balanceLabel: {
        color: "#cbd5e1",
        fontSize: FONT_SIZE.sm,
    },
    balanceValue: {
        color: COLORS.surface,
        fontSize: FONT_SIZE.huge,
        fontWeight: "800",
        marginTop: SPACING.xs,
    },
    balanceSub: {
        color: "#cbd5e1",
        fontSize: FONT_SIZE.xs,
        marginTop: SPACING.sm,
    },
    quickActions: {
        flexDirection: "row",
        gap: SPACING.md,
        marginTop: SPACING.lg,
    },
    quickAction: {
        alignItems: "center",
        flex: 1,
    },
    quickActionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.surface,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.xs,
    },
    quickActionLabel: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.text,
        fontWeight: "600",
    },
    sectionHeader: {
        marginTop: SPACING.xl,
        marginBottom: SPACING.xs,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: "700",
        color: COLORS.text,
    },
    accountCard: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    accountType: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
    accountNumber: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textLight,
        marginTop: 2,
    },
    accountBalance: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.primary,
    },
    transactionsCard: {
        padding: 0,
    },
    transactionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    transactionType: {
        fontSize: FONT_SIZE.md,
        fontWeight: "600",
        color: COLORS.text,
    },
    transactionDate: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textLight,
        marginTop: 2,
    },
    transactionAmount: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
});

export default HomeScreen;
