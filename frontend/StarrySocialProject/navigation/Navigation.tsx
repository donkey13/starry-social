import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { CurvedBottomBar } from 'react-native-curved-bottom-bar';
import { Icon, Text } from '@ui-kitten/components';
import { Dimensions, TouchableOpacity, ViewStyle } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/Profile';
import SellScreen from '../screens/SellScreen';
import Search from '../screens/Search'
import Detail from '../screens/Detail'
import AddressPickup from '../screens/AddressPickup'
import SellSVG from '../assets/sell_index.svg';
import { createStackNavigator } from '@react-navigation/stack';

const Stack = createStackNavigator();

interface TabProps {
    routeName: string;
    selectedTab: string;
    navigate: (routeName: string) => void;
}

interface CircleProps {
    selectedTab: string;
    navigate: (routeName: string) => void;
}

const BottomTabs = () => {
    return (
        <CurvedBottomBar.Navigator
            type="UP"
            height={70}
            width={Dimensions.get('window').width}
            circleWidth={50}
            bgColor="white"
            borderTopLeftRight={true}
            borderColor="#eee"
            borderWidth={0}
            id="main"
            circlePosition="CENTER"
            initialRouteName="Home"
            style={{ borderTopColor: '#eee', borderTopWidth: 0 } as ViewStyle}
            renderCircle={({ selectedTab, navigate }: CircleProps) => (
                <TouchableOpacity
                    style={{
                        top: -20,
                        width: 60,
                        height: 60,
                        borderRadius: 30,
                        backgroundColor: 'white',
                        justifyContent: 'center',
                        alignItems: 'center',
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.4,
                        shadowRadius: 5,
                        elevation: 8,
                    }}
                    onPress={() => navigate('Sell')}
                >
                    <SellSVG width={50} height={50} />
                </TouchableOpacity>
            )}
            tabBar={({ routeName, selectedTab, navigate }: TabProps) => {
                const color = selectedTab === routeName ? '#f1d35b' : '#999';
                const icon = routeName === 'Home' ? 'home-outline' : 'person-outline';

                return (
                    <TouchableOpacity
                        onPress={() => navigate(routeName)}
                        style={{ alignItems: 'center', justifyContent: 'center' }}
                    >
                        <Icon name={icon} fill={color} style={{ width: 24, height: 24 }} />
                        <Text style={{ marginTop: 4, fontSize: 12 }}>{routeName == 'Home' ? '首页' : '我的'}</Text>
                    </TouchableOpacity>
                );
            }}
            shadowStyle={{}}
            screenListeners={{}}
            screenOptions={{}}
            defaultScreenOptions={{}}
            backBehavior="initialRoute"
        >
            <CurvedBottomBar.Screen options={{ headerShown: false }} name="Home" position="LEFT" component={HomeScreen} />
            <CurvedBottomBar.Screen options={{ headerShown: false }} name="Sell" component={SellScreen} />
            <CurvedBottomBar.Screen options={{ headerShown: false }} name="My" position="RIGHT" component={ProfileScreen} />
        </CurvedBottomBar.Navigator>
    )
}

export const AppNavigator = () => (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={BottomTabs} />
            <Stack.Screen name="Search" component={Search} />
            <Stack.Screen name='Detail' component={Detail}></Stack.Screen>
            <Stack.Screen name='AddressPickup' component={AddressPickup}></Stack.Screen>
        </Stack.Navigator>
    </NavigationContainer>
);
