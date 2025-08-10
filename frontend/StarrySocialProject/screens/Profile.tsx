import React from 'react';
import { Layout, Text, Button } from '@ui-kitten/components';
import  ScreenContainer  from '../components/ScreenContainer';

export default function ProfileScreen() {
    return (
        <ScreenContainer>
            <Layout>
                <Text category='h1'>个人主页</Text>
                <Button style={{ marginTop: 20 }}>点击我</Button>
            </Layout>
        </ScreenContainer>
    );
}