import React, { useState } from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../utils/supabase";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { Feather, Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../../constants/theme";
import CustomInput from "../../components/CustomInput";

const SignInScreen = ({ onSignUpPress, onSuccess }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onSignInPress = async () => {
        if (!email || !password) {
            setError("Please fill in all fields");
            return;
        }
        setLoading(true);
        setError("");

        try {
            const { error: signInError } =
                await supabase.auth.signInWithPassword({
                    email,
                    password,
                });

            if (signInError) throw signInError;
            onSuccess?.();
        } catch (err) {
            console.error("Sign in error:", err);
            setError(err.message || "An error occurred during sign in.");
        } finally {
            setLoading(false);
        }
    };

    const onGoogleSignInPress = async () => {
        // Supabase Google Auth in Expo usually requires a separate setup
        alert(
            "Google Sign-In needs additional configuration for Supabase in Expo. Please use email/password for now.",
        );
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={COLORS.softGradient}
                style={styles.background}
            />

            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={{ flex: 1 }}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <View style={styles.header}>
                            <View style={styles.logoContainer}>
                                <Ionicons
                                    name="medical"
                                    size={32}
                                    color={COLORS.primary}
                                />
                            </View>
                            <Text style={styles.title}>Welcome Back</Text>
                            <Text style={styles.subtitle}>
                                Log in to your medFlow account
                            </Text>
                        </View>

                        <View style={styles.form}>
                            <CustomInput
                                label="Email Address"
                                icon="mail"
                                placeholder="example@email.com"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />
                            <CustomInput
                                label="Password"
                                icon="lock"
                                placeholder="Min. 8 characters"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />

                            {error ? (
                                <Text style={styles.errorText}>{error}</Text>
                            ) : null}

                            <TouchableOpacity
                                style={styles.forgotPassword}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.forgotPasswordText}>
                                    Forgot Password?
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.signInButtonContainer}
                                onPress={onSignInPress}
                                disabled={loading}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={COLORS.blueGradient}
                                    style={styles.signInButton}
                                >
                                    <Text style={styles.signInButtonText}>
                                        {loading ? "Signing In..." : "Sign In"}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <View style={styles.dividerRow}>
                                <View style={styles.divider} />
                                <Text style={styles.dividerText}>OR</Text>
                                <View style={styles.divider} />
                            </View>

                            <BlurView
                                intensity={60}
                                tint="light"
                                style={styles.googleButtonWrapper}
                            >
                                <TouchableOpacity
                                    style={styles.googleButton}
                                    onPress={onGoogleSignInPress}
                                    activeOpacity={0.7}
                                >
                                    <Ionicons
                                        name="logo-google"
                                        size={20}
                                        color={COLORS.textHeader}
                                    />
                                    <Text style={styles.googleButtonText}>
                                        Continue with Google
                                    </Text>
                                </TouchableOpacity>
                            </BlurView>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>
                                    Don't have an account?{" "}
                                </Text>
                                <TouchableOpacity onPress={onSignUpPress}>
                                    <Text style={styles.signUpLinkText}>
                                        Sign Up
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

export default SignInScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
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
        paddingHorizontal: SIZES.padding,
        paddingTop: SIZES.height * 0.1,
        paddingBottom: 40,
    },
    header: {
        alignItems: "center",
        marginBottom: SPACING.xl,
    },
    logoContainer: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: SPACING.m,
        ...SHADOWS.medium,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSub,
        fontWeight: "500",
    },
    form: {
        marginTop: SPACING.m,
    },
    forgotPassword: {
        alignSelf: "flex-end",
        marginBottom: SPACING.l,
    },
    forgotPasswordText: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: "700",
    },
    signInButtonContainer: {
        borderRadius: 20,
        overflow: "hidden",
        ...SHADOWS.medium,
        marginBottom: SPACING.xl,
    },
    signInButton: {
        paddingVertical: 18,
        alignItems: "center",
    },
    signInButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: "bold",
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: SPACING.xl,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(0,0,0,0.05)",
    },
    dividerText: {
        marginHorizontal: 16,
        color: COLORS.textSub,
        fontSize: 12,
        fontWeight: "700",
    },
    googleButtonWrapper: {
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: "rgba(255, 255, 255, 0.4)",
        overflow: "hidden",
        ...SHADOWS.soft,
        marginBottom: SPACING.xl,
    },
    googleButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 16,
        backgroundColor: "rgba(255, 255, 255, 0.5)",
    },
    googleButtonText: {
        color: COLORS.textHeader,
        fontSize: 15,
        fontWeight: "700",
        marginLeft: 10,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    footerText: {
        fontSize: 14,
        color: COLORS.textSub,
        fontWeight: "500",
    },
    signUpLinkText: {
        fontSize: 14,
        color: COLORS.primary,
        fontWeight: "700",
    },
    errorText: {
        color: COLORS.critical,
        fontSize: 12,
        marginBottom: 16,
        textAlign: "center",
        fontWeight: "600",
    },
});
