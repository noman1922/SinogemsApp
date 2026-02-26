import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    TextInput,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Search, SlidersHorizontal } from 'lucide-react-native';
import { theme } from '../theme';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/woocommerce';

export default function ProductListScreen({ route, navigation }) {
    const { category, categoryId, searchQuery: initialSearchQuery } = route.params || {};
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [searchText, setSearchText] = useState(initialSearchQuery || '');
    const [activeSearch, setActiveSearch] = useState(initialSearchQuery || '');

    useEffect(() => {
        if (initialSearchQuery) {
            setSearchText(initialSearchQuery);
            setActiveSearch(initialSearchQuery);
        } else {
            setSearchText('');
            setActiveSearch('');
        }
    }, [initialSearchQuery]);

    useEffect(() => {
        loadInitialProducts();
    }, [categoryId, activeSearch]);

    const loadInitialProducts = async () => {
        setLoading(true);
        const data = await getProducts(1, 20, categoryId, activeSearch);

        setProducts(data);
        setPage(1);
        setHasMore(data.length === 20);
        setLoading(false);
    };

    const loadMoreProducts = async () => {
        if (loadingMore || !hasMore) return;

        setLoadingMore(true);
        const nextPage = page + 1;
        const data = await getProducts(nextPage, 20, categoryId, activeSearch);

        if (data && data.length > 0) {
            setProducts(prev => [...prev, ...data]);
            setPage(nextPage);
            setHasMore(data.length === 20);
        } else {
            setHasMore(false);
        }
        setLoadingMore(false);
    };

    const handleSearch = () => {
        setActiveSearch(searchText);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.title}>
                    {activeSearch ? `Search: ${activeSearch}` : (category || "All Products")}
                </Text>
                <TouchableOpacity style={styles.filterBtn}>
                    <SlidersHorizontal size={20} color={theme.colors.text} />
                </TouchableOpacity>
            </View>

            {/* Search & Sort */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={18} color={theme.colors.textLight} style={styles.searchIcon} />
                    <TextInput
                        placeholder="Search products..."
                        style={styles.searchInput}
                        value={searchText}
                        onChangeText={setSearchText}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                    />
                </View>
            </View>

            {loading ? (
                <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={products}
                    renderItem={({ item }) => (
                        <View style={styles.gridItem}>
                            <ProductCard
                                product={item}
                                onPress={() => navigation.navigate('ProductDetails', { product: item })}
                            />
                        </View>
                    )}
                    keyExtractor={item => item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    onEndReached={loadMoreProducts}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={
                        loadingMore ? (
                            <ActivityIndicator size="small" color={theme.colors.primary} style={{ marginVertical: 20 }} />
                        ) : null
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No products found in this category.</Text>
                        </View>
                    }
                />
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'white',
    },
    backBtn: {
        padding: 4,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    filterBtn: {
        padding: 4,
    },
    searchContainer: {
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingBottom: 12,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: theme.borderRadius.md,
        paddingHorizontal: 12,
        height: 44,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: theme.colors.text,
    },
    listContent: {
        padding: 8,
    },
    gridItem: {
        width: '50%',
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 100,
    },
    emptyText: {
        color: theme.colors.textLight,
        fontSize: 14,
    },
});
