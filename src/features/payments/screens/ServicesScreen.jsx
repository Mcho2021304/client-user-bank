import React, { useCallback } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, RefreshControl } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useServices } from "../hooks/usePayments.js";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import { LoadingSpinner, EmptyState, Card } from "../../../shared/components/Common.jsx";

const ServiceCard = ({ item, onPress }) => (
    <TouchableOpacity onPress={onPress}>
        <Card style={styles.card}>
            <View style={styles.iconCircle}>
                <MaterialIcons name="receipt-long" size={22} color={COLORS.primary} />
            </View>
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.provider}>{item.provider}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color={COLORS.secondary} />
        </Card>
    </TouchableOpacity>
);

const ServicesScreen = ({ navigation }) => {
    const { services, loading, error, getServices } = useServices();

    const onRefresh = useCallback(() => {
        getServices();
    }, [getServices]);

    if (loading && !services.length) return <LoadingSpinner />;

    return (
        <View style={styles.container}>
            {error && !services.length ? (
                <EmptyState message={error} />
            ) : (
                <FlatList
                    data={services}
                    keyExtractor={(item) => item._id}
                    renderItem={({ item }) => (
                        <ServiceCard
                            item={item}
                            onPress={() => navigation.navigate("PaymentForm", { service: item })}
                        />
                    )}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={onRefresh} colors={[COLORS.primary]} />
                    }
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={<EmptyState message="No hay servicios disponibles" />}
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
    listContent: {
        padding: SPACING.md,
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.background,
        alignItems: "center",
        justifyContent: "center",
        marginRight: SPACING.md,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: FONT_SIZE.md,
        fontWeight: "700",
        color: COLORS.text,
    },
    provider: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textLight,
        marginTop: 2,
    },
});

export default ServicesScreen;
