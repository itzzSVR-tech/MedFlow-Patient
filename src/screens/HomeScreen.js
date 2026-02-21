import React, { useState, useEffect } from "react";
import { StyleSheet, View, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";
import { supabase } from "../utils/supabase";

// Components
import Header from "../components/Header";
import VitalsSection from "../components/VitalsSection";
import AppointmentCard from "../components/AppointmentCard";
import QuickActions from "../components/QuickActions";
import WeeklyInsightCard from "../components/WeeklyInsightCard";

const HomeScreen = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const {
                data: { user },
            } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", user.id)
                .single();

            if (error) throw error;
            setProfile(data);
        } catch (error) {
            console.error("Error fetching profile:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={["top"]}>
            <LinearGradient
                colors={COLORS.softGradient}
                style={styles.background}
            />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <Header profile={profile} />
                <VitalsSection />
                <AppointmentCard />
                <QuickActions />
                <WeeklyInsightCard />
                {/* Spacing for bottom navigation */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    center: {
        justifyContent: "center",
        alignItems: "center",
    },
    background: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        height: SIZES.height * 0.4,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
});
