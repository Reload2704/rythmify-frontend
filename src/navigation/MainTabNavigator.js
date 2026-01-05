import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { COLORS } from '../utils/constants';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import SearchScreen from '../screens/main/SearchScreen';
import LibraryScreen from '../screens/main/LibraryScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import AlbumDetailScreen from '../screens/details/AlbumDetailScreen';
import ArtistDetailScreen from '../screens/details/ArtistDetailScreen';

// Components
import MiniPlayer from '../components/player/MiniPlayer';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack Navigator para Home
function HomeStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: COLORS.background },
                headerTintColor: COLORS.text,
                contentStyle: { backgroundColor: COLORS.background },
            }}
        >
            <Stack.Screen
                name="HomeMain"
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="AlbumDetail"
                component={AlbumDetailScreen}
                options={{ title: 'Álbum' }}
            />
            <Stack.Screen
                name="ArtistDetail"
                component={ArtistDetailScreen}
                options={{ title: 'Artista' }}
            />
        </Stack.Navigator>
    );
}

// Stack Navigator para Search
function SearchStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: COLORS.background },
                headerTintColor: COLORS.text,
                contentStyle: { backgroundColor: COLORS.background },
            }}
        >
            <Stack.Screen
                name="SearchMain"
                component={SearchScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="AlbumDetail"
                component={AlbumDetailScreen}
                options={{ title: 'Álbum' }}
            />
            <Stack.Screen
                name="ArtistDetail"
                component={ArtistDetailScreen}
                options={{ title: 'Artista' }}
            />
        </Stack.Navigator>
    );
}

// Stack Navigator para Library
function LibraryStack() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: COLORS.background },
                headerTintColor: COLORS.text,
                contentStyle: { backgroundColor: COLORS.background },
            }}
        >
            <Stack.Screen
                name="LibraryMain"
                component={LibraryScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="AlbumDetail"
                component={AlbumDetailScreen}
                options={{ title: 'Álbum' }}
            />
            <Stack.Screen
                name="ArtistDetail"
                component={ArtistDetailScreen}
                options={{ title: 'Artista' }}
            />
        </Stack.Navigator>
    );
}

export default function MainTabNavigator() {
    return (
        <View style={styles.container}>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Home') {
                            iconName = focused ? 'home' : 'home-outline';
                        } else if (route.name === 'Search') {
                            iconName = focused ? 'search' : 'search-outline';
                        } else if (route.name === 'Library') {
                            iconName = focused ? 'library' : 'library-outline';
                        } else if (route.name === 'Profile') {
                            iconName = focused ? 'person' : 'person-outline';
                        }

                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: '#b3b3b3',
                    tabBarStyle: {
                        backgroundColor: '#181818',
                        borderTopColor: '#282828',
                        height: 60,
                        paddingBottom: 8,
                        paddingTop: 8,
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '600',
                    },
                    headerShown: false,
                })}
            >
                <Tab.Screen
                    name="Home"
                    component={HomeStack}
                    options={{ title: 'Inicio' }}
                />
                <Tab.Screen
                    name="Search"
                    component={SearchStack}
                    options={{ title: 'Buscar' }}
                />
                <Tab.Screen
                    name="Library"
                    component={LibraryStack}
                    options={{ title: 'Biblioteca' }}
                />
                <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{ title: 'Perfil' }}
                />
            </Tab.Navigator>

            {/* Mini Player flotante */}
            <MiniPlayer />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});