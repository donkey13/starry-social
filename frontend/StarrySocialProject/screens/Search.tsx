import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { Layout, Text, Button, Icon, Input } from '@ui-kitten/components';
import ScreenContainer from '../components/ScreenContainer';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { moderateScale } from '../utils/scale';
import BaseGradientText from '../components/BaseGradientText';

type SearchScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Search'
>;

type Props = {
    navigation: SearchScreenNavigationProp
}

const SearchIcon = () => {
    return (
        <Icon
            style={styles.icon}
            name='search-outline'
            fill="#c8c6c6"
        />
    )
}

export default function SearchScreen({ navigation }: Props) {
    const [searchValue, setSearchValue] = React.useState('');
    return (
        <ScreenContainer>
            {/**
             * Base View with padding
             */}
            <View style={styles.common}>
                {/* top search bar */}
                <View style={styles.topSearchBar}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Icon
                            style={styles.icon}
                            fill='black'
                            name='arrow-ios-back-outline'
                        />
                    </TouchableOpacity>
                    <View style={{ width: moderateScale(250) }}>
                        <Input
                            placeholder="搜点什么..."
                            style={styles.searchValueInput}
                            textStyle={{ fontSize: 14 }}
                            size="small"
                            onChangeText={e => setSearchValue(e)}
                        />
                    </View>
                    <Text style={styles.searchButtonText}>
                        搜索
                    </Text>
                </View>

                {/* search history */}
                <View style={{ marginTop: moderateScale(35), }}>
                    <BaseGradientText content='搜索历史' colors={['#8A2BE2', '#FF8C00']} fontSize={18} />
                </View>

            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    common: {
        padding: moderateScale(16)
    },
    topSearchBar: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    icon: {
        width: moderateScale(25),
        height: moderateScale(25)
    },
    searchValueInput: {
        borderRadius: moderateScale(20),
    },
    searchButtonText: {
        fontWeight: 'bold',
        fontSize: moderateScale(13.5)
    },
    text: {
        fontSize: moderateScale(18),
        fontWeight: 'bold',
    }
})