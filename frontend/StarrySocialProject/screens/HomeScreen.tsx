import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Text } from '@ui-kitten/components';
import ScreenContainer from '../components/ScreenContainer';
import { Icon, IconElement, Avatar, Input, ViewPager, Layout, Card } from '@ui-kitten/components';
import { moderateScale } from '../utils/scale';
import type { IconProps, UserLevelImage, ProductDetailProp } from '../types'
import { levelImages } from '../types'
import ProductContainer from '../components/ProductContainer.tsx';

// mock product list
import products from '../assets/reference/Products.ts'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/index.ts'

// home prop declaration
type HomeScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'MainTabs'
>;

// home props
type Props = {
    navigation: HomeScreenNavigationProp;
};

// use strong typed declaration
const typedProducts: ProductDetailProp[] = products;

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
            style={[props.style]}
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

// const ProductContainer = ({ style, ...prop }: ProductDetailProp & { style?: any }) => {
//     // only for mock, use static internet location in production
//     return (
//         <View style={{
//             width: Dimensions.get('window').width / 2 - 5, marginBottom: 0, padding: 2,
//             margin: 0, backgroundColor: "#fff",
//             borderTopLeftRadius: moderateScale(10), borderTopRightRadius: moderateScale(10),
//             marginTop: moderateScale(10)
//         }}>
//             <Image style={{
//                 height: Dimensions.get('window').width / 2 - 10,
//                 width: Dimensions.get('window').width / 2 - 10, resizeMode: 'stretch',
//                 borderTopLeftRadius: moderateScale(8), borderTopRightRadius: moderateScale(8)
//             }} source={{ uri: prop.productTitleImage }} />
//             <View style={{ padding: moderateScale(6) }}>
//                 <Text style={{ fontWeight: '400', marginTop: moderateScale(8), fontSize: moderateScale(20) }}>{prop.title}</Text>
//                 <Text style={{ fontWeight: '400', color: '#c8c6c6', marginTop: moderateScale(8) }}>{prop.subtitle}</Text>
//                 <View style={{ marginTop: moderateScale(10), display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
//                     <Text style={{ fontSize: moderateScale(18) }}>￥{(prop.price * prop.discount).toFixed(2)}</Text>
//                     <Text style={{ fontSize: moderateScale(16), color: "#c8c6c6", marginLeft: moderateScale(10), textDecorationLine: 'line-through' }}>￥{(prop.price).toFixed(2)}</Text>
//                 </View>
//             </View>
//         </View>)
// }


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
        marginTop: moderateScale(10)
    },
    tab: {
        height: 192,
        alignItems: 'center',
        justifyContent: 'center',
    },
    productList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    }
});

export default function HomeScreen({ navigation }: Props) {
    const [searchValue, setSearchValue] = React.useState('');
    // search input ref
    const inputRef = React.useRef<Input>(null)

    const SearchIcon = (props: any) => (
        <TouchableOpacity
        // onPress={() => console.log(searchValue)}
        >
            <Icon {...props} name='search-outline' />
        </TouchableOpacity>
    );


    return (
        <ScreenContainer>
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: moderateScale(50) }} showsHorizontalScrollIndicator={false} showsVerticalScrollIndicator={false}>
                <View style={{ padding: moderateScale(16) }}>
                    <View style={styles.row}>
                        <IconSimpleUsageShowcase name='pin-outline' />
                        <Text style={{ fontSize: moderateScale(17), marginLeft: 10 }}>白桦林居</Text>
                    </View>
                    <View style={[styles.common, styles.userView]}>
                        <View style={styles.userView}>
                            <Avatar size='giant' source={{
                                uri: 'https://img2.baidu.com/it/u=1137101923,166953968&fm=253&app=138&f=JPEG?w=500&h=500',
                            }} />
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
                                <Text style={{ fontSize: moderateScale(18), fontWeight: 'medium' }}>我是一只蜗牛</Text>
                                <UserLevelImage level={1} style={styles.userLevel} />
                            </View>
                        </View>
                        <IconSimpleUsageShowcase name='message-circle-outline' />
                    </View>
                    <View style={{ zIndex: 1 }}>
                        <Input
                            ref={inputRef}
                            placeholder='服务、商品'
                            value={searchValue}
                            // no need for input the keywords, we use another screen to handle the search function
                            // onChangeText={nextValue => setSearchValue(nextValue)}
                            onFocus={() => {
                                inputRef.current?.blur()
                                navigation.navigate('Search')
                            }}
                            style={[styles.searchValueInput, styles.common]}
                            accessoryRight={SearchIcon}
                        />
                    </View>
                    <View style={{ zIndex: 0 }}>
                        <BannerViewPager style={styles.homeBannerContainer} />
                    </View>
                </View>
                <View style={styles.productList}>
                    {
                        typedProducts.map((element: ProductDetailProp) => (
                            <ProductContainer
                                key={element.id}
                                {...element}
                            />
                        ))
                    }
                </View>
                {/* <FlatList
                data={typedProducts}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ marginTop: moderateScale(.8) }}
                numColumns={2}
                renderItem={({ item }) => (
                    <ProductContainer
                        {...item}
                    />
                )}
                ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
            /> */}
            </ScrollView>
        </ScreenContainer>
    );
}