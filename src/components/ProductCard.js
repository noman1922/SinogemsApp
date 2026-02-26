import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Star, ShoppingCart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onPress }) {
    const navigation = useNavigation();
    const { addToCart } = useCart();
    const imageUrl = product.images && product.images.length > 0 ? product.images[0].src : null;
    const categoryName = product.categories && product.categories.length > 0 ? product.categories[0].name : '';
    const price = product.price ? parseFloat(product.price) : 0;
    const regularPrice = product.regular_price ? parseFloat(product.regular_price) : null;
    const isOnSale = product.on_sale;

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
            <View style={styles.imageContainer}>
                {imageUrl ? (
                    <Image
                        source={{ uri: imageUrl }}
                        style={styles.image}
                        resizeMode="contain"
                    />
                ) : (
                    <View style={[styles.image, { backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }]}>
                        <Text style={{ fontSize: 10, color: theme.colors.textLight }}>No Image</Text>
                    </View>
                )}
                {isOnSale && (
                    <View style={[styles.tag, { backgroundColor: theme.colors.primary }]}>
                        <Text style={styles.tagText}>SALE</Text>
                    </View>
                )}
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.category}>{categoryName}</Text>
                <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

                <View style={styles.ratingContainer}>
                    <Star size={12} color="#FACC15" fill="#FACC15" />
                    <Text style={styles.ratingText}>({product.average_rating || 0})</Text>
                </View>

                <View style={styles.footer}>
                    <View>
                        <Text style={styles.price}>৳ {price.toLocaleString()}</Text>
                        {isOnSale && regularPrice && regularPrice > price && (
                            <Text style={styles.originalPrice}>৳ {regularPrice.toLocaleString()}</Text>
                        )}
                    </View>

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => {
                            addToCart(product);
                            navigation.navigate('Main', { screen: 'Cart' });
                        }}
                        activeOpacity={0.7}
                    >
                        <ShoppingCart size={14} color="white" />
                        <Text style={styles.addButtonText}>Add</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
        margin: 8,
        overflow: 'hidden',
    },
    imageContainer: {
        aspectRatio: 1,
        backgroundColor: '#F8FAFC',
        padding: 12,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    tag: {
        position: 'absolute',
        top: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: theme.borderRadius.full,
    },
    tagText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    infoContainer: {
        padding: 12,
        flex: 1,
    },
    category: {
        fontSize: 10,
        color: theme.colors.textLight,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    name: {
        fontSize: 12,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: 4,
        height: 32,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 4,
    },
    ratingText: {
        fontSize: 10,
        color: theme.colors.textLight,
    },
    footer: {
        marginTop: 'auto',
        paddingTop: 12,
    },
    price: {
        fontSize: 14,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    originalPrice: {
        fontSize: 10,
        color: theme.colors.textLight,
        textDecorationLine: 'line-through',
    },
    addButton: {
        backgroundColor: theme.colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        borderRadius: theme.borderRadius.md,
        marginTop: 12,
        gap: 6,
    },
    addButtonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
});
