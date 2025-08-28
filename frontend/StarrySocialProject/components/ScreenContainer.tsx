import React from "react";
import { View, StyleSheet, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
    children: React.ReactNode;
    padding?: number;
    style?: any;
    scroll?: boolean;
    isWhite?: boolean
};


const ScreenContainer: React.FC<Props> = ({ children, padding = 0, style, isWhite }) => {
    const insets = useSafeAreaInsets();

    return (
        <View
            style={[
                {
                    flex: 1,
                    paddingTop: insets.top + padding,
                    paddingBottom: insets.bottom + padding,
                    paddingHorizontal: padding,
                },
                isWhite ? styles.containerWhite : styles.container,
                style,
            ]}
        >
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#f6f6f6',
    },
    containerWhite: {
        backgroundColor: 'white',
    }
});

export default ScreenContainer;

