import ScreenContainer from '../components/ScreenContainer';
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, ListRenderItemInfo, ImageProps } from 'react-native'
import { RootStackParamList } from '../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRoute } from '@react-navigation/native';
import type { ProductDetailProp, Comment } from '../types'
import { moderateScale } from '../utils/scale';
import { Icon, Avatar, Divider, ListItem, List } from '@ui-kitten/components';

type SearchScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Detail'
>;

type InfoItems = {
    info: ProductDetailProp
}

type Props = {
    navigation: SearchScreenNavigationProp
}


const MockComments: Comment[] = [
    {
        avatar: "https://img0.baidu.com/it/u=1096585807,3493972554&fm=253&app=138&f=JPEG?w=500&h=500",
        publisher: "Alan Walker",
        content: "现在我每天上班、健身，偶尔还会想你，你依然是我的动力，只是不再是我的目标。",
        publishTime: "10.13 12:34",
        likes: 432,
        isLike: false
    },
    {
        avatar: "https://q4.itc.cn/q_70/images03/20241013/f4b3e72c1e264d429aaf802f8b2eac96.jpeg",
        publisher: "Andy Walker",
        content: "现在我每天上班、健身，偶尔还会想你，你依然是我的动力，只是不再是我的目标。",
        publishTime: "10.13 12:34",
        likes: 230,
        isLike: true
    }
]


const renderItem = (info: ListRenderItemInfo<Comment>): React.ReactElement => (
    <ListItem
        activeOpacity={1}
        onPress={() => null}
        description={() => (<View style={{
            padding: moderateScale(2), marginLeft: moderateScale(15), display: 'flex',
            flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
        }}>
            <View style={{ width: '85%' }}>
                <Text style={{ fontSize: moderateScale(15), color: "#5f5f5f" }}>{info.item.publisher}</Text>
                <Text style={{ marginTop: moderateScale(8), fontSize: moderateScale(17), lineHeight: moderateScale(20) }}>{info.item.content}</Text>
                <Text style={{ marginTop: moderateScale(8), color: "#5f5f5f", fontSize: moderateScale(12) }}>{info.item.publishTime}</Text>
            </View>
            <View>
                <TouchableOpacity onPress={() => console.log("like pressed")}>
                    <Icon fill={info.item.isLike ? "#ee393a" : "#5f5f5f"} name={info.item.isLike ? "heart" : "heart-outline"} style={[styles.icon]} />
                </TouchableOpacity>
                <Text>{info.item.likes}</Text>
            </View>
        </View>)}
        accessoryLeft={() => <Avatar size='small'
            source={{ uri: info.item.avatar }}
        />}
    />
);

const CommentBody = () => {
    return (
        <>
            <Text style={{ color: "#5f5f5f", marginLeft: moderateScale(11) }}>2123 评论</Text>
            <List
                data={MockComments}
                renderItem={renderItem}
            />
        </>
    )
}

const DetailBody = (data: InfoItems) => {
    return (
        <View>
            <Image style={styles.itemImage} source={{
                uri: data.info.productTitleImage
            }} />
            <View style={{ padding: moderateScale(15) }}>
                <Text style={{ lineHeight: moderateScale(24), fontSize: moderateScale(18) }}>{data.info.description}</Text>
                <Text style={{ color: "#888888", marginTop: moderateScale(15) }} > 昨天 19:34</Text>
                <Divider style={{ marginTop: moderateScale(10), marginBottom: moderateScale(10) }} />
            </View>
            <CommentBody />
        </View >

    )
}

export default function Detail({ navigation }: Props) {

    const route = useRoute();

    const info = (route.params as InfoItems).info

    return (
        <ScreenContainer isWhite={true}>
            <ScrollView style={{ backgroundColor: "white" }}>
                <View style={{ padding: moderateScale(11) }}>
                    <View style={styles.topView}>
                        <View style={styles.topViewLeft}>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <Icon
                                    style={styles.icon}
                                    fill='black'
                                    name='arrow-ios-back-outline'
                                />
                            </TouchableOpacity>
                            <Avatar size='small' source={{
                                uri: info.publisherAvatar ? info.publisherAvatar : 'https://img2.baidu.com/it/u=1137101923,166953968&fm=253&app=138&f=JPEG?w=500&h=500',
                            }} style={{ marginLeft: moderateScale(8) }} />

                            <Text style={{ fontWeight: "500", fontSize: moderateScale(15), marginLeft: moderateScale(10) }}>{info.publisher ? info.publisher : 'LLM'}</Text>
                        </View>

                        <View style={[styles.topViewRight, {
                            marginTop: moderateScale(4)
                        }]}>
                            <TouchableOpacity style={{
                                width: moderateScale(50), height: moderateScale(20), borderRadius: moderateScale(20), borderColor: 'black', backgroundColor: '#F1D35B',
                                borderWidth: 1, alignItems: 'center', justifyContent: 'center'
                            }}>
                                <Text style={{
                                    color: 'black',
                                    fontWeight: 'bold',
                                    fontSize: moderateScale(12),
                                }}>{'关注'}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <Icon
                                    style={{
                                        width: moderateScale(18),
                                        height: moderateScale(18),
                                        color: "#727272",
                                        marginLeft: moderateScale(10)
                                    }}
                                    fill='black'
                                    name='external-link-outline'
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                </View>
                <DetailBody info={info} />
            </ScrollView>
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({
    icon: {
        width: moderateScale(25),
        height: moderateScale(25)
    },
    topView: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    topViewLeft: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    topViewRight: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    itemImage: {
        width: '100%',
        height: moderateScale(350),
        resizeMode: 'stretch'
    },
    commentIcon: {
        width: moderateScale(35),
        height: moderateScale(35)
    }
})