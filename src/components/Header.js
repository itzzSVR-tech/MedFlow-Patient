import React from "react";
import { StyleSheet, View, Text, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const Header = ({ profile }) => {
    const displayName = profile?.full_name?.split(" ")[0] || "User";
    const displayAvatar = profile?.id
        ? `https://i.pravatar.cc/150?u=${profile.id}`
        : `https://i.pravatar.cc/150?u=default`;

    return (
        <View style={styles.container}>
            <View style={styles.leftSection}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={{ uri: displayAvatar }}
                        style={styles.avatar}
                    />
                    <View style={styles.statusIndicator} />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.greeting}>GOOD MORNING,</Text>
                    <Text style={styles.name}>{displayName}</Text>
                </View>
            </View>

            <View style={styles.rightSection}>
                <View style={styles.iconContainer}>
                    <Feather name="bell" size={24} color={COLORS.primary} />
                </View>
            </View>
        </View>
    );
};

export default Header;

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: SIZES.padding,
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.m,
    },
    leftSection: {
        flexDirection: "row",
        alignItems: "center",
    },
    avatarContainer: {
        position: "relative",
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.accent,
    },
    statusIndicator: {
        position: "absolute",
        bottom: 2,
        right: 2,
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.completed,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    textContainer: {
        marginLeft: SPACING.m,
    },
    greeting: {
        fontSize: 10,
        fontWeight: "600",
        color: COLORS.textSub,
        letterSpacing: 1,
    },
    name: {
        fontSize: 20,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    rightSection: {},
    iconContainer: {
        width: 44,
        height: 44,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        ...SHADOWS.soft,
    },
});
