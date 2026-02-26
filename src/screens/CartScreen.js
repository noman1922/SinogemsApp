import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Plus, Minus, ChevronRight } from 'lucide-react-native';
import { theme } from '../theme';
import { useCart } from '../context/CartContext';

export default function CartScreen({ navigation }) {
    const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

    const subtotal = cart.reduce((sum, item) => {
        const price = item.price ? parseFloat(item.price) : 0;
        return sum + (price * item.quantity);
    }, 0);
    const shipping = 0; // Free shipping
    const total = subtotal + shipping;

    const renderCartItem = ({ item }) => {
        const categoryName = item.category || 'Product';

        return (
            <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.itemImage} resizeMode="contain" />
                <View style={styles.itemInfo}>
                    <View style={styles.itemHeader}>
                        <Text style={styles.itemCategory}>{categoryName}</Text>
                        <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                            <X size={18} color={theme.colors.textLight} />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
                    <View style={styles.itemFooter}>
                        <View style={styles.qtyContainer}>
                            <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                                <Minus size={14} color={theme.colors.text} />
                            </TouchableOpacity>
                            <Text style={styles.qtyText}>{item.quantity}</Text>
                            <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                                <Plus size={14} color={theme.colors.text} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.itemPrice}>৳ {(parseFloat(item.price) * item.quantity).toLocaleString()}</Text>
                    </View>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Shopping Cart</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <View style={styles.closeBtn}>
                        <X size={20} color={theme.colors.text} />
                        <Text style={styles.closeText}>Close</Text>
                    </View>
                </TouchableOpacity>
            </View>

            <FlatList
                data={cart}
                renderItem={renderCartItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Your cart is empty</Text>
                        <TouchableOpacity
                            style={styles.continueBtn}
                            onPress={() => navigation.navigate('Home')}
                        >
                            <Text style={styles.continueText}>Continue Shopping</Text>
                        </TouchableOpacity>
                    </View>
                }
            />

            {cart.length > 0 && (
                <View style={styles.footer}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal:</Text>
                        <Text style={styles.summaryValue}>৳ {subtotal.toLocaleString()}</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.checkoutBtn}
                        onPress={() => navigation.navigate('Checkout')}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
                    </TouchableOpacity>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: 'white',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    closeBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    closeText: {
        fontSize: 14,
        fontWeight: '500',
        color: theme.colors.text,
    },
    listContent: {
        padding: 20,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 12,
        flexDirection: 'row',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    itemImage: {
        width: 90,
        height: 90,
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
    },
    itemInfo: {
        flex: 1,
        marginLeft: 16,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemCategory: {
        fontSize: 10,
        color: theme.colors.textLight,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    itemName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: 4,
    },
    itemFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    qtyContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
    },
    qtyBtn: {
        padding: 8,
    },
    qtyText: {
        paddingHorizontal: 12,
        fontWeight: 'bold',
        fontSize: 14,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: theme.colors.textLight,
        marginBottom: 20,
    },
    continueBtn: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
    },
    continueText: {
        color: 'white',
        fontWeight: 'bold',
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
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    summaryLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    summaryValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    viewCartBtn: {
        backgroundColor: '#FEE2E2',
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    viewCartText: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    checkoutBtn: {
        backgroundColor: theme.colors.primary,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkoutText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});
