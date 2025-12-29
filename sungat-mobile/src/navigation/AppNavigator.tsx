import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList, RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import { ActivityIndicator, View } from 'react-native';
import { theme } from '../theme';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import OpportunitiesScreen from '../screens/OpportunitiesScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CommunityScreen from '../screens/CommunityScreen';
import TalentDetailScreen from '../screens/TalentDetailScreen';
import LocationDetailScreen from '../screens/LocationDetailScreen';
import ProductionDetailScreen from '../screens/ProductionDetailScreen';
import CastingCallDetailScreen from '../screens/CastingCallDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import AuthScreen from '../screens/AuthScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import PortfolioManagementScreen from '../screens/PortfolioManagementScreen';
import IdentityVerificationScreen from '../screens/IdentityVerificationScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import AddTalentScreen from '../screens/AddTalentScreen';
import ContractsScreen from '../screens/ContractsScreen';
import ContractDetailScreen from '../screens/ContractDetailScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import WithdrawScreen from '../screens/WithdrawScreen';
import MyApplicationsScreen from '../screens/MyApplicationsScreen';
import SocialConnectionsScreen from '../screens/SocialConnectionsScreen';
import CreatePostScreen from '../screens/CreatePostScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                    } else if (route.name === 'Explore') {
                        iconName = focused ? 'search' : 'search-outline';
                    } else if (route.name === 'Community') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Opportunities') {
                        iconName = focused ? 'briefcase' : 'briefcase-outline';
                    } else if (route.name === 'Messages') {
                        iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    } else {
                        iconName = 'help-outline';
                    }

                    return (
                        <View style={focused ? styles.activeIconWrap : null}>
                            <Ionicons name={iconName} size={focused ? size + 2 : size} color={color} />
                        </View>
                    );
                },
                tabBarActiveTintColor: theme.colors.tvGreen,
                tabBarInactiveTintColor: theme.colors.gray[600],
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: '#0a0a0b', // cinema background
                    borderTopWidth: 1,
                    borderTopColor: 'rgba(255,255,255,0.05)',
                    height: 85,
                    paddingTop: 10,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                headerShown: false,
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Explore" component={ExploreScreen} />
            <Tab.Screen name="Community" component={CommunityScreen} />
            <Tab.Screen name="Opportunities" component={OpportunitiesScreen} />
            <Tab.Screen name="Messages" component={MessagesScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}

const styles = {
    activeIconWrap: {
        shadowColor: theme.colors.tvGreen,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    }
};

export default function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
                <ActivityIndicator size="large" color={theme.colors.white} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#000',
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                {!user ? (
                    <Stack.Screen
                        name="Auth"
                        component={AuthScreen}
                        options={{ headerShown: false, title: 'Log In' }}
                    />
                ) : (
                    <>
                        <Stack.Screen
                            name="MainTabs"
                            component={MainTabs}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="TalentDetail"
                            component={TalentDetailScreen}
                            options={{ title: 'Talent Profile' }}
                        />
                        <Stack.Screen
                            name="LocationDetail"
                            component={LocationDetailScreen}
                            options={{ title: 'Location Details' }}
                        />
                        <Stack.Screen
                            name="ProductionDetail"
                            component={ProductionDetailScreen}
                            options={{ title: 'Production Company' }}
                        />
                        <Stack.Screen
                            name="CastingCallDetail"
                            component={CastingCallDetailScreen}
                            options={{ title: 'Casting Call' }}
                        />
                        <Stack.Screen
                            name="Chat"
                            component={ChatScreen}
                            options={({ route }) => ({ title: route.params.name })}
                        />
                        <Stack.Screen
                            name="Community"
                            component={CommunityScreen}
                            options={{ title: 'Community' }}
                        />
                        <Stack.Screen
                            name="EditProfile"
                            component={EditProfileScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="PortfolioManagement"
                            component={PortfolioManagementScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="IdentityVerification"
                            component={IdentityVerificationScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Notifications"
                            component={NotificationsScreen}
                            options={{ title: 'Notifications' }}
                        />
                        <Stack.Screen
                            name="AddTalent"
                            component={AddTalentScreen}
                            options={{ headerShown: false, presentation: 'modal' }}
                        />
                        <Stack.Screen
                            name="Contracts"
                            component={ContractsScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="ContractDetail"
                            component={ContractDetailScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Payments"
                            component={PaymentsScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Withdraw"
                            component={WithdrawScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="MyApplications"
                            component={MyApplicationsScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="SocialConnections"
                            component={SocialConnectionsScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="CreatePost"
                            component={CreatePostScreen}
                            options={{ headerShown: false, presentation: 'modal' }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
