import React from "react";
import { View, StyleSheet, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
    children: React.ReactNode;
    padding?: number;
    style?: any;
    scroll?: boolean;
};


const ScreenContainer: React.FC<Props> = ({ children, padding = 16, style }) => {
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
                style,
                styles.container,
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
});

export default ScreenContainer;

