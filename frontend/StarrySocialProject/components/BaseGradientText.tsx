import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import { moderateScale } from '../utils/scale';
import type { GradientTextProp } from '../types';

export default function BaseGradientText(props: GradientTextProp) {
    return (
        <View style={styles.container}>
            <MaskedView
                style={{ height: moderateScale(40), minWidth: moderateScale(100) }}
                maskElement={
                    <View style={styles.centered}>
                        <Text
                            style={[
                                styles.text,
                                { fontSize: moderateScale(props.fontSize) || moderateScale(18) },
                            ]}
                        >
                            {props.content}
                        </Text>
                    </View>
                }
            >
                <LinearGradient
                    colors={props.colors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradient}
                />
            </MaskedView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignSelf: 'flex-start',
    },
    centered: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    text: {
        fontWeight: 'bold',
        color: 'black',
        textAlign: 'center',
        fontSize: moderateScale(18),
    },
    gradient: {
        flex: 1,
    },
});