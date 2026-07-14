import React from "react";
import { View, Text, StyleSheet, ScrollView, Alert, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import Button from "../../../shared/components/Button.jsx";
import { Card, LoadingSpinner } from "../../../shared/components/Common.jsx";
import { useAuthStore } from "../../../shared/store/authStore.js";
import { useProfile } from "../hooks/useProfile.js";

import avatarDefault from "../../../../assets/avatarDefault.png";

const InfoRow = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
        <MaterialIcons name={icon} size={20} color={COLORS.secondary} />
        <View style={styles.infoText}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value || "—"}</Text>
        </View>
    </View>
);

const ProfileScreen = () => {
    const { user, logout } = useAuthStore();
    const { profile, loading } = useProfile();

    const handleLogout = () => {
        Alert.alert("Cerrar Sesión", "¿Estás seguro que deseas salir?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Aceptar", onPress: () => logout() },
        ]);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={profile?.profilePicture ? { uri: profile.profilePicture } : avatarDefault}
                    style={styles.avatarImage}
                />
                <Text style={styles.userName}>
                    {profile ? `${profile.name} ${profile.surname}` : user?.username}
                </Text>
                <Text style={styles.userHandle}>@{profile?.username || user?.username}</Text>
            </View>

            <View style={styles.content}>
                {loading && !profile ? (
                    <LoadingSpinner />
                ) : (
                    <Card style={styles.infoCard}>
                        <InfoRow icon="email" label="Correo" value={profile?.email} />
                        <InfoRow icon="phone" label="Teléfono" value={profile?.phone} />
                        <InfoRow
                            icon="verified-user"
                            label="Cuenta verificada"
                            value={profile?.isEmailVerified ? "Sí" : "No"}
                        />
                    </Card>
                )}

                <Button
                    title="Cerrar Sesión"
                    variant="danger"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                />
                <Text style={styles.version}>Banco Digital v1.0.0</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingVertical: SPACING.xxl,
        backgroundColor: COLORS.surface,
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    avatarImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.background,
        marginBottom: SPACING.md,
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    userName: {
        fontSize: FONT_SIZE.xl,
        fontWeight: "700",
        color: COLORS.text,
    },
    userHandle: {
        fontSize: FONT_SIZE.md,
        color: COLORS.secondary,
    },
    content: {
        padding: SPACING.lg,
    },
    infoCard: {
        marginBottom: SPACING.xl,
    },
    infoRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: SPACING.sm,
    },
    infoText: {
        marginLeft: SPACING.md,
    },
    infoLabel: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textLight,
    },
    infoValue: {
        fontSize: FONT_SIZE.md,
        color: COLORS.text,
        fontWeight: "600",
        marginTop: 2,
    },
    logoutButton: {
        marginTop: SPACING.sm,
    },
    version: {
        textAlign: "center",
        marginTop: SPACING.xxl,
        color: COLORS.textLight,
        paddingBottom: SPACING.xl,
        fontSize: FONT_SIZE.xs,
    },
});

export default ProfileScreen;
