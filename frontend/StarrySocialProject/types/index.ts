import { ImageSourcePropType, ImageStyle } from 'react-native';

export const levelImages: Record<number, ImageSourcePropType> = {
    1: require('../assets/mock_user_stuff/silver_member.png'),
    2: require('../assets/mock_user_stuff/golden_member.png'),
};

export type UserLevelImage = {
    level: number | 1
    style?: ImageStyle
}

export type IconProps = {
    name: string,
    color?: string | "#404040",
}

export type ProductDetailProp = {
    id: string,
    title: string,
    price?: number | undefined,
    discount?: number | undefined,
    subtitle: string,
    productTitleImage: string,
    productImages?: string[] | undefined,
    type?: number | undefined,
    publisher?: string | undefined,
    publisherAvatar?: string | undefined,
    description?: string | undefined
}

export type RootStackParamList = {
    MainTabs: undefined;
    Search: undefined;
    Detail: undefined;
    AddressPickup: undefined
};

export type GradientTextProp = {
    content: string,
    colors: string[],
    fontSize: number
}

export type Comment = {
    avatar: string,
    publisher: string,
    content: string,
    publishTime: string,
    likes: number,
    isLike: boolean
}