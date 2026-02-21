import React, { useState, useEffect, useRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Animated,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    Feather,
    Ionicons,
    FontAwesome5,
    MaterialCommunityIcons,
} from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const DateItem = ({ day, date, isActive, onPress }) => (
    <TouchableOpacity
        onPress={onPress}
        style={[styles.dateItem, isActive && styles.activeDateItem]}
    >
        <Text style={[styles.dateDay, isActive && styles.activeDateText]}>
            {day}
        </Text>
        <View style={[styles.dateCircle, isActive && styles.activeDateCircle]}>
            <Text
                style={[styles.dateNumber, isActive && styles.activeDateText]}
            >
                {date}
            </Text>
        </View>
    </TouchableOpacity>
);

const AppointmentScreen = () => {
    const [selectedDate, setSelectedDate] = useState("20");
    const [selectedTime, setSelectedTime] = useState(null);
    const [queuePosition, setQueuePosition] = useState(4);
    const [waitTime, setWaitTime] = useState(25);
    const [bookingStatus, setBookingStatus] = useState("idle"); // idle, booking, success

    // Simulated real-time queue tracker
    useEffect(() => {
        const interval = setInterval(() => {
            setQueuePosition((prev) => (prev > 1 ? prev - 1 : 4));
            setWaitTime((prev) => (prev > 5 ? prev - 5 : 25));
        }, 15000); // Shift queue every 15 seconds for demo
        return () => clearInterval(interval);
    }, []);

    const dates = [
        { day: "Mon", date: "18" },
        { day: "Tue", date: "19" },
        { day: "Wed", date: "20" },
        { day: "Thu", date: "21" },
        { day: "Fri", date: "22" },
        { day: "Sat", date: "23" },
        { day: "Sun", date: "24" },
    ];

    const timeSlots = [
        "09:00 AM",
        "10:30 AM",
        "11:15 AM",
        "01:00 PM",
        "02:45 PM",
        "04:30 PM",
    ];

    const handleBook = () => {
        if (!selectedTime) return;
        setBookingStatus("booking");
        setTimeout(() => {
            setBookingStatus("success");
            setTimeout(() => setBookingStatus("idle"), 3000);
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity style={styles.headerIcon}>
                        <Feather
                            name="calendar"
                            size={24}
                            color={COLORS.primary}
                        />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Clinic Operations</Text>
                    <TouchableOpacity style={styles.headerIcon}>
                        <Feather
                            name="bell"
                            size={24}
                            color={COLORS.textHeader}
                        />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Real-time Queue Tracker (Liquid Glass) */}
                    <BlurView
                        intensity={90}
                        tint="light"
                        style={styles.queueCard}
                    >
                        <View style={styles.queueHeader}>
                            <View>
                                <Text style={styles.queueLabel}>
                                    YOUR POSITION
                                </Text>
                                <View style={styles.queueValueRow}>
                                    <Text style={styles.queuePositionText}>
                                        #{queuePosition}
                                    </Text>
                                    <View style={styles.pulseContainer}>
                                        <View style={styles.pulseDot} />
                                    </View>
                                </View>
                            </View>
                            <View style={styles.waitBadge}>
                                <Feather
                                    name="clock"
                                    size={14}
                                    color={COLORS.primary}
                                />
                                <Text style={styles.waitText}>
                                    {waitTime} mins
                                </Text>
                            </View>
                        </View>

                        {/* Progress Bar */}
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBarBg}>
                                <LinearGradient
                                    colors={COLORS.blueGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={[
                                        styles.progressBarFill,
                                        {
                                            width: `${(1 - queuePosition / 10) * 100}%`,
                                        },
                                    ]}
                                />
                            </View>
                            <View style={styles.progressLabels}>
                                <Text style={styles.progressLabel}>
                                    Check-in
                                </Text>
                                <Text style={styles.progressLabel}>
                                    Consultation
                                </Text>
                            </View>
                        </View>

                        <View style={styles.queueFooter}>
                            <MaterialCommunityIcons
                                name="door-open"
                                size={18}
                                color={COLORS.textSub}
                            />
                            <Text style={styles.roomText}>
                                Active Room:{" "}
                                <Text style={styles.boldText}>B-04</Text>
                            </Text>
                        </View>
                    </BlurView>

                    {/* Appointment Scheduler Section */}
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>
                            Book Appointment
                        </Text>
                        <Text style={styles.sectionLink}>View All</Text>
                    </View>

                    {/* Custom Date Selector */}
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.dateSelector}
                        contentContainerStyle={styles.dateContent}
                    >
                        {dates.map((item, index) => (
                            <DateItem
                                key={index}
                                day={item.day}
                                date={item.date}
                                isActive={selectedDate === item.date}
                                onPress={() => setSelectedDate(item.date)}
                            />
                        ))}
                    </ScrollView>

                    {/* Specialty Selector */}
                    <View style={styles.categoryRow}>
                        <TouchableOpacity
                            style={[styles.categoryPill, styles.activeCategory]}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    styles.activeCategoryText,
                                ]}
                            >
                                General Practice
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.categoryPill}>
                            <Text style={styles.categoryText}>Cardiology</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.categoryPill}>
                            <Text style={styles.categoryText}>Dental</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Time Slot Grid */}
                    <View style={styles.timeGrid}>
                        {timeSlots.map((time, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.timeSlot,
                                    selectedTime === time &&
                                        styles.selectedTimeSlot,
                                    index === 2 && styles.disabledTimeSlot,
                                ]}
                                onPress={() =>
                                    index !== 2 && setSelectedTime(time)
                                }
                            >
                                <Text
                                    style={[
                                        styles.timeSlotText,
                                        selectedTime === time &&
                                            styles.selectedTimeText,
                                        index === 2 && styles.disabledTimeText,
                                    ]}
                                >
                                    {time}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Action Button */}
                    <TouchableOpacity
                        style={styles.bookButtonContainer}
                        activeOpacity={0.8}
                        onPress={handleBook}
                        disabled={!selectedTime || bookingStatus !== "idle"}
                    >
                        <LinearGradient
                            colors={
                                !selectedTime
                                    ? ["#B0C4DE", "#B0C4DE"]
                                    : COLORS.blueGradient
                            }
                            style={styles.bookButton}
                        >
                            {bookingStatus === "booking" ? (
                                <Text style={styles.bookButtonText}>
                                    Processing...
                                </Text>
                            ) : bookingStatus === "success" ? (
                                <View style={styles.successRow}>
                                    <Feather
                                        name="check-circle"
                                        size={20}
                                        color={COLORS.white}
                                    />
                                    <Text style={styles.bookButtonText}>
                                        Confirmed!
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.bookButtonText}>
                                    Schedule Appointment
                                </Text>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* Spacing for bottom navigation */}
                    <View style={{ height: 120 }} />
                </ScrollView>
            </SafeAreaView>
        </View>
    );
};

export default AppointmentScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.secondary,
    },
    safeArea: {
        flex: 1,
        paddingTop: Platform.OS === "ios" ? 0 : SPACING.m,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SIZES.padding,
        paddingVertical: SPACING.m,
    },
    headerIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        ...SHADOWS.soft,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    queueCard: {
        marginHorizontal: SIZES.padding,
        marginVertical: SPACING.m,
        borderRadius: 24,
        padding: SIZES.padding,
        backgroundColor: "rgba(255, 255, 255, 0.65)",
        borderWidth: 1.5,
        borderColor: "rgba(255, 255, 255, 0.4)",
        ...SHADOWS.medium,
        overflow: "hidden",
    },
    queueHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: SPACING.xl,
    },
    queueLabel: {
        fontSize: 12,
        fontWeight: "800",
        color: COLORS.primary,
        letterSpacing: 1,
        marginBottom: 4,
    },
    queueValueRow: {
        flexDirection: "row",
        alignItems: "center",
    },
    queuePositionText: {
        fontSize: 42,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    pulseContainer: {
        marginLeft: 12,
        justifyContent: "center",
    },
    pulseDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.completed,
    },
    waitBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.accent,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 12,
    },
    waitText: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.primary,
        marginLeft: 6,
    },
    progressContainer: {
        marginBottom: SPACING.m,
    },
    progressBarBg: {
        height: 10,
        backgroundColor: "rgba(255, 255, 255, 0.5)",
        borderRadius: 5,
        overflow: "hidden",
        marginBottom: 10,
    },
    progressBarFill: {
        height: "100%",
        borderRadius: 5,
    },
    progressLabels: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    progressLabel: {
        fontSize: 11,
        fontWeight: "700",
        color: COLORS.textSub,
    },
    queueFooter: {
        flexDirection: "row",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "rgba(255, 255, 255, 0.3)",
        paddingTop: SPACING.m,
        marginTop: SPACING.s,
    },
    roomText: {
        fontSize: 13,
        color: COLORS.textSub,
        marginLeft: 8,
    },
    boldText: {
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: SIZES.padding,
        marginTop: SPACING.l,
        marginBottom: SPACING.m,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    sectionLink: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.primary,
    },
    dateSelector: {
        marginBottom: SPACING.l,
    },
    dateContent: {
        paddingHorizontal: SIZES.padding,
    },
    dateItem: {
        alignItems: "center",
        marginRight: 16,
        width: 60,
        paddingVertical: 12,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        ...SHADOWS.soft,
    },
    activeDateItem: {
        backgroundColor: COLORS.primary,
    },
    dateDay: {
        fontSize: 12,
        fontWeight: "600",
        color: COLORS.textSub,
        marginBottom: 8,
    },
    dateCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: "center",
        alignItems: "center",
    },
    activeDateCircle: {},
    dateNumber: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    activeDateText: {
        color: COLORS.white,
    },
    categoryRow: {
        flexDirection: "row",
        paddingHorizontal: SIZES.padding,
        marginBottom: SPACING.l,
    },
    categoryPill: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 15,
        backgroundColor: COLORS.white,
        marginRight: 10,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.05)",
    },
    activeCategory: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    categoryText: {
        fontSize: 13,
        fontWeight: "600",
        color: COLORS.textSub,
    },
    activeCategoryText: {
        color: COLORS.white,
    },
    timeGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        paddingHorizontal: SIZES.padding,
        justifyContent: "space-between",
    },
    timeSlot: {
        width: "31%",
        backgroundColor: COLORS.white,
        paddingVertical: 14,
        borderRadius: 15,
        alignItems: "center",
        marginBottom: SPACING.m,
        ...SHADOWS.soft,
        borderWidth: 1.5,
        borderColor: "transparent",
    },
    selectedTimeSlot: {
        borderColor: COLORS.primary,
        backgroundColor: COLORS.accent,
    },
    disabledTimeSlot: {
        backgroundColor: "#F0F0F0",
        opacity: 0.5,
    },
    timeSlotText: {
        fontSize: 13,
        fontWeight: "700",
        color: COLORS.textHeader,
    },
    selectedTimeText: {
        color: COLORS.primary,
    },
    disabledTimeText: {
        color: COLORS.textSub,
        textDecorationLine: "line-through",
    },
    bookButtonContainer: {
        marginHorizontal: SIZES.padding,
        marginTop: SPACING.l,
        borderRadius: 20,
        overflow: "hidden",
        ...SHADOWS.medium,
    },
    bookButton: {
        paddingVertical: 18,
        alignItems: "center",
        justifyContent: "center",
    },
    bookButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },
    successRow: {
        flexDirection: "row",
        alignItems: "center",
    },
});
