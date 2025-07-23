import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/Profile';
import { BottomNavigation, BottomNavigationTab } from '@ui-kitten/components';


const { Navigator, Screen } = createBottomTabNavigator();



const BottomTabBar = ({ navigation, state }: { navigation: any; state: any }) => (
    <BottomNavigation
        selectedIndex={state.index}
        onSelect={index => navigation.navigate(state.routeNames[index])}>
        <BottomNavigationTab title='首页' />
        <BottomNavigationTab title='我的' />
    </BottomNavigation>
);

const TabNavigator = () => (
    <Navigator tabBar={props => <BottomTabBar {...props} />}>
        <Screen name='Home' component={HomeScreen} />
        <Screen name='My' component={ProfileScreen} />
    </Navigator>
);


export const AppNavigator = () => (
    <NavigationContainer>
        <TabNavigator />
    </NavigationContainer>
);