import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { View } from 'react-native';

const CurvedBackground = () => {
    return (
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <Svg
                width="100%"
                height={90}
                viewBox="0 0 400 90"
                preserveAspectRatio="none"
            >
                <Path
                    d="
                        M0,0 
                        L0,40 
                        C100,90 300,90 400,40 
                        L400,0 
                        Z"
                    fill="white"
                />
            </Svg>
        </View>
    );
};

export default CurvedBackground;
