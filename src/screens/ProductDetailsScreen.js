import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    ChevronLeft,
    Share2,
    Heart,
    Star,
    Plus,
    Minus,
    ShoppingCart,
    Zap,
    ChevronDown,
    ChevronUp
} from 'lucide-react-native';
import { theme } from '../theme';
import { useCart } from '../context/CartContext';

const stripHtml = (html) => {
    if (!html) return "";
    return html.replace(/<[^>]*>?/gm, '');
};

export default function ProductDetailsScreen({ route, navigation }) {
    const { product } = route.params || { product: {} };
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [expanded, setExpanded] = useState('desc');

    const toggleAccordion = (section) => {
        setExpanded(expanded === section ? '' : section);
    };

    const imageUrl = product.images && product.images.length > 0 ? product.images[0].src : null;
    const price = product.price ? parseFloat(product.price) : 0;
    const rating = product.average_rating ? parseFloat(product.average_rating) : 0;
    const description = stripHtml(product.description);
    const stockStatus = product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock';
    const stockQuantity = product.stock_quantity;

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        navigation.navigate('Main', { screen: 'Cart' });
    };

    const handleBuyNow = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        navigation.navigate('Checkout');
    };

    return (
        <View style={styles.container}>
            <SafeAreaView style={styles.header} edges={['top']}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerBtn}>
                    <ChevronLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Product Details</Text>
                <TouchableOpacity style={styles.headerBtn}>
                    <Share2 size={20} color={theme.colors.text} />
                </TouchableOpacity>
            </SafeAreaView>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    {imageUrl ? (
                        <Image
                            source={{ uri: imageUrl }}
                            style={styles.image}
                            resizeMode="contain"
                        />
                    ) : (
                        <View style={[styles.image, { backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }]}>
                            <Text style={{ fontSize: 12, color: theme.colors.textLight }}>No Image</Text>
                        </View>
                    )}
                    <TouchableOpacity style={styles.favBtn}>
                        <Heart size={20} color={theme.colors.primary} />
                    </TouchableOpacity>
                    {product.images && product.images.length > 1 && (
                        <View style={styles.pagination}>
                            {product.images.map((_, index) => (
                                <View key={index} style={[styles.dot, index === 0 && styles.activeDot]} />
                            ))}
                        </View>
                    )}
                </View>

                {/* Product Info */}
                <View style={styles.infoContainer}>
                    <Text style={styles.name}>{product.name}</Text>
                    <View style={styles.ratingRow}>
                        <View style={styles.stars}>
                            {[1, 2, 3, 4, 5].map(i => (
                                <Star key={i} size={14} color={i <= Math.floor(rating) ? "#FACC15" : "#E2E8F0"} fill={i <= Math.floor(rating) ? "#FACC15" : "transparent"} />
                            ))}
                        </View>
                        <Text style={styles.reviews}>({product.rating_count || 0} Reviews)</Text>
                    </View>
                    <Text style={styles.price}>৳ {price.toLocaleString()}</Text>
                </View>

                {/* Quantity Selector */}
                <View style={styles.quantitySection}>
                    <Text style={styles.sectionLabel}>QUANTITY</Text>
                    <View style={styles.quantityRow}>
                        <View style={styles.quantitySelector}>
                            <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => quantity > 1 && setQuantity(quantity - 1)}
                            >
                                <Minus size={18} color={theme.colors.text} />
                            </TouchableOpacity>
                            <View style={styles.qtyValueContainer}>
                                <Text style={styles.qtyValue}>{quantity}</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.qtyBtn}
                                onPress={() => setQuantity(quantity + 1)}
                            >
                                <Plus size={18} color={theme.colors.text} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.stockText}>{stockStatus}{stockQuantity !== null ? ` (${stockQuantity} left!)` : ''}</Text>
                    </View>
                </View>

                {/* Accordions */}
                <View style={styles.accordions}>
                    <TouchableOpacity style={styles.accordionHeader} onPress={() => toggleAccordion('desc')}>
                        <Text style={styles.accordionTitle}>Product Description</Text>
                        {expanded === 'desc' ? <ChevronUp size={20} color={theme.colors.textLight} /> : <ChevronDown size={20} color={theme.colors.textLight} />}
                    </TouchableOpacity>
                    {expanded === 'desc' && (
                        <View style={styles.accordionContent}>
                            <Text style={styles.descriptionText}>
                                {description || "No description available for this product."}
                            </Text>
                        </View>
                    )}

                    <TouchableOpacity style={styles.accordionHeader} onPress={() => toggleAccordion('specs')}>
                        <Text style={styles.accordionTitle}>Specifications</Text>
                        {expanded === 'specs' ? <ChevronUp size={20} color={theme.colors.textLight} /> : <ChevronDown size={20} color={theme.colors.textLight} />}
                    </TouchableOpacity>
                    {expanded === 'specs' && (
                        <View style={styles.accordionContent}>
                            {product.attributes && product.attributes.length > 0 ? (
                                product.attributes.map((attr, idx) => (
                                    <View key={idx} style={{ flexDirection: 'row', marginBottom: 8 }}>
                                        <Text style={{ fontWeight: 'bold', width: 100, fontSize: 14 }}>{attr.name}:</Text>
                                        <Text style={{ flex: 1, fontSize: 14 }}>{attr.options.join(', ')}</Text>
                                    </View>
                                ))
                            ) : (
                                <Text style={styles.descriptionText}>No specifications available.</Text>
                            )}
                        </View>
                    )}

                    <TouchableOpacity style={styles.accordionHeader} onPress={() => toggleAccordion('reviews')}>
                        <Text style={styles.accordionTitle}>Reviews</Text>
                        {expanded === 'reviews' ? <ChevronUp size={20} color={theme.colors.textLight} /> : <ChevronDown size={20} color={theme.colors.textLight} />}
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Footer Buttons */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart}>
                    <ShoppingCart size={20} color={theme.colors.primary} />
                    <Text style={styles.cartBtnText}>Add to Cart</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buyBtn} onPress={handleBuyNow}>
                    <Zap size={20} color="white" fill="white" />
                    <Text style={styles.buyBtnText}>Buy Now</Text>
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
        zIndex: 10,
    },
    headerBtn: {
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    image: {
        width: '80%',
        height: '80%',
    },
    favBtn: {
        position: 'absolute',
        top: 20,
        right: 20,
        width: 44,
        height: 44,
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    pagination: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 20,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    activeDot: {
        backgroundColor: theme.colors.primary,
        width: 12,
    },
    infoContainer: {
        padding: 20,
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.text,
        lineHeight: 28,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
        gap: 8,
    },
    stars: {
        flexDirection: 'row',
    },
    reviews: {
        fontSize: 12,
        color: theme.colors.textLight,
        fontWeight: '500',
    },
    price: {
        fontSize: 28,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginTop: 12,
    },
    quantitySection: {
        padding: 20,
        paddingTop: 0,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: theme.colors.textLight,
        letterSpacing: 1,
        marginBottom: 12,
    },
    quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    quantitySelector: {
        flexDirection: 'row',
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: 'white',
    },
    qtyBtn: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        backgroundColor: '#F8FAFC',
    },
    qtyValueContainer: {
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: theme.colors.border,
    },
    qtyValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    stockText: {
        fontSize: 12,
        color: theme.colors.textLight,
        fontStyle: 'italic',
    },
    accordions: {
        paddingHorizontal: 20,
        marginTop: 10,
    },
    accordionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
    },
    accordionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    accordionContent: {
        paddingBottom: 16,
    },
    descriptionText: {
        fontSize: 14,
        color: theme.colors.textLight,
        lineHeight: 22,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        padding: 16,
        paddingBottom: 32,
        gap: 12,
    },
    cartBtn: {
        flex: 1,
        borderWidth: 2,
        borderColor: theme.colors.primary,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: 56,
    },
    cartBtnText: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    buyBtn: {
        flex: 1,
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height: 56,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    buyBtnText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
