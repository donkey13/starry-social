import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native'
import ScreenContainer from '../components/ScreenContainer';
import { moderateScale } from '../utils/scale';
import { Icon, Input } from '@ui-kitten/components'
import { type RootStackParamList } from '../types'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type AddressPickupNavigation = NativeStackNavigationProp<RootStackParamList, 'AddressPickup'>

type Prop = {
    navigation: AddressPickupNavigation
}

const goBack = (navigation: AddressPickupNavigation) => {
    if (navigation.canGoBack()) navigation.goBack()
}

export default function AddressPickup({ navigation }: Prop) {
    const [location, setLocation] = React.useState('');
    return (
        <ScreenContainer>
            <View style={{ padding: moderateScale(11) }}>
                {/* top bar */}
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.button} onPress={() => goBack(navigation)}>
                        <Icon
                            style={styles.icon}
                            fill='black'
                            name='arrow-ios-back-outline'
                        />
                    </TouchableOpacity>
                    <Text style={styles.centeredText}>选择地址</Text>
                </View>
                {/**
                 * Input for location and get the location permission from user
                 */}
                <View style={{ width: '100%', alignItems: 'center' }}>
                    <Input
                        style={{ marginTop: moderateScale(10), width: '95%', borderRadius: moderateScale(30), zIndex: 1 }}
                        placeholder='设置城市/区县/地点'
                        value={location}
                        onChangeText={nextValue => setLocation(nextValue)}
                        accessoryLeft={<Icon name='search-outline'></Icon>}
                    />
                </View>
            </View>
        </ScreenContainer>
    )
}


const styles = StyleSheet.create({
    icon: {
        width: moderateScale(25),
        height: moderateScale(25),
    },
    button: {
        padding: moderateScale(10),
        zIndex: 1,
    },
    topBar: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    centeredText: {
        fontSize: moderateScale(18),
        position: 'absolute',
        left: 0,
        right: 0,
        textAlign: 'center',
        zIndex: 0,
    },
})