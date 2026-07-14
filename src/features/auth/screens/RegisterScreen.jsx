import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    Alert,
} from "react-native";

import { useForm, Controller } from "react-hook-form";
import { MaterialIcons } from "@expo/vector-icons";

import { COLORS, SPACING, FONT_SIZE } from "../../../shared/constants/theme.js";
import Input from "../../../shared/components/Input.jsx";
import Button from "../../../shared/components/Button.jsx";
import { useAuth } from '../hooks/useAuth.js'

const RegisterScreen = ({ navigation }) => {

    const { handleRegister, loading } = useAuth();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            surname: "",
            username: "",
            phone: "",
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data) => {
        try {
            const result = await handleRegister(data);

            Alert.alert(
                "Registro exitoso",
                result?.emailVerificationRequired
                    ? "Tu cuenta fue creada. Revisa tu correo para verificar la cuenta antes de iniciar sesión."
                    : "Tu cuenta ha sido creada. Ahora puedes iniciar sesión.",
                [{ text: "OK", onPress: () => navigation.navigate("Login") }]
            )
        } catch (error) {
            const message = error.response?.data?.message || "Error al registrarse";
            Alert.alert("Error", message);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.header}>
                    <View style={styles.logoCircle}>
                        <MaterialIcons name="account-balance" size={32} color={COLORS.surface} />
                    </View>
                    <Text style={styles.subtitle}>
                        Crea tu cuenta
                    </Text>
                </View>

                <View style={styles.form}>
                    <Controller
                        control={control}
                        name="name"
                        rules={{
                            required: "Nombre requerido",
                            maxLength: { value: 25, message: "Máximo 25 caracteres" },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Nombre"
                                placeholder="Tu nombre"
                                value={value}
                                onChangeText={onChange}
                                error={errors.name?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="surname"
                        rules={{
                            required: "Apellido requerido",
                            maxLength: { value: 25, message: "Máximo 25 caracteres" },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Apellido"
                                placeholder="Tu apellido"
                                value={value}
                                onChangeText={onChange}
                                error={errors.surname?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="username"
                        rules={{
                            required: "Usuario requerido",
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Usuario"
                                placeholder="nombre_usuario"
                                value={value}
                                onChangeText={onChange}
                                autoCapitalize="none"
                                error={errors.username?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="phone"
                        rules={{
                            required: "Teléfono requerido",
                            minLength: { value: 8, message: "Debe tener 8 dígitos" },
                            maxLength: { value: 8, message: "Debe tener 8 dígitos" },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Teléfono"
                                placeholder="Ej: 12345678"
                                value={value}
                                onChangeText={onChange}
                                keyboardType="phone-pad"
                                maxLength={8}
                                error={errors.phone?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="email"
                        rules={{
                            required: "Correo electrónico requerido",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Correo inválido",
                            },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Correo Electrónico"
                                placeholder="correo@ejemplo.com"
                                value={value}
                                onChangeText={onChange}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                error={errors.email?.message}
                            />
                        )}
                    />

                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: "Contraseña requerida",
                            minLength: { value: 8, message: "Mínimo 8 caracteres" },
                        }}
                        render={({ field: { onChange, value } }) => (
                            <Input
                                label="Contraseña"
                                placeholder="Mínimo 8 caracteres"
                                value={value}
                                onChangeText={onChange}
                                autoCapitalize="none"
                                secureTextEntry
                                error={errors.password?.message}
                            />
                        )}
                    />

                    <Button
                        title="Registrarse"
                        onPress={handleSubmit(onSubmit)}
                        loading={loading}
                        style={styles.button}
                    />
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        ¿Ya tienes una cuenta?{" "}
                    </Text>

                    <TouchableOpacity
                        onPress={() => navigation.navigate("Login")}
                    >
                        <Text style={styles.link}>
                            Inicia sesión
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
        padding: SPACING.xl,
        paddingVertical: SPACING.xxl,
    },
    header: {
        alignItems: "center",
        marginBottom: SPACING.xl,
        marginTop: SPACING.lg,
    },
    logoCircle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: SPACING.sm,
    },
    subtitle: {
        fontSize: FONT_SIZE.md,
        color: COLORS.secondary,
        marginTop: SPACING.sm,
    },
    form: {
        width: "100%",
    },
    button: {
        marginTop: SPACING.lg,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: SPACING.xl,
        paddingBottom: SPACING.xxl,
    },
    footerText: {
        fontSize: FONT_SIZE.md,
        color: COLORS.textLight,
    },
    link: {
        fontSize: FONT_SIZE.md,
        color: COLORS.primary,
        fontWeight: "700",
    },
});

export default RegisterScreen;
