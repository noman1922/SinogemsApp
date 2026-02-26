import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    RefreshControl
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Package, ChevronRight } from 'lucide-react-native';
import { theme } from '../theme';
import { getOrders } from '../services/order';

export default function OrdersScreen({ navigation }) {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        setLoading(true);
        const data = await getOrders();
        setOrders(data);
        setLoading(false);
    };

    const onRefresh = async () => {
        setRefreshing(true);
        const data = await getOrders();
        setOrders(data);
        setRefreshing(false);
    };

    const renderOrder = ({ item }) => {
        const orderDate = new Date(item.date_created).toLocaleDateString();
        const firstItemImage = item.line_items && item.line_items[0] && item.line_items[0].image ? item.line_items[0].image.src : null;
        const totalItems = item.line_items ? item.line_items.reduce((sum, i) => sum + i.quantity, 0) : 0;

        return (
            <View style={styles.orderCard}>
                <View style={styles.orderHeader}>
                    <View>
                        <Text style={styles.orderId}>Order #{item.id}</Text>
                        <Text style={styles.orderDate}>{orderDate}</Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: item.status === 'completed' ? '#DCFCE7' : '#FEF9C3' }]}>
                        <Text style={[styles.statusText, { color: item.status === 'completed' ? '#166534' : '#854D0E' }]}>{item.status.toUpperCase()}</Text>
                    </View>
                </View>

                <View style={styles.orderContent}>
                    {firstItemImage ? (
                        <Image source={{ uri: firstItemImage }} style={styles.orderImage} resizeMode="contain" />
                    ) : (
                        <View style={[styles.orderImage, { backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' }]}>
                            <Package size={20} color={theme.colors.border} />
                        </View>
                    )}
                    <View style={styles.orderInfo}>
                        <Text style={styles.itemCount}>{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</Text>
                        <Text style={styles.orderTotal}>৳ {parseFloat(item.total).toLocaleString()}</Text>
                    </View>
                    <TouchableOpacity style={styles.detailsBtn}>
                        <Text style={styles.detailsBtnText}>Details</Text>
                        <ChevronRight size={14} color={theme.colors.primary} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Orders</Text>
                <View style={{ width: 40 }} />
            </View>

            {loading && !refreshing ? (
                <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                    <ActivityIndicator size="large" color={theme.colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={orders}
                    renderItem={renderOrder}
                    keyExtractor={item => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} />
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Package size={60} color={theme.colors.border} />
                            <Text style={styles.emptyText}>You haven't placed any orders yet.</Text>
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
        paddingVertical: 16,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    backBtn: {
        padding: 4,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    listContent: {
        padding: 16,
    },
    orderCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        paddingBottom: 12,
        marginBottom: 12,
    },
    orderId: {
        fontSize: 15,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    orderDate: {
        fontSize: 12,
        color: theme.colors.textLight,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    orderContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    orderImage: {
        width: 60,
        height: 60,
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
    },
    orderInfo: {
        flex: 1,
        marginLeft: 16,
    },
    itemCount: {
        fontSize: 12,
        color: theme.colors.textLight,
    },
    orderTotal: {
        fontSize: 16,
        fontWeight: 'extrabold',
        color: theme.colors.text,
        marginTop: 2,
    },
    detailsBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    detailsBtnText: {
        fontSize: 13,
        fontWeight: 'bold',
        color: theme.colors.primary,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 100,
    },
    emptyText: {
        marginTop: 16,
        color: theme.colors.textLight,
        fontSize: 14,
    },
});
