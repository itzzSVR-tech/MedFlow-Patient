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
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../../constants/theme";
import CustomInput from "../../components/CustomInput";

const SignUpScreen = ({ onSignInPress, onSignUpSuccess }) => {
    const [emailAddress, setEmailAddress] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const onSignUpPress = async () => {
        if (!emailAddress || !password) {
            setError("Please fill in all fields");
            return;
        }
        setLoading(true);
        setError("");

        try {
            const { error: signUpError } = await supabase.auth.signUp({
                email: emailAddress,
                password,
            });

            if (signUpError) throw signUpError;
            onSignUpSuccess?.();
        } catch (err) {
            console.error("Sign up error:", err);
            setError(err.message || "An error occurred during sign up.");
        } finally {
            setLoading(false);
        }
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
                                    name="person-add"
                                    size={32}
                                    color={COLORS.primary}
                                />
                            </View>
                            <Text style={styles.title}>Create Account</Text>
                            <Text style={styles.subtitle}>
                                Begin your healthcare journey today
                            </Text>
                        </View>

                        <View style={styles.form}>
                            <CustomInput
                                label="Email Address"
                                icon="mail"
                                placeholder="example@email.com"
                                value={emailAddress}
                                onChangeText={setEmailAddress}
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
                                style={styles.signInButtonContainer}
                                onPress={onSignUpPress}
                                disabled={loading}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={COLORS.blueGradient}
                                    style={styles.signInButton}
                                >
                                    <Text style={styles.signInButtonText}>
                                        {loading
                                            ? "Creating Account..."
                                            : "Sign Up"}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>
                                    Already have an account?{" "}
                                </Text>
                                <TouchableOpacity onPress={onSignInPress}>
                                    <Text style={styles.signUpLinkText}>
                                        Sign In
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

export default SignUpScreen;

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
        textAlign: "center",
        fontWeight: "500",
    },
    form: {
        marginTop: SPACING.m,
    },
    signInButtonContainer: {
        borderRadius: 20,
        overflow: "hidden",
        ...SHADOWS.medium,
        marginVertical: SPACING.xl,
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
