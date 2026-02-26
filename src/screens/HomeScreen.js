import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Image,
    Dimensions,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, Clock, Zap } from 'lucide-react-native';
import { theme } from '../theme';
import Header from '../components/Header';
import CategoryItem from '../components/CategoryItem';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/woocommerce';
import categoriesData from '../data/categories.json';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeLeft, setTimeLeft] = useState({ hrs: 12, min: 24, sec: 59 });

    useEffect(() => {
        loadInitialProducts();

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev.sec > 0) return { ...prev, sec: prev.sec - 1 };
                if (prev.min > 0) return { ...prev, min: prev.sec === 0 ? prev.min - 1 : prev.min, sec: prev.sec === 0 ? 59 : prev.sec - 1 };
                // Simplified timer logic for performance
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const loadInitialProducts = async () => {
        setLoading(true);
        // Fetch a larger batch to ensure we have products from many categories
        const data = await getProducts(1, 40);

        // Filter to show only one product per category for diversity
        const diverseProducts = filterOnePerCategory(data);

        setProducts(diverseProducts);
        setLoading(false);
    };

    const filterOnePerCategory = (allProducts) => {
        const seenCategories = new Set();
        const result = [];

        allProducts.forEach(product => {
            if (product.categories && product.categories.length > 0) {
                const primaryCatId = product.categories[0].id;
                if (!seenCategories.has(primaryCatId)) {
                    seenCategories.add(primaryCatId);
                    result.push(product);
                }
            } else if (!seenCategories.has('no-category')) {
                // Handle products without categories if any
                seenCategories.add('no-category');
                result.push(product);
            }
        });

        return result;
    };

    const renderSectionHeader = (title, onViewAll) => (
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <TouchableOpacity onPress={onViewAll} style={styles.viewAllBtn}>
                <Text style={styles.viewAllText}>View all</Text>
                <ChevronRight size={14} color={theme.colors.primary} />
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Header />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Main Banner */}
                <View style={styles.bannerContainer}>
                    <View style={styles.banner}>
                        <View style={styles.bannerContent}>
                            <Text style={styles.bannerTitle}>Discount on all Electronic appliances</Text>
                            <Text style={styles.bannerSubtitle}>Up to 25% off on selected power sockets and chargers.</Text>
                            <TouchableOpacity style={styles.shopNowBtn}>
                                <Text style={styles.shopNowText}>Shop Now</Text>
                            </TouchableOpacity>
                        </View>
                        <Image
                            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAH-tD_Mv2eH5x5n18Jw17X9g41Dg5l5PTgQ1Mu2m7pjz0VtgpeLo1umXet6v6k9C4yFBbVv7kVrrjuxcd8FCYrwvISDZIVZRbrM9im1DuyqkMHoobXL1_P6WL20QWW0rGKkatJFbpWsnj6D_faVIQbguE04EKdxdDMa4H3HUJVZH3X5r1UdFn2sEEpOY1nzYms5yn4LPgClJqVew13oolChVko_-zh1Y457EDtqmtyvPLzF6mX3KDKNPGAUwRVbz2j7jKUhLZwzTg' }}
                            style={styles.bannerImage}
                            resizeMode="contain"
                        />
                    </View>
                </View>

                {/* Flash Sale Banner */}
                <View style={styles.section}>
                    <View style={styles.flashSaleContainer}>
                        <View>
                            <View style={styles.flashLogo}>
                                <Zap size={14} color="white" fill="white" />
                                <Text style={styles.flashSaleTitle}>Flash Sale</Text>
                            </View>
                            <Text style={styles.flashSubtitle}>Ending in:</Text>
                        </View>
                        <View style={styles.timerContainer}>
                            <View style={styles.timerBox}><Text style={styles.timerNum}>{timeLeft.hrs}</Text><Text style={styles.timerUnit}>Hrs</Text></View>
                            <View style={styles.timerBox}><Text style={styles.timerNum}>{timeLeft.min}</Text><Text style={styles.timerUnit}>Min</Text></View>
                            <View style={styles.timerBox}><Text style={styles.timerNum}>{timeLeft.sec}</Text><Text style={styles.timerUnit}>Sec</Text></View>
                        </View>
                    </View>
                </View>

                {/* Categories */}
                <View style={styles.section}>
                    {renderSectionHeader("Popular Categories", () => navigation.navigate('ProductList'))}
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesList}>
                        {categoriesData.map(cat => (
                            <CategoryItem
                                key={cat.id}
                                item={cat}
                                onPress={() => navigation.navigate('ProductList', {
                                    category: cat.name,
                                    categoryId: cat.id
                                })}
                            />
                        ))}
                    </ScrollView>
                </View>

                {/* Best Offers */}
                <View style={styles.section}>
                    {renderSectionHeader("The Best Offers", () => navigation.navigate('ProductList'))}
                    {loading ? (
                        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginVertical: 20 }} />
                    ) : (
                        <View style={styles.productsGrid}>
                            {products.slice(0, 4).map(product => (
                                <View key={product.id} style={styles.gridItem}>
                                    <ProductCard
                                        product={product}
                                        onPress={() => navigation.navigate('ProductDetails', { product })}
                                    />
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                {/* New Arrival Banner */}
                <View style={styles.section}>
                    <View style={styles.newArrivalBanner}>
                        <View style={styles.newArrivalContent}>
                            <Text style={styles.newArrivalTitle}>New Arrival Sockets</Text>
                            <Text style={styles.newArrivalSubtitle}>Premium power management for your home office.</Text>
                            <TouchableOpacity style={styles.exploreBtn}>
                                <Text style={styles.exploreBtnText}>Explore Collection</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.newArrivalImgContainer}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=400' }}
                                style={styles.newArrivalImage}
                                resizeMode="contain"
                            />
                        </View>
                    </View>
                </View>

                {/* All Products */}
                <View style={styles.section}>
                    {renderSectionHeader("Featured Products", () => navigation.navigate('ProductList'))}
                    {loading ? (
                        <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginVertical: 20 }} />
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalProducts}>
                            {products.map(product => (
                                <View key={product.id} style={styles.horizontalProductItem}>
                                    <ProductCard
                                        product={product}
                                        onPress={() => navigation.navigate('ProductDetails', { product })}
                                    />
                                </View>
                            ))}
                        </ScrollView>
                    )}
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    section: {
        paddingVertical: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    viewAllBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    viewAllText: {
        fontSize: 12,
        fontWeight: '600',
        color: theme.colors.primary,
    },
    bannerContainer: {
        padding: 16,
    },
    banner: {
        backgroundColor: '#E62E34',
        borderRadius: 20,
        padding: 24,
        height: 180,
        flexDirection: 'row',
        overflow: 'hidden',
        position: 'relative',
    },
    bannerContent: {
        flex: 1,
        zIndex: 1,
        justifyContent: 'center',
    },
    bannerTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
        lineHeight: 24,
        marginBottom: 8,
    },
    bannerSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 10,
        marginBottom: 16,
    },
    shopNowBtn: {
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    shopNowText: {
        color: theme.colors.primary,
        fontSize: 12,
        fontWeight: 'bold',
    },
    bannerImage: {
        position: 'absolute',
        right: -20,
        bottom: -20,
        width: 140,
        height: 140,
        transform: [{ rotate: '-15deg' }],
    },
    flashSaleContainer: {
        backgroundColor: theme.colors.primary,
        marginHorizontal: 16,
        borderRadius: 20,
        padding: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    flashLogo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    flashSaleTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    flashSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 10,
        marginTop: 2,
    },
    timerContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    timerBox: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 4,
        minWidth: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    timerNum: {
        color: 'white',
        fontSize: 14,
        fontWeight: 'bold',
    },
    timerUnit: {
        color: 'white',
        fontSize: 7,
        textTransform: 'uppercase',
    },
    categoriesList: {
        paddingLeft: 16,
    },
    productsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 8,
    },
    gridItem: {
        width: '50%',
    },
    newArrivalBanner: {
        backgroundColor: theme.colors.backgroundDark,
        marginHorizontal: 16,
        borderRadius: 20,
        padding: 24,
        height: 160,
        flexDirection: 'row',
        position: 'relative',
        overflow: 'hidden',
    },
    newArrivalContent: {
        flex: 2,
        zIndex: 1,
        justifyContent: 'center',
    },
    newArrivalTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    newArrivalSubtitle: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 10,
        marginBottom: 16,
    },
    exploreBtn: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        alignSelf: 'flex-start',
    },
    exploreBtnText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    newArrivalImgContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    newArrivalImage: {
        width: '100%',
        height: '100%',
        opacity: 0.8,
    },
    horizontalProducts: {
        paddingLeft: 8,
    },
    horizontalProductItem: {
        width: 180,
    }
});
