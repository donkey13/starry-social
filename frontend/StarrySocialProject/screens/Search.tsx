import React, { use } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native'
import { Text, Icon, Input, TabBar, Tab, Avatar } from '@ui-kitten/components';
import ScreenContainer from '../components/ScreenContainer';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { moderateScale } from '../utils/scale';
import BaseGradientText from '../components/BaseGradientText';
import ProductContainer from '../components/ProductContainer.tsx';
import type { ProductDetailProp } from '../types'

// mock hot search history
import HotSearched from '../assets/reference/HotSearched.ts';
import HotKeywordSearchedUser from '../assets/reference/HotKeywordSearchedUser.ts';
import HotKeywordSearchedItems from '../assets/reference/HotKeywordSearchedItems.ts';

type SearchScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Search'
>;

type SubProps = {
    navigation: SearchScreenNavigationProp,
}

type SearchHistoryProps = {
    navigation: SearchScreenNavigationProp,
    showHistory: boolean | true
}

type Props = {
    navigation: SearchScreenNavigationProp,
}

const GenerateFire = (level: number) => {
    const fires = [];
    for (var i = 0; i < level; i++) {
        fires.push(<Text>🔥</Text>)
    }
    return fires;
}

const searchHistory = ["Dua Monitor Controller", "Billie Eil", "Justin"]

const hostSearchedPosts = HotKeywordSearchedItems.filter(r => r.type && r.type == 2)
const hostSearchedItems = HotKeywordSearchedItems.filter(r => r.type && r.type == 1)

const typedHostSearchedPosts: ProductDetailProp[] = hostSearchedPosts
const typedHostSearchedItems: ProductDetailProp[] = hostSearchedItems

// render when user press the search input component
const SearchHistoryComponent = ({ navigation, showHistory }: SearchHistoryProps) => {
    return (
        <View style={{ padding: moderateScale(22) }}>
            {/* search history */}
            {
                showHistory ? (
                    <View>
                        <View style={{ marginTop: moderateScale(10), }}>
                            <BaseGradientText content='搜索历史' colors={['#fc4892', '#FF8C00']} fontSize={18} />
                        </View>

                        <View style={{ marginTop: moderateScale(0), display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>
                            {searchHistory.map(r => (
                                <TouchableOpacity>
                                    <Text>{r}</Text>
                                </TouchableOpacity>
                            )
                            )}
                        </View>
                    </View>
                ) : null
            }

            <View style={{ marginTop: showHistory ? moderateScale(35) : 0, }}>
                {showHistory ? (<BaseGradientText content='#热点搜索' colors={['#fc4892', '#fc4892']} fontSize={18} />) : null}
                <View style={{ marginLeft: moderateScale(10) }}>
                    {HotSearched.map((search, index) => {
                        return (
                            <View key={`${index}_parent`} style={{ marginTop: showHistory ? (index == 0 ? 0 : moderateScale(25)) : moderateScale(15), display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                                <TouchableOpacity>
                                    <View key={`${index}_parent_sub`} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                        <View key={`${index}_sub_child`} style={{
                                            width: moderateScale(6), height: moderateScale(6), backgroundColor:
                                                search.HotLevel >= 3 ? "#fb3178" : search.HotLevel >= 2 ? "#fd835c" : "#ffbea9", borderRadius: moderateScale(50)
                                        }}></View>
                                        <Text key={`${index}_text`} style={{ marginLeft: moderateScale(10), fontWeight: '600', fontSize: moderateScale(16) }}>{search.ItemName}</Text>
                                        <Text>
                                            {GenerateFire(search.HotLevel)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                                <View key={`${index}_sub`} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                                    <Text style={{ color: '#aaaaaa', fontSize: moderateScale(14) }}>
                                        {search.HotTrends}
                                    </Text>
                                    <Icon
                                        style={{ width: moderateScale(16), height: moderateScale(16), marginLeft: moderateScale(6) }}
                                        fill={search.Direction == 1 ? '#fb3b7f' : '#b0b0b0'}
                                        name={search.Direction == 1 ? 'arrow-upward-outline' : search.Direction == 0 ? 'minus-outline' : 'arrow-downward-outline'}
                                    />
                                </View>
                            </View>
                        )
                    })}
                </View>
            </View>
        </View>
    )
}

// 0. main component for searched result
const SearchResultComponent = ({ navigation }: SubProps) => {
    const [selectedIndex, setSelectedIndex] = React.useState<number>(0)
    const tabs = ['帖子', '商品', '用户', '标签'];
    return (
        <View style={{ marginTop: moderateScale(10) }}>
            <TabBar
                selectedIndex={selectedIndex}
                onSelect={index => setSelectedIndex(index)}
                indicatorStyle={{ height: 0 }}
                style={{ backgroundColor: '#f6f6f6', marginTop: moderateScale(10) }}
            >
                {tabs.map((title, index) => (
                    <Tab
                        style={{ opacity: 1 }}
                        key={title}
                        title={() => (
                            <Text
                                style={{
                                    fontSize: selectedIndex === index ? moderateScale(20) : moderateScale(16),
                                    fontWeight: selectedIndex === index ? 'bold' : 'normal',
                                    color: selectedIndex == index ? '#F1D35B' : 'black',
                                }}
                            >
                                {title}
                            </Text>
                        )}
                    />
                ))}
            </TabBar>

            {/* details component, re-rendering when tabBar changed */}
            <View>
                {
                    (selectedIndex == 0 ?
                        <SearchPostComponent navigation={navigation} data={typedHostSearchedPosts} /> :
                        selectedIndex == 1 ? <SearchPostComponent navigation={navigation} data={typedHostSearchedItems} /> :
                            selectedIndex == 2 ? <SearchUserComponent />
                                : <SearchHistoryComponent showHistory={false} navigation={navigation} />)
                }
            </View>
        </View>
    )
}

// 1. when client tap the User tab, display the searched users on SearchUserComponent
const SearchUserComponent = () => {
    return (
        <View style={{ marginTop: moderateScale(20), padding: moderateScale(24) }}>
            {
                HotKeywordSearchedUser.map((user, index) => (
                    <View style={{
                        marginTop: index == 0 ? moderateScale(0) : moderateScale(25), display: 'flex', flexDirection: 'row',
                        justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                            <Avatar size='giant' src={user.avatar} />
                            <View style={{ marginLeft: moderateScale(15), justifyContent: 'space-between', display: 'flex' }}>
                                <Text style={{ fontSize: moderateScale(18) }}>
                                    {user.userName}
                                </Text>
                                <Text style={{ marginTop: moderateScale(6), color: '#999999' }}>Posts: {user.posts} | Fans: {user.fans}</Text>
                            </View>
                        </View>
                        <TouchableOpacity disabled={user.isFollow} style={{
                            width: moderateScale(70), height: moderateScale(30), borderRadius: moderateScale(20), borderColor: 'black', backgroundColor: user.isFollow ? '#ddd' : '#F1D35B',
                            borderWidth: user.isFollow ? 0 : 1, alignItems: 'center', justifyContent: 'center'
                        }}>
                            <Text style={{
                                color: user.isFollow ? '#888' : 'black',
                                fontWeight: 'bold',
                                fontSize: moderateScale(14),
                            }}>{user.isFollow ? '已关注' : '关注'}</Text>
                        </TouchableOpacity>

                    </View>
                ))
            }
        </View>
    )
}

type SearchedPostAndItemType = {
    data: ProductDetailProp[],
    navigation: NativeStackNavigationProp<any>
}

// 2. when client tap the Post tab, display the searched posts on SearchPostComponent
//    the SearchPostComponent will handle both Posts and Products result
const SearchPostComponent = ({ data, navigation }: SearchedPostAndItemType) => {
    return (
        <View style={styles.productList}>
            {
                data.map((element: ProductDetailProp) => (
                    <ProductContainer
                        navigation={navigation}
                        key={element.id}
                        {...element}
                    />
                ))
            }
        </View>
    )
}

export default function SearchScreen({ navigation }: Props) {
    const [searchValue, setSearchValue] = React.useState('');
    const [isInputKeyword, setIsInputKeyword] = React.useState<boolean>(false)

    const jumpToSearchDetail = () => {
        setIsInputKeyword(true)
    }

    return (
        <ScreenContainer>
            {/**
             * Base View with padding
             */}
            <ScrollView>
                {/* top search bar */}
                <View style={[styles.topSearchBar, { padding: moderateScale(11) }]}>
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
                            onSubmitEditing={() => jumpToSearchDetail()}
                        />
                    </View>
                    <TouchableOpacity onPress={jumpToSearchDetail}>
                        <Text style={styles.searchButtonText}>
                            搜索
                        </Text>
                    </TouchableOpacity>
                </View>

                {!isInputKeyword ? <SearchHistoryComponent showHistory={true} navigation={navigation} /> : <SearchResultComponent navigation={navigation} />}
            </ScrollView>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    common: {
        padding: moderateScale(11)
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
    },
    productList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    }
})