import React from 'react';
import { Icon, Divider, List, ListItem } from '@ui-kitten/components';
import { View, StyleSheet, Text, ImageBackground } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { moderateScale } from '../utils/scale';

interface IListItem {
    title: string;
}


const TradeListItems = [
    '我发布的 2',
    '我卖出的 1',
    '我买到的 2'
]

const GotoIcon = (): React.ReactElement => (
    <Icon style={styles.icon} fill='black' name='chevron-right-outline'></Icon>
);

const TradeListItemsArray = TradeListItems.map(r => { return { title: r } })

const FrequentUseItems = [
    '我的收藏',
    '收货地址',
    '联系客服',
    '意见反馈',
    '关于'
]

const FrequentUseItemsArray = FrequentUseItems.map(r => { return { title: r } })

type ListDividerType = {
    itemArray: IListItem[]
}


const ListDividersShowcase = ({ itemArray }: ListDividerType): React.ReactElement => {
    const renderItem = ({ item, index }: { item: IListItem; index: number }): React.ReactElement => (
        <ListItem
            accessoryRight={GotoIcon}
            children={<View style={{ padding: moderateScale(0), display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Text style={{ fontSize: moderateScale(20), fontWeight: '500' }}>{item.title}</Text>
                <GotoIcon />
            </View>}
        />
    );

    return (
        <List
            style={styles.container}
            data={itemArray}
            ItemSeparatorComponent={Divider}
            renderItem={renderItem}
        />
    );
};

const AvatarEditableContainer = () => {
    return (
        <View style={styles.avatarWrapper}>
            <ImageBackground
                source={{
                    uri: 'https://img2.baidu.com/it/u=1137101923,166953968&fm=253&app=138&f=JPEG?w=500&h=500',
                }}
                resizeMode="cover"
                style={styles.image}>
                <View style={styles.overlay}>
                    <Text style={styles.overlayText}>Edit</Text>
                </View>
            </ImageBackground>
        </View>
    );
};

export default function ProfileScreen() {
    return (
        <ScreenContainer>
            <View style={[styles.common, {
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
            }]}>
                <View style={styles.flexRow}>
                    <AvatarEditableContainer />
                    <Text style={{ fontSize: moderateScale(20), fontWeight: '400', marginLeft: moderateScale(15) }}>我是一只蜗牛</Text>
                </View>
                <Icon
                    style={styles.icon}
                    fill='#4b4b4b'
                    name='settings-2-outline'
                />
            </View>
            <View style={{ marginTop: moderateScale(25), padding: moderateScale(16) }}>
                <Text style={{ color: '#4b4b4b' }}>我的交易</Text>
                <ListDividersShowcase itemArray={TradeListItemsArray} />
            </View>

            <View style={{ marginTop: moderateScale(25), padding: moderateScale(16) }}>
                <Text style={{ color: '#4b4b4b' }}>常用工具</Text>
                <ListDividersShowcase itemArray={FrequentUseItemsArray} />
            </View>

        </ScreenContainer>
    );
}


const styles = StyleSheet.create({
    common: {
        padding: moderateScale(16),
    },
    flexRow: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    },
    image: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    avatarWrapper: {
        width: 65,
        height: 65,
        borderRadius: 60,
        overflow: 'hidden',
    },
    overlay: {
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center',
        paddingVertical: 4,
    },
    overlayText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    icon: {
        width: 25,
        height: 25,
    },
    container: {
        maxHeight: 300,
        marginTop: moderateScale(10),
        borderRadius: moderateScale(12)
    },
})