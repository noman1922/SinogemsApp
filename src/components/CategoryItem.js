import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Icons from 'lucide-react-native';
import { theme } from '../theme';

export default function CategoryItem({ item, onPress }) {
    const IconComponent = Icons[item.icon.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('')] || Icons.HelpCircle;

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.iconContainer}>
                <IconComponent size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.name}>{item.name}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginRight: 16,
        width: 70,
    },
    iconContainer: {
        width: 64,
        height: 64,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    name: {
        fontSize: 12,
        fontWeight: '500',
        color: theme.colors.text,
        textAlign: 'center',
    },
});
