import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { COLORS } from "../shared/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";

import HomeScreen from "../features/home/screens/HomeScreen";
import TransferScreen from "../features/transfers/screens/TransferScreen";
import AccountsScreen from "../features/accounts/screens/AccountsScreen";
import CreateAccountScreen from "../features/accounts/screens/CreateAccountScreen";
import ServicesScreen from "../features/payments/screens/ServicesScreen";
import PaymentFormScreen from "../features/payments/screens/PaymentFormScreen";
import TransactionsScreen from "../features/transactions/screens/TransactionsScreen";
import ProfileScreen from "../features/profile/screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeStack = () => (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.surface }}>
        <Stack.Screen name="HomeDashboard" component={HomeScreen} options={{ title: "Inicio" }} />
        <Stack.Screen name="Transfer" component={TransferScreen} options={{ title: "Transferir" }} />
    </Stack.Navigator>
);

const AccountsStack = () => (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.surface }}>
        <Stack.Screen name="AccountsList" component={AccountsScreen} options={{ title: "Mis Cuentas" }} />
        <Stack.Screen name="CreateAccount" component={CreateAccountScreen} options={{ title: "Nueva Cuenta" }} />
        <Stack.Screen name="Transfer" component={TransferScreen} options={{ title: "Transferir" }} />
    </Stack.Navigator>
);

const PaymentsStack = () => (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.surface }}>
        <Stack.Screen name="ServicesList" component={ServicesScreen} options={{ title: "Pagar Servicios" }} />
        <Stack.Screen name="PaymentForm" component={PaymentFormScreen} options={{ title: "Realizar Pago" }} />
    </Stack.Navigator>
);

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.secondary,
                tabBarStyle: {
                    backgroundColor: COLORS.surface,
                    borderTopWidth: 1,
                    borderTopColor: COLORS.border,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 4,
                },
                tabBarIcon: ({ color, size }) => {
                    let iconName;
                    if (route.name === "Inicio") iconName = "home";
                    else if (route.name === "Cuentas") iconName = "account-balance-wallet";
                    else if (route.name === "Pagos") iconName = "receipt-long";
                    else if (route.name === "Movimientos") iconName = "receipt";
                    else if (route.name === "Perfil") iconName = "person";

                    return <MaterialIcons name={iconName} size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Inicio" component={HomeStack} />
            <Tab.Screen name="Cuentas" component={AccountsStack} />
            <Tab.Screen name="Pagos" component={PaymentsStack} />
            <Tab.Screen
                name="Movimientos"
                component={TransactionsScreen}
                options={{ headerShown: true, title: "Movimientos", headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.surface }}
            />
            <Tab.Screen
                name="Perfil"
                component={ProfileScreen}
                options={{ headerShown: true, title: "Perfil", headerStyle: { backgroundColor: COLORS.primary }, headerTintColor: COLORS.surface }}
            />
        </Tab.Navigator>
    );
};

export default MainTabs;
