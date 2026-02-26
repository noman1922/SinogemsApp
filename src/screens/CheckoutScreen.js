import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Image,
    Alert,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight, CheckCircle2, Square, CheckSquare } from 'lucide-react-native';
import { theme } from '../theme';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/order';

export default function CheckoutScreen({ navigation }) {
    const { cart, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);

    const subtotal = cart.reduce((sum, item) => {
        const price = item.price ? parseFloat(item.price) : 0;
        return sum + (price * item.quantity);
    }, 0);
    const shipping = 0;
    const total = subtotal + shipping;

    const handlePlaceOrder = async () => {
        if (!agreeToTerms) {
            Alert.alert("Terms & Conditions", "Please agree to the terms and conditions to proceed.");
            return;
        }

        if (cart.length === 0) {
            Alert.alert("Empty Cart", "Your cart is empty.");
            return;
        }

        setLoading(true);
        try {
            const result = await createOrder(cart);
            if (result && result.id) {
                Alert.alert(
                    "Order Placed",
                    `Success! Your order #${result.id} has been received.`,
                    [{
                        text: "OK", onPress: () => {
                            clearCart();
                            // Navigate to nested 'Orders' tab within 'Main' stack
                            navigation.navigate('Main', { screen: 'Orders' });
                        }
                    }]
                );
            } else {
                throw new Error("Invalid response");
            }
        } catch (error) {
            console.error(error);
            Alert.alert("Order Failed", "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.header} edges={['top']}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
                    <ChevronLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Image
                    source={require('../../assets/image/logo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <View style={{ width: 40 }} />
            </SafeAreaView>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressItem}>
                    <Text style={styles.progressTextInactive}>Cart</Text>
                    <ChevronRight size={12} color="rgba(255,255,255,0.6)" />
                </View>
                <View style={styles.progressItem}>
                    <Text style={styles.progressTextActive}>Checkout</Text>
                    <ChevronRight size={12} color="rgba(255,255,255,0.6)" />
                </View>
                <View style={styles.progressItem}>
                    <Text style={styles.progressTextInactive}>Complete</Text>
                </View>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                    <Text style={styles.sectionTitle}>Billing details</Text>

                    <View style={styles.form}>
                        <View style={styles.row}>
                            <View style={styles.col}>
                                <Text style={styles.label}>First name <Text style={styles.required}>*</Text></Text>
                                <TextInput style={styles.input} defaultValue="Maraj" />
                            </View>
                            <View style={styles.col}>
                                <Text style={styles.label}>Last name <Text style={styles.required}>*</Text></Text>
                                <TextInput style={styles.input} defaultValue="Anim" />
                            </View>
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Country / Region <Text style={styles.required}>*</Text></Text>
                            <View style={styles.select}>
                                <Text style={styles.selectText}>Bangladesh</Text>
                                <ChevronRight size={18} color={theme.colors.textLight} />
                            </View>
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Street address <Text style={styles.required}>*</Text></Text>
                            <TextInput style={styles.input} placeholder="House number and street name" defaultValue="Village-Marka, P.O-Harbaid" />
                            <TextInput style={[styles.input, { marginTop: 12 }]} placeholder="Apartment, suite, unit, etc. (optional)" />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Town / City <Text style={styles.required}>*</Text></Text>
                            <TextInput style={styles.input} defaultValue="Gazipur" />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Phone <Text style={styles.required}>*</Text></Text>
                            <TextInput style={styles.input} keyboardType="phone-pad" defaultValue="+8801711350209" />
                        </View>

                        <View style={styles.field}>
                            <Text style={styles.label}>Email address <Text style={styles.required}>*</Text></Text>
                            <TextInput style={styles.input} keyboardType="email-address" defaultValue="animm914@gmail.com" />
                        </View>

                        <Text style={styles.sectionTitle}>Payment Information</Text>
                        <View style={styles.paymentCard}>
                            <View style={styles.paymentHeader}>
                                <View style={styles.radioActive} />
                                <Text style={styles.paymentTitle}>Cash on delivery</Text>
                            </View>
                            <Text style={styles.paymentDesc}>Pay with cash upon delivery.</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.termsContainer}
                            onPress={() => setAgreeToTerms(!agreeToTerms)}
                            activeOpacity={0.7}
                        >
                            {agreeToTerms ? (
                                <CheckSquare size={18} color={theme.colors.primary} />
                            ) : (
                                <Square size={18} color={theme.colors.border} />
                            )}
                            <Text style={styles.termsText}>
                                I have read and agree to the <Text style={styles.link}>Terms & Conditions</Text>, <Text style={styles.link}>Privacy Policy</Text>.
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Sticky Footer */}
            <View style={styles.footer}>
                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Order Total:</Text>
                    <Text style={styles.totalValue}>৳ {total.toLocaleString()}</Text>
                </View>
                <TouchableOpacity
                    style={[styles.placeOrderBtn, (!agreeToTerms || loading) && styles.disabledBtn]}
                    onPress={handlePlaceOrder}
                    disabled={loading || !agreeToTerms}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.placeOrderText}>Place Order</Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    headerBtn: {
        padding: 4,
    },
    logo: {
        width: 100,
        height: 30,
    },
    progressContainer: {
        backgroundColor: theme.colors.primary,
        flexDirection: 'row',
        justifyContent: 'center',
        paddingVertical: 12,
        gap: 12,
    },
    progressItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    progressTextActive: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    progressTextInactive: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontWeight: '500',
        textTransform: 'uppercase',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: 20,
        marginTop: 10,
    },
    form: {
        gap: 20,
    },
    row: {
        flexDirection: 'row',
        gap: 16,
    },
    col: {
        flex: 1,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: theme.colors.textLight,
        marginBottom: 8,
    },
    required: {
        color: theme.colors.primary,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 48,
        fontSize: 14,
        color: theme.colors.text,
    },
    field: {},
    select: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 48,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    selectText: {
        fontSize: 14,
        color: theme.colors.text,
    },
    paymentCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    paymentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    radioActive: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 5,
        borderColor: theme.colors.primary,
        backgroundColor: 'white',
    },
    paymentTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    paymentDesc: {
        fontSize: 13,
        color: theme.colors.textLight,
        marginLeft: 30,
    },
    termsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 10,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: 'white',
    },
    termsText: {
        flex: 1,
        fontSize: 12,
        color: theme.colors.textLight,
        lineHeight: 18,
    },
    link: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    footer: {
        backgroundColor: 'white',
        padding: 20,
        paddingBottom: 34,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 4,
    },
    totalLabel: {
        fontSize: 16,
        color: theme.colors.textLight,
        fontWeight: '500',
    },
    totalValue: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    placeOrderBtn: {
        backgroundColor: theme.colors.primary,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    placeOrderText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    disabledBtn: {
        backgroundColor: theme.colors.border,
        shadowOpacity: 0,
        elevation: 0,
    },
});
