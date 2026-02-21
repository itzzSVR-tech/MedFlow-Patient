import React, { useState } from "react";
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../../constants/theme";
import CustomInput from "../../components/CustomInput";
import { supabase } from "../../utils/supabase";

const OnboardingScreen = ({ onComplete }) => {
    const [submitting, setSubmitting] = useState(false);
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    // Form State
    const [personal, setPersonal] = useState({
        fullName: "",
        dob: "",
        contact: "",
        address: "",
    });

    const [emergency, setEmergency] = useState({
        name: "",
        phone: "",
    });

    const [medical, setMedical] = useState({
        conditions: "",
        allergies: "",
        medications: "",
    });

    const nextStep = async () => {
        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            handleComplete();
        }
    };
    const handleComplete = async () => {
        const {
            data: { user },
        } = await supabase.auth.getUser();
        if (!user) return;
        setSubmitting(true);

        const profileData = {
            id: user.id,
            full_name: personal.fullName,
            dob: personal.dob,
            contact_info: personal.contact,
            address: personal.address,
            emergency_contact: emergency,
            medical_history: medical,
            onboarding_complete: true,
            updated_at: new Date().toISOString(),
        };

        try {
            const { error } = await supabase
                .from("profiles")
                .upsert(profileData);

            if (error) throw error;
            onComplete?.();
        } catch (error) {
            console.error("Error saving profile:", error);
            // Log full error details if available
            if (error.message) console.error("Error Message:", error.message);
            if (error.details) console.error("Error Details:", error.details);
            if (error.hint) console.error("Error Hint:", error.hint);

            Alert.alert(
                "Error",
                "Failed to save your profile. Please try again.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const renderStepHeader = () => {
        const titles = {
            1: "Personal Information",
            2: "Emergency Contact",
            3: "Medical History",
        };

        const subtitles = {
            1: "Let's start with your basic details",
            2: "Who should we contact in an emergency?",
            3: "A few clinical details to get started",
        };

        return (
            <View style={styles.stepHeader}>
                <View style={styles.progressHeader}>
                    <Text style={styles.stepCount}>
                        Step {step} of {totalSteps}
                    </Text>
                    <View style={styles.progressBarWrapper}>
                        <View
                            style={[
                                styles.progressBarFill,
                                { width: `${(step / totalSteps) * 100}%` },
                            ]}
                        />
                    </View>
                </View>
                <Text style={styles.title}>{titles[step]}</Text>
                <Text style={styles.subtitle}>{subtitles[step]}</Text>
            </View>
        );
    };

    const renderStep1 = () => (
        <View style={styles.stepContent}>
            <CustomInput
                label="Full Name"
                icon="user"
                placeholder="John Doe"
                value={personal.fullName}
                onChangeText={(val) =>
                    setPersonal({ ...personal, fullName: val })
                }
            />
            <CustomInput
                label="Date of Birth"
                icon="calendar"
                placeholder="DD/MM/YYYY"
                value={personal.dob}
                onChangeText={(val) => setPersonal({ ...personal, dob: val })}
            />
            <CustomInput
                label="Contact Number"
                icon="phone"
                placeholder="+1 234 567 8900"
                value={personal.contact}
                onChangeText={(val) =>
                    setPersonal({ ...personal, contact: val })
                }
                keyboardType="phone-pad"
            />
            <CustomInput
                label="Physical Address"
                icon="map-pin"
                placeholder="123 Health St, Medical City"
                value={personal.address}
                onChangeText={(val) =>
                    setPersonal({ ...personal, address: val })
                }
            />
        </View>
    );

    const renderStep2 = () => (
        <View style={styles.stepContent}>
            <CustomInput
                label="Contact Person Name"
                icon="user"
                placeholder="Jane Doe"
                value={emergency.name}
                onChangeText={(val) =>
                    setEmergency({ ...emergency, name: val })
                }
            />
            <CustomInput
                label="Emergency Phone"
                icon="phone"
                placeholder="+1 234 567 8900"
                value={emergency.phone}
                onChangeText={(val) =>
                    setEmergency({ ...emergency, phone: val })
                }
                keyboardType="phone-pad"
            />
            <View style={styles.infoBox}>
                <Feather name="info" size={16} color={COLORS.primary} />
                <Text style={styles.infoBoxText}>
                    This information will be used to alert your nearest and
                    dearest in case of critical health events.
                </Text>
            </View>
        </View>
    );

    const renderStep3 = () => (
        <View style={styles.stepContent}>
            <CustomInput
                label="Pre-existing Conditions"
                icon="activity"
                placeholder="Diabetes, Hypertension, etc."
                value={medical.conditions}
                onChangeText={(val) =>
                    setMedical({ ...medical, conditions: val })
                }
                optional
            />
            <CustomInput
                label="Known Allergies"
                icon="alert-circle"
                placeholder="Penicillin, Peanuts, etc."
                value={medical.allergies}
                onChangeText={(val) =>
                    setMedical({ ...medical, allergies: val })
                }
            />
            <CustomInput
                label="Current Medications"
                icon="plus-circle"
                placeholder="Aspirin, Insulin, etc."
                value={medical.medications}
                onChangeText={(val) =>
                    setMedical({ ...medical, medications: val })
                }
                optional
            />
        </View>
    );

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
                        contentContainerStyle={styles.scrollContainer}
                        showsVerticalScrollIndicator={false}
                    >
                        {renderStepHeader()}

                        {step === 1 && renderStep1()}
                        {step === 2 && renderStep2()}
                        {step === 3 && renderStep3()}

                        <View style={styles.footer}>
                            {step > 1 && (
                                <TouchableOpacity
                                    style={styles.backButton}
                                    onPress={prevStep}
                                >
                                    <Text style={styles.backButtonText}>
                                        Back
                                    </Text>
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity
                                style={[
                                    styles.nextButtonContainer,
                                    step === 1 && { width: "100%" },
                                ]}
                                onPress={nextStep}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={COLORS.blueGradient}
                                    style={styles.nextButton}
                                >
                                    <Text style={styles.nextButtonText}>
                                        {submitting
                                            ? "Saving..."
                                            : step === totalSteps
                                              ? "Complete Onboarding"
                                              : "Continue"}
                                    </Text>
                                    {!submitting && (
                                        <Feather
                                            name="arrow-right"
                                            size={18}
                                            color={COLORS.white}
                                        />
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

export default OnboardingScreen;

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
        height: SIZES.height * 0.3,
    },
    safeArea: {
        flex: 1,
    },
    scrollContainer: {
        paddingHorizontal: SIZES.padding,
        paddingTop: SPACING.xl,
        paddingBottom: 40,
    },
    stepHeader: {
        marginBottom: SPACING.xl,
    },
    progressHeader: {
        marginBottom: SPACING.m,
    },
    stepCount: {
        fontSize: 12,
        fontWeight: "800",
        color: COLORS.primary,
        textTransform: "uppercase",
        letterSpacing: 1,
        marginBottom: 8,
    },
    progressBarWrapper: {
        height: 6,
        backgroundColor: "rgba(0,0,0,0.05)",
        borderRadius: 3,
        width: "100%",
    },
    progressBarFill: {
        height: "100%",
        backgroundColor: COLORS.primary,
        borderRadius: 3,
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSub,
        fontWeight: "500",
    },
    stepContent: {
        flex: 1,
    },
    infoBox: {
        flexDirection: "row",
        backgroundColor: COLORS.accent,
        padding: 16,
        borderRadius: 16,
        marginTop: SPACING.m,
        borderWidth: 1,
        borderColor: "rgba(0,0,0,0.05)",
    },
    infoBoxText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 13,
        lineHeight: 18,
        color: COLORS.primary,
        fontWeight: "600",
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: SPACING.xl,
        gap: 12,
    },
    backButton: {
        flex: 1,
        height: 56,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1.5,
        borderColor: "rgba(0,0,0,0.1)",
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: "700",
        color: COLORS.textSub,
    },
    nextButtonContainer: {
        flex: 2,
        borderRadius: 16,
        overflow: "hidden",
        ...SHADOWS.medium,
    },
    nextButton: {
        height: 56,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    nextButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: COLORS.white,
    },
});
