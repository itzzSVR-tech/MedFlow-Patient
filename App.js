import React, { useState, useEffect } from "react";
import { StyleSheet, View, StatusBar, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { supabase } from "./src/utils/supabase";
import { COLORS } from "./src/constants/theme";

// Auth & Onboarding Screens
import SignInScreen from "./src/screens/Auth/SignInScreen";
import SignUpScreen from "./src/screens/Auth/SignUpScreen";
import OnboardingScreen from "./src/screens/Onboarding/OnboardingScreen";

// Main App Screens
import HomeScreen from "./src/screens/HomeScreen";
import AppointmentScreen from "./src/screens/VitalsScreen";
import CareAIScreen from "./src/screens/CareAIScreen";
import ProfileScreen from "./src/screens/ProfileScreen";

// Components
import BottomNavigation from "./src/components/BottomNavigation";

const AppContent = ({ activeTab, setActiveTab }) => {
    const [session, setSession] = useState(null);
    const [onboardingComplete, setOnboardingComplete] = useState(false);
    const [authView, setAuthView] = useState("signin");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initial session check
        supabase.auth
            .getSession()
            .then(({ data: { session: initialSession } }) => {
                setSession(initialSession);
                if (initialSession) {
                    checkOnboarding(initialSession);
                } else {
                    setLoading(false);
                }
            });

        // Listen for auth changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, currentSession) => {
            setSession(currentSession);
            if (currentSession) {
                checkOnboarding(currentSession);
            } else {
                setLoading(false);
                setOnboardingComplete(false);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const checkOnboarding = async (currentSession) => {
        try {
            const { data, error } = await supabase
                .from("profiles")
                .select("onboarding_complete")
                .eq("id", currentSession.user.id)
                .single();

            if (data?.onboarding_complete) {
                setOnboardingComplete(true);
            }
        } catch (error) {
            console.error("Error checking onboarding status:", error);
        } finally {
            setLoading(false);
        }
    };

    const renderScreen = () => {
        switch (activeTab) {
            case "Home":
                return <HomeScreen />;
            case "Vitals":
                return <AppointmentScreen />;
            case "Care AI":
                return <CareAIScreen onNavigate={setActiveTab} />;
            case "Profile":
                return <ProfileScreen />;
            default:
                return <HomeScreen />;
        }
    };

    if (loading) {
        return (
            <View style={[styles.container, styles.center]}>
                <StatusBar barStyle="dark-content" />
                <ActivityIndicator size="large" color={COLORS.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {session ? (
                <>
                    {!onboardingComplete ? (
                        <OnboardingScreen
                            onComplete={() => setOnboardingComplete(true)}
                        />
                    ) : (
                        <>
                            <View style={{ flex: 1 }}>{renderScreen()}</View>
                            <BottomNavigation
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                            />
                        </>
                    )}
                </>
            ) : (
                <>
                    {authView === "signin" ? (
                        <SignInScreen
                            onSignUpPress={() => setAuthView("signup")}
                        />
                    ) : (
                        <SignUpScreen
                            onSignInPress={() => setAuthView("signin")}
                            onSignUpSuccess={() => setAuthView("signin")}
                        />
                    )}
                </>
            )}
        </View>
    );
};

export default function App() {
    const [activeTab, setActiveTab] = useState("Home");

    return (
        <SafeAreaProvider>
            <AppContent activeTab={activeTab} setActiveTab={setActiveTab} />
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    center: {
        justifyContent: "center",
        alignItems: "center",
    },
});
