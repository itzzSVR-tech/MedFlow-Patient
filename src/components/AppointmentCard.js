import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const AppointmentCard = ({
    title = "General Checkup",
    doctorName = "Dr. Sarah Smith",
    time = "Tomorrow, 10:00 AM",
    doctorImage = "https://i.pravatar.cc/150?u=dr_sarah",
}) => {
    return (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <Text style={styles.headerLabel}>NEXT APPOINTMENT</Text>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>CONFIRMED</Text>
                </View>
            </View>

            <Text style={styles.title}>{title}</Text>

            <View style={styles.doctorRow}>
                <Image
                    source={{ uri: doctorImage }}
                    style={styles.doctorAvatar}
                />
                <View style={styles.doctorInfo}>
                    <Text style={styles.doctorName}>{doctorName}</Text>
                    <View style={styles.timeRow}>
                        <Feather
                            name="calendar"
                            size={14}
                            color={COLORS.textSub}
                        />
                        <Text style={styles.timeText}>{time}</Text>
                    </View>
                </View>
            </View>

            <TouchableOpacity activeOpacity={0.8}>
                <LinearGradient
                    colors={COLORS.blueGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>
                        View Appointment Details →
                    </Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    );
};

export default AppointmentCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        marginHorizontal: SIZES.padding,
        marginVertical: SPACING.m,
        ...SHADOWS.soft,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: SPACING.s,
    },
    headerLabel: {
        fontSize: 12,
        fontWeight: "800",
        color: COLORS.primary,
        letterSpacing: 0.5,
    },
    badge: {
        backgroundColor: COLORS.completed + "20",
        paddingHorizontal: SPACING.s,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: "700",
        color: COLORS.completed,
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: SPACING.m,
    },
    doctorRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: SPACING.l,
    },
    doctorAvatar: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: COLORS.accent,
    },
    doctorInfo: {
        marginLeft: SPACING.m,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textHeader,
    },
    timeRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
    },
    timeText: {
        fontSize: 13,
        color: COLORS.textSub,
        marginLeft: 6,
    },
    button: {
        height: 54,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "600",
    },
});
