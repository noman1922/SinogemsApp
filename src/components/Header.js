import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Search, ShoppingCart, Menu } from 'lucide-react-native';
import { useCart } from '../context/CartContext';
import { theme } from '../theme';

export default function Header() {
    const navigation = useNavigation();
    const { cart } = useCart();
    const [searchText, setSearchText] = useState('');

    const handleSearch = () => {
        if (searchText.trim()) {
            navigation.navigate('ProductList', { searchQuery: searchText.trim() });
            setSearchText('');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <View style={styles.brandContainer}>
                    <Image
                        source={require('../../assets/image/logo.png')}
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </View>

                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => navigation.navigate('Main', { screen: 'Cart' })}
                    >
                        <ShoppingCart size={22} color={theme.colors.text} />
                        {cart.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{cart.length}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <Menu size={22} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.searchBar}>
                <Search size={18} color={theme.colors.textLight} style={styles.searchIcon} />
                <TextInput
                    placeholder="Search for products..."
                    style={styles.searchInput}
                    placeholderTextColor={theme.colors.textLight}
                    value={searchText}
                    onChangeText={setSearchText}
                    onSubmitEditing={handleSearch}
                    returnKeyType="search"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    brandContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    logo: {
        width: 120,
        height: 40,
    },
    actions: {
        flexDirection: 'row',
        gap: 16,
    },
    iconButton: {
        position: 'relative',
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -4,
        backgroundColor: theme.colors.primary,
        width: 16,
        height: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'white',
    },
    badgeText: {
        color: 'white',
        fontSize: 9,
        fontWeight: 'bold',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: theme.borderRadius.full,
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
        height: '100%',
    },
});
