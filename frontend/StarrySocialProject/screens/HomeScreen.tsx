import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { Text } from '@ui-kitten/components';
import ScreenContainer from '../components/ScreenContainer';
import { Icon, IconElement, Avatar, Input, ViewPager, Layout } from '@ui-kitten/components';
import { moderateScale } from '../utils/scale';
import type { IconProps, UserLevelImage } from '../types'
import { levelImages } from '../types'



export const IconSimpleUsageShowcase = (props: IconProps): IconElement => (
    <Icon
        style={styles.icon}
        fill={props.color}
        name={props.name}
    />
);

const UserLevelImage: React.FC<UserLevelImage> = ({ level, style }) => {
    const source = levelImages[level] ?? levelImages[1];
    return <Image source={source} style={style} />;
};


const BannerViewPager = (props: any) => {
    const homeBanner = require('../assets/temporary_images/home_banner.jpeg');
    const homeBannerSec = require('../assets/temporary_images/home_banner_second.jpeg');

    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const shouldLoadComponent = (index: number): boolean => index === selectedIndex;
    return (
        <ViewPager
            selectedIndex={selectedIndex}
            shouldLoadComponent={shouldLoadComponent}
            onSelect={index => setSelectedIndex(index)}
            style={props.style}
        >
            <Layout
                level='2'
                style={styles.tab}
            >
                <Image style={styles.homeBanner} source={homeBanner} />
            </Layout>
            <Layout
                level='2'
                style={styles.tab}
            >
                <Image style={styles.homeBanner} source={homeBannerSec} />
            </Layout>
        </ViewPager>
    )
}


const styles = StyleSheet.create({
    icon: {
        width: 25,
        height: 25,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    common: {
        marginTop: moderateScale(25),
    },
    userLevel: {
        marginLeft: 0,
        paddingLeft: 0,
        width: moderateScale(65),
        height: moderateScale(30),
        resizeMode: 'contain',
    },
    // this style is for the second section in Home Index
    userView: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    searchValueInput: {
        borderRadius: moderateScale(20)
    },
    homeBanner: {
        width: Dimensions.get('window').width,
        resizeMode: 'contain',
        // marginLeft: moderateScale(-15.5)
    },
    homeBannerContainer: {
        marginTop: moderateScale(.5)
    },
    tab: {
        height: 192,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default function HomeScreen() {
    const [searchValue, setSearchValue] = React.useState('');

    const SearchIcon = (props: any) => (
        <TouchableOpacity onPress={() => console.log(searchValue)}>
            <Icon {...props} name='search-outline' />
        </TouchableOpacity>
    );


    return (
        <ScreenContainer>
            <View style={styles.row}>
                <IconSimpleUsageShowcase name='pin-outline' /> <Text style={{ fontSize: moderateScale(17), marginLeft: 10 }}>白桦林居</Text>
            </View>
            <View style={[styles.common, styles.userView]}>
                <View style={styles.userView}>
                    <Avatar size='giant' source={require('../assets/mock_avatar.png')} />
                    <View
                        style={{
                            marginLeft: moderateScale(15),
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-start',
                            alignItems: 'flex-start',
                            marginTop: moderateScale(4)
                        }}
                    >
                        <Text style={{ fontSize: moderateScale(18), fontWeight: 'medium' }}>负势</Text>
                        <UserLevelImage level={1} style={styles.userLevel} />
                    </View>
                </View>
                <IconSimpleUsageShowcase name='message-circle-outline' />
            </View>
            <Input
                placeholder='服务、商品'
                value={searchValue}
                onChangeText={nextValue => setSearchValue(nextValue)}
                style={[styles.searchValueInput, styles.common]}
                accessoryRight={SearchIcon}
            />
            <BannerViewPager style={styles.homeBannerContainer} />
        </ScreenContainer>
    );
}