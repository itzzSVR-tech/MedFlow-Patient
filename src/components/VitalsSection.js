import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const VitalsCard = ({ icon, label, value, unit, iconColor }) => (
    <View style={styles.card}>
        <View
            style={[
                styles.iconContainer,
                { backgroundColor: iconColor + "20" },
            ]}
        >
            {icon}
        </View>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueContainer}>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.unit}>{unit}</Text>
        </View>
    </View>
);

const VitalsSection = () => {
    return (
        <View style={styles.container}>
            <VitalsCard
                label="BMI"
                value="22.6"
                unit="kg/m²"
                iconColor={COLORS.primary}
                icon={
                    <Ionicons name="scale" size={20} color={COLORS.primary} />
                }
            />
            <VitalsCard
                label="Target Heart Rate"
                value="120/80"
                unit="mmHg"
                iconColor={COLORS.completed}
                icon={
                    <FontAwesome5
                        name="heartbeat"
                        size={20}
                        color={COLORS.completed}
                    />
                }
            />
        </View>
    );
};

export default VitalsSection;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: SIZES.padding,
        marginVertical: SPACING.m,
    },
    card: {
        width: (SIZES.width - SIZES.padding * 3) / 2,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SPACING.m,
        ...SHADOWS.soft,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: SPACING.s,
    },
    label: {
        fontSize: 10,
        fontWeight: "700",
        color: COLORS.textSub,
        marginBottom: SPACING.xs,
    },
    valueContainer: {
        flexDirection: "row",
        alignItems: "baseline",
    },
    value: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    unit: {
        fontSize: 12,
        color: COLORS.textSub,
        marginLeft: 4,
    },
});
