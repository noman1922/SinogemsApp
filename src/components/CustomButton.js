import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../theme';

export default function CustomButton({
    title,
    onPress,
    type = 'primary',
    loading = false,
    style,
    textStyle,
    icon: Icon
}) {
    const isOutline = type === 'outline';
    const isSecondary = type === 'secondary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isOutline && styles.outlineButton,
                isSecondary && styles.secondaryButton,
                style
            ]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color={isOutline ? theme.colors.primary : 'white'} />
            ) : (
                <>
                    {Icon && <Icon size={18} color={isOutline ? theme.colors.primary : 'white'} style={styles.icon} />}
                    <Text style={[
                        styles.text,
                        isOutline && styles.outlineText,
                        isSecondary && styles.secondaryText,
                        textStyle
                    ]}>
                        {title}
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: theme.colors.primary,
        height: 56,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    outlineButton: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.colors.primary,
    },
    secondaryButton: {
        backgroundColor: theme.colors.secondary,
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    outlineText: {
        color: theme.colors.primary,
    },
    secondaryText: {
        color: theme.colors.primary,
    },
    icon: {
        marginRight: 8,
    },
});
