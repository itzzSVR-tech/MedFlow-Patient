import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const MetricCard = ({
    icon,
    label,
    value,
    unit,
    trend,
    trendColor,
    iconColor,
}) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View
                    style={[
                        styles.iconContainer,
                        { backgroundColor: iconColor + "20" },
                    ]}
                >
                    {icon}
                </View>
                <View
                    style={[
                        styles.trendBadge,
                        { backgroundColor: trendColor + "20" },
                    ]}
                >
                    <Feather
                        name={trend > 0 ? "trending-up" : "trending-down"}
                        size={12}
                        color={trendColor}
                    />
                    <Text style={[styles.trendText, { color: trendColor }]}>
                        {Math.abs(trend)}%
                    </Text>
                </View>
            </View>

            <View style={styles.content}>
                <Text style={styles.label}>{label}</Text>
                <View style={styles.valueRow}>
                    <Text style={styles.value}>{value}</Text>
                    <Text style={styles.unit}>{unit}</Text>
                </View>
            </View>
        </View>
    );
};

export default MetricCard;

const styles = StyleSheet.create({
    card: {
        width: (SIZES.width - SIZES.padding * 3) / 2,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        ...SHADOWS.soft,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: SPACING.l,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    trendBadge: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderRadius: 8,
    },
    trendText: {
        fontSize: 10,
        fontWeight: "700",
        marginLeft: 2,
    },
    content: {},
    label: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSub,
        marginBottom: 4,
    },
    valueRow: {
        flexDirection: "row",
        alignItems: "baseline",
    },
    value: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    unit: {
        fontSize: 12,
        color: COLORS.textSub,
        marginLeft: 4,
    },
});
