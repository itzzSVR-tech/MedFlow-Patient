import React, { useEffect, useRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Animated,
    Dimensions,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { COLORS, SIZES, SHADOWS } from "../constants/theme";

const { width } = Dimensions.get("window");
const TAB_BAR_WIDTH = width - SIZES.padding * 2;
const TAB_WIDTH = TAB_BAR_WIDTH / 4;

const TabItem = ({ icon, label, isActive, onPress }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        Animated.spring(scaleAnim, {
            toValue: isActive ? 1.1 : 1,
            useNativeDriver: true,
            friction: 8,
            tension: 100,
        }).start();
    }, [isActive]);

    return (
        <TouchableOpacity
            style={styles.tabItem}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                {icon}
            </Animated.View>
            {isActive && (
                <Animated.Text
                    style={[styles.tabLabel, { opacity: scaleAnim }]}
                >
                    {label}
                </Animated.Text>
            )}
        </TouchableOpacity>
    );
};

const BottomNavigation = ({ activeTab, setActiveTab }) => {
    const tabs = [
        {
            id: "Home",
            label: "Home",
            icon: (color) => <Feather name="home" size={20} color={color} />,
        },
        {
            id: "Vitals",
            label: "Vitals",
            icon: (color) => (
                <Feather name="activity" size={20} color={color} />
            ),
        },
        {
            id: "Care AI",
            label: "Care AI",
            icon: (color) => (
                <Ionicons name="sparkles-outline" size={20} color={color} />
            ),
        },
        {
            id: "Profile",
            label: "Profile",
            icon: (color) => <Feather name="user" size={20} color={color} />,
        },
    ];

    const activeIndex = tabs.findIndex((t) => t.id === activeTab);
    const translateX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.spring(translateX, {
            toValue: activeIndex * TAB_WIDTH,
            useNativeDriver: true,
            damping: 18,
            stiffness: 150,
            mass: 0.8,
        }).start();
    }, [activeIndex]);

    return (
        <View style={styles.absoluteContainer}>
            <BlurView intensity={90} tint="light" style={styles.container}>
                {/* Sliding Pill Background */}
                <Animated.View
                    style={[
                        styles.slidingPill,
                        {
                            width: TAB_WIDTH - 12,
                            transform: [{ translateX: translateX }],
                        },
                    ]}
                />

                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    const color = isActive ? COLORS.primary : COLORS.textSub;

                    return (
                        <View
                            key={tab.id}
                            style={{ width: TAB_WIDTH, alignItems: "center" }}
                        >
                            <TabItem
                                label={tab.label}
                                icon={tab.icon(color)}
                                isActive={isActive}
                                onPress={() => setActiveTab(tab.id)}
                            />
                        </View>
                    );
                })}
            </BlurView>
        </View>
    );
};

export default BottomNavigation;

const styles = StyleSheet.create({
    absoluteContainer: {
        position: "absolute",
        bottom: 30,
        left: 0,
        right: 0,
        alignItems: "center",
        paddingHorizontal: SIZES.padding,
    },
    container: {
        flexDirection: "row",
        height: 64,
        width: "100%",
        borderRadius: 32,
        backgroundColor: "rgba(255, 255, 255, 0.6)",
        alignItems: "center",
        overflow: "hidden",
        borderWidth: 1.5,
        borderColor: "rgba(255, 255, 255, 0.4)",
        ...SHADOWS.medium,
    },
    slidingPill: {
        position: "absolute",
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.accent,
        marginHorizontal: 6, // Offset within the container
    },
    tabItem: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        paddingHorizontal: 8,
    },
    tabLabel: {
        marginLeft: 6,
        fontSize: 12,
        fontWeight: "800",
        color: COLORS.primary,
    },
});
