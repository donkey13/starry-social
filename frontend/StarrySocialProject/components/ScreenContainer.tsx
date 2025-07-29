import React from "react";
import { View, StyleSheet, ViewProps } from 'react-native';

export const ScreenContainer = ({ children, style }: ViewProps) => (
    <View style={[styles.container, style]}>{children}</View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f6f6f6',
    },
});