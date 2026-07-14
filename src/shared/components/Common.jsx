import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

export const LoadingSpinner = () => (
    <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
);

export const EmptyState = ({ message = "No hay datos disponibles" }) => (
    <View style={styles.center}>
        <Text style={styles.emptyText}>{message}</Text>
    </View>
)

export const Card = ({ children, style }) => (
    <View style={[styles.card, style]}>{children}</View>
)

export const Badge = ({ label, tone = "neutral", style }) => (
    <View style={[styles.badge, styles[`badge_${tone}`], style]}>
        <Text style={[styles.badgeText, styles[`badgeText_${tone}`]]}>{label}</Text>
    </View>
)

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        minHeight: 150,
    },
    card: {
        backgroundColor: COLORS.surface,
        padding: SPACING.md,
        borderRadius: 12,
        marginVertical: SPACING.sm,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    emptyText: {
        fontSize: FONT_SIZE.md,
        color: COLORS.secondary,
        textAlign: "center",
    },
    badge: {
        paddingHorizontal: SPACING.sm,
        paddingVertical: 4,
        borderRadius: 6,
        alignSelf: "flex-start",
    },
    badgeText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: "700",
    },
    badge_success: { backgroundColor: COLORS.success + "20" },
    badgeText_success: { color: COLORS.success },
    badge_error: { backgroundColor: COLORS.error + "20" },
    badgeText_error: { color: COLORS.error },
    badge_warning: { backgroundColor: COLORS.warning + "20" },
    badgeText_warning: { color: COLORS.warning },
    badge_neutral: { backgroundColor: COLORS.border },
    badgeText_neutral: { color: COLORS.text },
});
