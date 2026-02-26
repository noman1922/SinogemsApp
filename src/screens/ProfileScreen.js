import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    User,
    Package,
    MapPin,
    CreditCard,
    Bell,
    Settings,
    LogOut,
    ChevronRight
} from 'lucide-react-native';
import { theme } from '../theme';

export default function ProfileScreen({ navigation }) {
    const menuItems = [
        { id: '1', title: 'My Orders', icon: Package, onPress: () => navigation.navigate('Orders') },
        { id: '2', title: 'Shipping Addresses', icon: MapPin },
        { id: '3', title: 'Payment Methods', icon: CreditCard },
        { id: '4', title: 'Notifications', icon: Bell },
        { id: '5', title: 'Settings', icon: Settings },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Account</Text>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <User size={40} color={theme.colors.textLight} />
                        </View>
                        <TouchableOpacity style={styles.editBtn}>
                            <Settings size={14} color="white" />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>Maraj Anim</Text>
                        <Text style={styles.userEmail}>animm914@gmail.com</Text>
                    </View>
                </View>

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.menuItem, index === menuItems.length - 1 && styles.lastItem]}
                            onPress={item.onPress}
                        >
                            <View style={styles.menuLeft}>
                                <View style={styles.iconBox}>
                                    <item.icon size={20} color={theme.colors.text} />
                                </View>
                                <Text style={styles.menuTitle}>{item.title}</Text>
                            </View>
                            <ChevronRight size={18} color={theme.colors.textLight} />
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => navigation.replace('Login')}
                >
                    <LogOut size={20} color={theme.colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.versionInfo}>
                    <Text style={styles.versionText}>SinoGems v1.0.0</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: 'white',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    profileCard: {
        backgroundColor: 'white',
        padding: 24,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    editBtn: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: theme.colors.primary,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'white',
    },
    userInfo: {
        alignItems: 'center',
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    userEmail: {
        fontSize: 14,
        color: theme.colors.textLight,
        marginTop: 4,
    },
    menuContainer: {
        backgroundColor: 'white',
        marginTop: 20,
        paddingHorizontal: 20,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: theme.colors.border,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    lastItem: {
        borderBottomWidth: 0,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    iconBox: {
        width: 40,
        height: 40,
        backgroundColor: '#F8FAFC',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: theme.colors.text,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginTop: 32,
        marginBottom: 20,
    },
    logoutText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: theme.colors.error,
    },
    versionInfo: {
        alignItems: 'center',
        marginBottom: 40,
    },
    versionText: {
        fontSize: 12,
        color: theme.colors.textLight,
    },
});
