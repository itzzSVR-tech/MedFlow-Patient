import React, { useState, useEffect } from "react";
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    Image,
    Platform,
    ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "../utils/supabase";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const ProfileOption = ({
    icon,
    label,
    sublabel,
    color = COLORS.primary,
    isLast = false,
}) => (
    <TouchableOpacity style={[styles.option, !isLast && styles.optionBorder]}>
        <View style={[styles.optionIcon, { backgroundColor: color + "15" }]}>
            {icon}
        </View>
        <View style={styles.optionContent}>
            <Text style={styles.optionLabel}>{label}</Text>
            {sublabel && <Text style={styles.optionSublabel}>{sublabel}</Text>}
        </View>
        <Feather name="chevron-right" size={20} color={COLORS.textSub} />
    </TouchableOpacity>
);

const ProfileScreen = () => {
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

    const handleLogout = () => {
        supabase.auth.signOut();
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.softGradient}
                style={styles.background}
            />

            <SafeAreaView style={styles.safeArea}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.avatarWrapper}>
                            <Image
                                source={{
                                    uri: `https://i.pravatar.cc/150?u=${profile?.id || "default"}`,
                                }}
                                style={styles.avatar}
                            />
                            <TouchableOpacity style={styles.editBadge}>
                                <Feather
                                    name="camera"
                                    size={14}
                                    color={COLORS.white}
                                />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.userName}>
                            {profile?.full_name || "User"}
                        </Text>
                        <View style={styles.membershipBadge}>
                            <Ionicons
                                name="ribbon"
                                size={14}
                                color={COLORS.primary}
                            />
                            <Text style={styles.membershipText}>
                                Patient Member
                            </Text>
                        </View>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statLine1}>
                                182<Text style={styles.statUnit}>cm</Text>
                            </Text>
                            <Text style={styles.statLabel}>Height</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statLine1}>
                                75<Text style={styles.statUnit}>kg</Text>
                            </Text>
                            <Text style={styles.statLabel}>Weight</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statLine1}>
                                O+<Text style={styles.statUnit}></Text>
                            </Text>
                            <Text style={styles.statLabel}>Blood</Text>
                        </View>
                    </View>

                    {/* Sections */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Medical Records</Text>
                        <View style={styles.optionsCard}>
                            <ProfileOption
                                label="Conditions"
                                sublabel={
                                    profile?.medical_history?.conditions ||
                                    "No conditions listed"
                                }
                                icon={
                                    <Feather
                                        name="activity"
                                        size={20}
                                        color={COLORS.primary}
                                    />
                                }
                            />
                            <ProfileOption
                                label="Allergies"
                                sublabel={
                                    profile?.medical_history?.allergies ||
                                    "No allergies listed"
                                }
                                icon={
                                    <Feather
                                        name="alert-circle"
                                        size={20}
                                        color={COLORS.primary}
                                    />
                                }
                            />
                            <ProfileOption
                                label="Active Medications"
                                sublabel={
                                    profile?.medical_history?.medications ||
                                    "No medications"
                                }
                                icon={
                                    <MaterialIcons
                                        name="medical-services"
                                        size={20}
                                        color={COLORS.primary}
                                    />
                                }
                                isLast={true}
                            />
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Contact Info</Text>
                        <View style={styles.optionsCard}>
                            <ProfileOption
                                label="Personal Phone"
                                sublabel={profile?.contact_info}
                                icon={
                                    <Feather
                                        name="phone"
                                        size={20}
                                        color={COLORS.primary}
                                    />
                                }
                            />
                            <ProfileOption
                                label="Emergency Contact"
                                sublabel={`${profile?.emergency_contact?.name} (${profile?.emergency_contact?.phone})`}
                                icon={
                                    <Feather
                                        name="life-buoy"
                                        size={20}
                                        color={COLORS.primary}
                                    />
                                }
                                isLast={true}
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={handleLogout}
                    >
                        <Feather
                            name="log-out"
                            size={20}
                            color={COLORS.critical}
                        />
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>

                    {/* Spacing for bottom navigation */}
                    <View style={{ height: 120 }} />
                </ScrollView>
            </SafeAreaView>
        </View>
    );
};

export default ProfileScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.secondary,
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
        height: SIZES.height * 0.3,
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    header: {
        alignItems: "center",
        paddingTop: SPACING.l,
        paddingBottom: SPACING.xl,
    },
    avatarWrapper: {
        position: "relative",
        marginBottom: SPACING.m,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: COLORS.white,
        backgroundColor: COLORS.accent,
    },
    editBadge: {
        position: "absolute",
        bottom: 0,
        right: 0,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 3,
        borderColor: COLORS.white,
    },
    userName: {
        fontSize: 24,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: 6,
    },
    membershipBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.accent,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    membershipText: {
        fontSize: 12,
        fontWeight: "700",
        color: COLORS.primary,
        marginLeft: 6,
    },
    statsRow: {
        flexDirection: "row",
        backgroundColor: COLORS.white,
        marginHorizontal: SIZES.padding,
        borderRadius: SIZES.radius,
        paddingVertical: SPACING.l,
        ...SHADOWS.soft,
        marginBottom: SPACING.xl,
    },
    statItem: {
        flex: 1,
        alignItems: "center",
    },
    statLine1: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    statUnit: {
        fontSize: 12,
        color: COLORS.textSub,
        fontWeight: "normal",
    },
    statLabel: {
        fontSize: 12,
        color: COLORS.textSub,
        marginTop: 4,
    },
    divider: {
        width: 1,
        height: "60%",
        backgroundColor: "#EEEEEE",
        alignSelf: "center",
    },
    section: {
        paddingHorizontal: SIZES.padding,
        marginBottom: SPACING.xl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: SPACING.m,
    },
    optionsCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius,
        ...SHADOWS.soft,
        overflow: "hidden",
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        padding: SPACING.m,
    },
    optionBorder: {
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    optionIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginRight: SPACING.m,
    },
    optionContent: {
        flex: 1,
    },
    optionLabel: {
        fontSize: 15,
        fontWeight: "600",
        color: COLORS.textHeader,
    },
    optionSublabel: {
        fontSize: 12,
        color: COLORS.textSub,
        marginTop: 2,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: SIZES.padding,
        padding: SPACING.m,
        backgroundColor: COLORS.critical + "10",
        borderRadius: SIZES.radius,
        borderWidth: 1,
        borderColor: COLORS.critical + "20",
    },
    logoutText: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.critical,
        marginLeft: 10,
    },
});
