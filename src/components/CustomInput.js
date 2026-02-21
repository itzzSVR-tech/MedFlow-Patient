import React from "react";
import { StyleSheet, View, Text, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";

const CustomInput = ({
    label,
    icon,
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    keyboardType = "default",
    error,
    optional = false,
}) => {
    return (
        <View style={styles.container}>
            {label && (
                <View style={styles.labelRow}>
                    <Text style={styles.label}>{label}</Text>
                    {optional && (
                        <Text style={styles.optionalText}>(Optional)</Text>
                    )}
                </View>
            )}
            <View style={[styles.inputWrapper, error && styles.inputError]}>
                {icon && (
                    <View style={styles.iconContainer}>
                        <Feather name={icon} size={20} color={COLORS.primary} />
                    </View>
                )}
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={COLORS.textSub}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                    keyboardType={keyboardType}
                    autoCapitalize="none"
                />
            </View>
            {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
    );
};

export default CustomInput;

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.m,
    },
    labelRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
    },
    label: {
        fontSize: 14,
        fontWeight: "700",
        color: COLORS.textHeader,
    },
    optionalText: {
        fontSize: 12,
        color: COLORS.textSub,
        marginLeft: 6,
        fontStyle: "italic",
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: COLORS.white,
        borderRadius: 16,
        paddingHorizontal: 12,
        height: 56,
        borderWidth: 1.5,
        borderColor: "transparent",
        ...SHADOWS.soft,
    },
    inputError: {
        borderColor: COLORS.critical,
    },
    iconContainer: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        height: "100%",
        fontSize: 15,
        color: COLORS.textHeader,
    },
    errorText: {
        color: COLORS.critical,
        fontSize: 12,
        marginTop: 4,
        fontWeight: "600",
    },
});
