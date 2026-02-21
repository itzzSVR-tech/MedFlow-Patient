import React, { useState, useEffect, useRef } from "react";
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    Platform,
    Animated,
} from "react-native";
import { Feather, Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, SIZES, SHADOWS } from "../constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";

import { sendMessageToGemini } from "../utils/gemini";

import Markdown from "react-native-markdown-display";

const ChatBubble = ({ message, isAI, isTyping, action, onAction }) => {
    const markdownStyles = {
        body: {
            color: isAI ? COLORS.textHeader : COLORS.white,
            fontSize: 15,
            lineHeight: 22,
        },
        paragraph: {
            marginTop: 0,
            marginBottom: 0,
        },
        strong: {
            fontWeight: "bold",
        },
        bullet_list: {
            marginVertical: 4,
        },
        list_item: {
            marginVertical: 2,
        },
        code_inline: {
            backgroundColor: isAI
                ? "rgba(0,0,0,0.05)"
                : "rgba(255,255,255,0.2)",
            borderRadius: 4,
            paddingHorizontal: 4,
        },
    };

    return (
        <View
            style={[
                styles.bubbleContainer,
                isAI ? styles.aiContainer : styles.userContainer,
            ]}
        >
            {isAI && (
                <View style={styles.aiAvatar}>
                    <Ionicons name="sparkles" size={14} color={COLORS.white} />
                </View>
            )}
            <View style={isAI ? styles.aiMessageWrapper : null}>
                <View
                    style={[
                        styles.bubble,
                        isAI ? styles.aiBubble : styles.userBubble,
                        action === "BOOK_APPOINTMENT" && styles.referralBubble,
                    ]}
                >
                    {isTyping ? (
                        <View style={styles.typingContainer}>
                            <View style={styles.typingDot} />
                            <View style={styles.typingDot} />
                            <View style={styles.typingDot} />
                        </View>
                    ) : (
                        <Markdown style={markdownStyles}>{message}</Markdown>
                    )}
                </View>

                {action === "BOOK_APPOINTMENT" && !isTyping && (
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => onAction?.(action)}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={[COLORS.primary, "#4F46E5"]}
                            style={styles.actionGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Feather
                                name="calendar"
                                size={16}
                                color={COLORS.white}
                            />
                            <Text style={styles.actionButtonText}>
                                Book Appointment Now
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

import AsyncStorage from "@react-native-async-storage/async-storage";

const INITIAL_GREETING =
    "Hello! I am Care AI, your clinical therapist assistant. How are you feeling emotionally today?";

const CareAIScreen = ({ onNavigate }) => {
    const [sessions, setSessions] = useState([]);
    const [activeSessionId, setActiveSessionId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showHistory, setShowHistory] = useState(false);

    const scrollViewRef = useRef();
    const sidebarAnim = useRef(new Animated.Value(-SIZES.width * 0.75)).current;

    useEffect(() => {
        loadSessions();
    }, []);

    useEffect(() => {
        // Update messages when active session changes
        const active = sessions.find((s) => s.id === activeSessionId);
        if (active) {
            setMessages(active.messages);
        }
    }, [activeSessionId]);

    const loadSessions = async () => {
        try {
            const stored = await AsyncStorage.getItem("care_ai_sessions");
            if (stored) {
                const parsed = JSON.parse(stored);
                setSessions(parsed);
                if (parsed.length > 0) {
                    setActiveSessionId(parsed[0].id);
                } else {
                    startNewSession();
                }
            } else {
                startNewSession();
            }
        } catch (error) {
            console.error("Error loading sessions:", error);
            startNewSession();
        }
    };

    const saveSessions = async (updatedSessions) => {
        try {
            await AsyncStorage.setItem(
                "care_ai_sessions",
                JSON.stringify(updatedSessions),
            );
        } catch (error) {
            console.error("Error saving sessions:", error);
        }
    };

    const startNewSession = () => {
        const newId = Date.now().toString();
        const newSession = {
            id: newId,
            title: "New Conversation",
            lastModified: new Date().toISOString(),
            messages: [{ id: 1, text: INITIAL_GREETING, isAI: true }],
        };
        const updated = [newSession, ...sessions];
        setSessions(updated);
        setActiveSessionId(newId);
        setMessages(newSession.messages);
        saveSessions(updated);
        setShowHistory(false);
    };

    const toggleHistory = () => {
        const toValue = showHistory ? -SIZES.width * 0.75 : 0;
        Animated.timing(sidebarAnim, {
            toValue,
            duration: 300,
            useNativeDriver: true,
        }).start();
        setShowHistory(!showHistory);
    };

    const handleSend = async (text = inputText) => {
        if (!text.trim() || isLoading) return;

        const userMsg = { id: Date.now(), text, isAI: false };
        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInputText("");
        setIsLoading(true);

        try {
            const history = updatedMessages.map((msg) => ({
                role: msg.isAI ? "model" : "user",
                parts: [{ text: msg.text }],
            }));

            let aiRawResponse = await sendMessageToGemini(text, history);
            const hasBookingAction = aiRawResponse.includes(
                "[ACTION:BOOK_APPOINTMENT]",
            );
            const cleanedResponse = aiRawResponse
                .replace("[ACTION:BOOK_APPOINTMENT]", "")
                .trim();

            const aiMsg = {
                id: Date.now() + 1,
                text: cleanedResponse,
                isAI: true,
                action: hasBookingAction ? "BOOK_APPOINTMENT" : null,
            };

            const finalMessages = [...updatedMessages, aiMsg];
            setMessages(finalMessages);

            // Update session in history
            const updatedSessions = sessions.map((s) => {
                if (s.id === activeSessionId) {
                    return {
                        ...s,
                        messages: finalMessages,
                        lastModified: new Date().toISOString(),
                        // Auto-generate title from first user message if still "New Conversation"
                        title:
                            s.title === "New Conversation"
                                ? text.length > 30
                                    ? text.substring(0, 27) + "..."
                                    : text
                                : s.title,
                    };
                }
                return s;
            });
            setSessions(updatedSessions);
            saveSessions(updatedSessions);
        } catch (error) {
            const errorMsg = {
                id: Date.now() + 1,
                text: "I'm sorry, I'm having trouble connecting to my therapeutic database. Please try again.",
                isAI: true,
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const suggestions = [
        "I feel very anxious",
        "How to manage stress?",
        "I can't sleep well",
        "I'm feeling down",
    ];

    return (
        <View style={styles.container}>
            {/* Sidebar Overlay */}
            {showHistory && (
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={toggleHistory}
                />
            )}

            {/* History Sidebar */}
            <Animated.View
                style={[
                    styles.sidebar,
                    { transform: [{ translateX: sidebarAnim }] },
                ]}
            >
                <SafeAreaView style={styles.sidebarContent}>
                    <Text style={styles.sidebarTitle}>Chat History</Text>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {sessions.map((session) => (
                            <TouchableOpacity
                                key={session.id}
                                style={[
                                    styles.historyItem,
                                    activeSessionId === session.id &&
                                        styles.activeHistoryItem,
                                ]}
                                onPress={() => {
                                    setActiveSessionId(session.id);
                                    toggleHistory();
                                }}
                            >
                                <View style={styles.historyIcon}>
                                    <Feather
                                        name="message-square"
                                        size={16}
                                        color={
                                            activeSessionId === session.id
                                                ? COLORS.white
                                                : COLORS.primary
                                        }
                                    />
                                </View>
                                <Text
                                    style={[
                                        styles.historyText,
                                        activeSessionId === session.id &&
                                            styles.activeHistoryText,
                                    ]}
                                    numberOfLines={1}
                                >
                                    {session.title}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={() => {
                            /* Handle delete all or similar */
                        }}
                    >
                        <Text style={styles.logoutText}>Terms & Privacy</Text>
                    </TouchableOpacity>
                </SafeAreaView>
            </Animated.View>

            <LinearGradient
                colors={COLORS.softGradient}
                style={styles.background}
            />

            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.headerAction}
                        onPress={toggleHistory}
                    >
                        <Feather
                            name="menu"
                            size={20}
                            color={COLORS.textHeader}
                        />
                    </TouchableOpacity>

                    <View style={styles.headerInfo}>
                        <View style={styles.aiIcon}>
                            <Ionicons
                                name="sparkles"
                                size={20}
                                color={COLORS.primary}
                            />
                        </View>
                        <View>
                            <Text style={styles.headerTitle}>
                                Care AI Therapist
                            </Text>
                            <View style={styles.statusRow}>
                                <View style={styles.statusDot} />
                                <Text style={styles.statusText}>
                                    Always online
                                </Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.headerAction}
                        onPress={startNewSession}
                    >
                        <Feather
                            name="plus"
                            size={20}
                            color={COLORS.textHeader}
                        />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    ref={scrollViewRef}
                    style={styles.chatScroll}
                    contentContainerStyle={styles.chatContent}
                    showsVerticalScrollIndicator={false}
                    onContentSizeChange={() =>
                        scrollViewRef.current?.scrollToEnd({ animated: true })
                    }
                >
                    {messages.map((msg) => (
                        <ChatBubble
                            key={msg.id}
                            message={msg.text}
                            isAI={msg.isAI}
                            action={msg.action}
                            onAction={(action) => {
                                if (action === "BOOK_APPOINTMENT") {
                                    onNavigate?.("Vitals");
                                }
                            }}
                        />
                    ))}
                    {isLoading && <ChatBubble isAI={true} isTyping={true} />}
                </ScrollView>

                {/* Input Area */}
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
                >
                    <View style={styles.footer}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.suggestionScroll}
                            contentContainerStyle={styles.suggestionContent}
                        >
                            {suggestions.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={styles.suggestionPill}
                                    onPress={() => handleSend(item)}
                                >
                                    <Text style={styles.suggestionText}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <View style={styles.inputOuterContainer}>
                            <BlurView
                                intensity={90}
                                tint="light"
                                style={styles.inputContainer}
                            >
                                <TextInput
                                    placeholder="Tell me how you feel..."
                                    placeholderTextColor={COLORS.textSub}
                                    style={styles.input}
                                    value={inputText}
                                    onChangeText={setInputText}
                                    multiline
                                />
                                <TouchableOpacity
                                    style={[
                                        styles.sendButton,
                                        !inputText.trim() && { opacity: 0.5 },
                                    ]}
                                    activeOpacity={0.8}
                                    onPress={() => handleSend()}
                                    disabled={!inputText.trim() || isLoading}
                                >
                                    <Ionicons
                                        name="send"
                                        size={20}
                                        color={COLORS.white}
                                    />
                                </TouchableOpacity>
                            </BlurView>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </View>
    );
};

export default CareAIScreen;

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
        height: SIZES.height * 0.2,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: SIZES.padding,
        paddingVertical: SPACING.m,
    },
    headerInfo: {
        flexDirection: "row",
        alignItems: "center",
    },
    aiIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        marginRight: SPACING.m,
        ...SHADOWS.soft,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
    },
    statusRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 2,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.completed,
        marginRight: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: "600",
        color: COLORS.textSub,
    },
    headerAction: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        justifyContent: "center",
        alignItems: "center",
        ...SHADOWS.soft,
    },
    chatScroll: {
        flex: 1,
    },
    chatContent: {
        padding: SIZES.padding,
        paddingBottom: 40,
    },
    bubbleContainer: {
        flexDirection: "row",
        marginBottom: SPACING.l,
        maxWidth: "85%",
    },
    userContainer: {
        alignSelf: "flex-end",
    },
    aiContainer: {
        alignSelf: "flex-start",
    },
    aiAvatar: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 8,
        marginTop: 4,
    },
    bubble: {
        padding: SPACING.m,
        borderRadius: 20,
    },
    userBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: COLORS.white,
        borderBottomLeftRadius: 4,
        ...SHADOWS.soft,
    },
    footer: {
        paddingBottom: 130, // Increased to provide breathing room for the taller vertical bottom nav
    },
    suggestionScroll: {
        paddingHorizontal: SIZES.padding,
        marginBottom: SPACING.m,
    },
    suggestionContent: {
        paddingRight: SIZES.padding * 2,
    },
    suggestionPill: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24, // More rounded
        backgroundColor: COLORS.white,
        marginRight: 10,
        ...SHADOWS.soft,
    },
    suggestionText: {
        fontSize: 13,
        fontWeight: "700", // Subtly Bolder
        color: COLORS.primary,
    },
    inputOuterContainer: {
        paddingHorizontal: SIZES.padding,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 6,
        paddingVertical: 6,
        borderRadius: 40, // Ultra-rounded Capsule
        backgroundColor: "rgba(255, 255, 255, 0.75)",
        borderWidth: 1.5,
        borderColor: "rgba(255, 255, 255, 0.4)",
        ...SHADOWS.medium,
    },
    input: {
        flex: 1,
        height: 48,
        paddingHorizontal: 20,
        fontSize: 16,
        color: COLORS.textHeader,
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 24, // Perfect circle
        backgroundColor: COLORS.primary,
        justifyContent: "center",
        alignItems: "center",
        ...SHADOWS.soft,
    },
    typingContainer: {
        flexDirection: "row",
        alignItems: "center",
        height: 20,
        paddingHorizontal: 4,
    },
    typingDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        marginHorizontal: 2,
        opacity: 0.6,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.3)",
        zIndex: 99,
    },
    sidebar: {
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: SIZES.width * 0.75,
        backgroundColor: COLORS.white,
        zIndex: 100,
        ...SHADOWS.medium,
    },
    sidebarContent: {
        flex: 1,
        padding: SPACING.m,
    },
    sidebarTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: COLORS.textHeader,
        marginBottom: SPACING.l,
        paddingHorizontal: SPACING.s,
    },
    historyItem: {
        flexDirection: "row",
        alignItems: "center",
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.s,
    },
    activeHistoryItem: {
        backgroundColor: COLORS.primary,
    },
    historyIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: "rgba(99, 102, 241, 0.1)",
        justifyContent: "center",
        alignItems: "center",
        marginRight: SPACING.m,
    },
    historyText: {
        flex: 1,
        fontSize: 14,
        color: COLORS.textHeader,
        fontWeight: "500",
    },
    activeHistoryText: {
        color: COLORS.white,
    },
    logoutButton: {
        marginTop: "auto",
        padding: SPACING.m,
        alignItems: "center",
    },
    logoutText: {
        color: COLORS.textSub,
        fontSize: 12,
    },
    aiMessageWrapper: {
        flex: 1,
    },
    referralBubble: {
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 20,
        marginBottom: 8,
    },
    actionButton: {
        alignSelf: "flex-start",
        marginTop: 4,
        borderRadius: 16,
        overflow: "hidden",
        ...SHADOWS.medium,
    },
    actionGradient: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 10,
    },
    actionButtonText: {
        color: COLORS.white,
        fontWeight: "bold",
        fontSize: 14,
        marginLeft: 8,
    },
});
