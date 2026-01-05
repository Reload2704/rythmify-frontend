import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../utils/constants';

const SearchResultTabs = ({ activeTab, onTabChange, tabs }) => {
    const getIcon = (key) => {
        switch (key) {
            case 'tracks':
                return 'musical-note';
            case 'albums':
                return 'albums';
            case 'artists':
                return 'person';
            default:
                return 'musical-note';
        }
    };

    return (
        <View style={styles.container}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.key;

                return (
                    <TouchableOpacity
                        key={tab.key}
                        style={[
                            styles.tab,
                            isActive && styles.tabActive,
                        ]}
                        onPress={() => onTabChange(tab.key)}
                        activeOpacity={0.7}
                    >
                        <Ionicons
                            name={getIcon(tab.key)}
                            size={20}
                            color={isActive ? COLORS.primary : COLORS.textSecondary}
                        />
                        <Text
                            style={[
                                styles.tabText,
                                isActive && styles.tabTextActive,
                            ]}
                        >
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        backgroundColor: COLORS.background,
    },
    tab: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
        paddingVertical: SPACING.sm,
        paddingHorizontal: SPACING.xs,
        marginHorizontal: SPACING.xs,
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: {
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        color: COLORS.textSecondary,
        fontSize: 12,
        fontWeight: '600',
        marginTop: SPACING.xs,
    },
    tabTextActive: {
        color: COLORS.primary,
    },
});

export default SearchResultTabs;