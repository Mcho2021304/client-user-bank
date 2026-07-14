import React, { useCallback } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useTransactions } from "../hooks/useTransactions.js";
import { COLORS, SPACING, FONT_SIZE, TRANSACTION_TYPE_LABEL } from "../../../shared/constants/theme.js";
import { LoadingSpinner, EmptyState, Card } from "../../../shared/components/Common.jsx";
import { formatCurrency, formatDate } from "../../../shared/utils/format.js";

const FILTERS = [
    { value: null, label: "Todos" },
    { value: "Deposit", label: "Depósitos" },
    { value: "Transfer", label: "Transferencias" },
    { value: "Payment", label: "Pagos" },
];

const TYPE_ICON = {
    Deposit: "arrow-downward",
    Transfer: "swap-horiz",
    Payment: "receipt-long",
};

const TransactionCard = ({ item }) => (
    <Card style={styles.card}>
        <View style={styles.iconCircle}>
            <MaterialIcons name={TYPE_ICON[item.type] || "receipt"} size={20} color={COLORS.primary} />
        </View>
        <View style={styles.info}>
            <Text style={styles.type}>{TRANSACTION_TYPE_LABEL[item.type] || item.type}</Text>
            <Text style={styles.description} numberOfLines={1}>{item.description}</Text>
            <Text style={styles.date}>{formatDate(item.date)}</Text>
        </View>
        <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
    </Card>
);

const TransactionsScreen = () => {
    const { transactions, loading, error, typeFilter, setTypeFilter, refresh } = useTransactions();

    const onRefresh = useCallback(() => {
        refresh();
    }, [refresh]);

    return (
        <View style={styles.container}>
            <View style={styles.filters}>
                {FILTERS.map((filter) => (
                    <TouchableOpacity
                        key={filter.label}
                        style={[styles.filterChip, typeFilter === filter.value && styles.filterChipSelected]}
                        onPress={() => setTypeFilter(filter.value)}
                    >
                        <Text
                            style={[
                                styles.filterText,
                                typeFilter === filter.value && styles.filterTextSelected,
                            ]}
                        >
                            {filter.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {loading && !transactions.length ? (
                <LoadingSpinner />
            ) : error && !transactions.length ? (
                <EmptyState message={error} />
            ) : (
                <FlatList
                    data={transactions}
                    keyExtractor={(item) => item._id}
                    renderItem={({ item }) => <TransactionCard item={item} />}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={onRefresh} colors={[COLORS.primary]} />
                    }
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={<EmptyState message="No hay movimientos para mostrar" />}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    filters: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: SPACING.xs,
        padding: SPACING.md,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    filterChip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    filterChipSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text,
        fontWeight: "600",
    },
    filterTextSelected: {
        color: COLORS.surface,
    },
    listContent: {
        padding: SPACING.md,
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        marginRight: SPACING.md,
    },
    info: {
        flex: 1,
    },
    type: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
    description: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textLight,
        marginTop: 1,
    },
    date: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textLight,
        marginTop: 2,
    },
    amount: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
});

export default TransactionsScreen;
