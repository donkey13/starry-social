import React from 'react';
import { Layout, Text, Button } from '@ui-kitten/components';

export default function HomeScreen() {
    return (
        <Layout style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text category='h1'>个人主页</Text>
            <Button style={{ marginTop: 20 }}>点击我</Button>
        </Layout>
    );
}