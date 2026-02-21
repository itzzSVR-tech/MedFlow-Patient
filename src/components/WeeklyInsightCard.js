import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const WeeklyInsightCard = ({ name = "John", percentage = "12" }) => {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.navyGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradient}
            >
                <View style={styles.content}>
                    <View style={styles.leftSection}>
                        <Text style={styles.label}>WEEKLY INSIGHT</Text>
                        <Text style={styles.title}>Looking good, {name}!</Text>
                        <Text style={styles.subtext}>
                            Your activity is up {percentage}% from last week.
                        </Text>
                    </View>

                    <View style={styles.rightSection}>
                        <View style={styles.iconCircle}>
                            <Feather
                                name="trending-up"
                                size={24}
                                color={COLORS.white}
                            />
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </View>
    );
};

export default WeeklyInsightCard;

const styles = StyleSheet.create({
    container: {
        marginHorizontal: SIZES.padding,
        marginVertical: SPACING.m,
        ...SHADOWS.medium,
    },
    gradient: {
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    leftSection: {
        flex: 1,
    },
    label: {
        fontSize: 10,
        fontWeight: "800",
        color: "rgba(255, 255, 255, 0.6)",
        letterSpacing: 1,
        marginBottom: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.white,
        marginBottom: 4,
    },
    subtext: {
        fontSize: 13,
        color: "rgba(255, 255, 255, 0.8)",
        lineHeight: 18,
    },
    rightSection: {
        marginLeft: SPACING.m,
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.3)",
    },
});
