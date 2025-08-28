import type { ProductDetailProp } from '../types'
import { View, Dimensions, Image, Text, TouchableOpacity } from 'react-native'
import { moderateScale } from '../utils/scale'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'


const jumpToDetail = (item: ProductDetailProp, navigation: NativeStackNavigationProp<any>) => {
    navigation.navigate('Detail', {
        info: item
    })
}


const ProductContainer = ({ style, navigation, ...prop }: ProductDetailProp & { style?: any, navigation: NativeStackNavigationProp<any> }) => {
    // only for mock, use static internet location in production
    return (
        <TouchableOpacity onPress={() => jumpToDetail(prop, navigation)}>
            <View style={{
                width: Dimensions.get('window').width / 2 - (style ? style.minus : 5), marginBottom: 0, padding: 2,
                margin: 0, backgroundColor: "#fff",
                borderTopLeftRadius: moderateScale(10), borderTopRightRadius: moderateScale(10),
                marginTop: moderateScale(10)
            }}>
                <Image style={{
                    height: Dimensions.get('window').width / 2 - (style ? style.minus : 10),
                    width: Dimensions.get('window').width / 2 - (style ? style.minus : 10), resizeMode: 'stretch',
                    borderTopLeftRadius: moderateScale(8), borderTopRightRadius: moderateScale(8)
                }} source={{ uri: prop.productTitleImage }} />
                <View style={{ padding: moderateScale(6) }}>
                    <Text style={{ fontWeight: '400', marginTop: moderateScale(8), fontSize: moderateScale(20) }}>{prop.title}</Text>
                    <Text style={{ fontWeight: '400', color: '#c8c6c6', marginTop: moderateScale(8) }}>{prop.subtitle}</Text>
                    {prop.price && prop.discount ? <View style={{ marginTop: moderateScale(10), display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ fontSize: moderateScale(18) }}>￥{(prop.price * prop.discount).toFixed(2)}</Text>
                        <Text style={{ fontSize: moderateScale(16), color: "#c8c6c6", marginLeft: moderateScale(10), textDecorationLine: 'line-through' }}>￥{(prop.price).toFixed(2)}</Text>
                    </View> : null}
                </View>
            </View>
        </TouchableOpacity>)
}

export default ProductContainer