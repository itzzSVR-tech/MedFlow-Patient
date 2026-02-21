import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const ActionCard = ({ icon, label }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
        <View style={styles.iconContainer}>{icon}</View>
        <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
);

const QuickActions = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.row}>
                <ActionCard
                    label="Book Doctor"
                    icon={
                        <Feather name="plus" size={24} color={COLORS.primary} />
                    }
                />
                <ActionCard
                    label="Refill Scripts"
                    icon={
                        <Feather
                            name="clipboard"
                            size={24}
                            color={COLORS.primary}
                        />
                    }
                />
                <ActionCard
                    label="Lab Results"
                    icon={
                        <MaterialCommunityIcons
                            name="microscope"
                            size={24}
                            color={COLORS.primary}
                        />
                    }
                />
            </View>
        </View>
    );
};

export default QuickActions;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: SIZES.padding,
        marginVertical: SPACING.m,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: SPACING.m,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    card: {
        width: (SIZES.width - SIZES.padding * 2 - SPACING.m * 2) / 3,
        aspectRatio: 1,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        justifyContent: "center",
        alignItems: "center",
        padding: SPACING.s,
        ...SHADOWS.soft,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.accent,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: SPACING.s,
    },
    label: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textHeader,
        textAlign: "center",
    },
});
