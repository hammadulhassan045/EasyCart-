import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from './Home.styles'
import { useNavigation } from '@react-navigation/native'
import { ScrollView } from 'react-native';

export default function Home() {

    const navigation = useNavigation();

    return (
        <ScrollView>

            <View >

                <View style={styles.top}>

                    <Text style={styles.text}>EasyCart</Text>
                    <View style={styles.container}>
                        <TouchableOpacity
                            style={styles.btn}
                            onPress={() => navigation.navigate('Login')}
                        >
                            <Text style={styles.btn1}>Login</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.btn}
                            onPress={() => navigation.navigate('Register')}
                        >
                            <Text style={styles.btn1}>Get Started</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.main}>
                    <Text style={styles.intro}>
                        Welcome to EasyCart
                    </Text>
                    <Text style={styles.introtext}>Your one-stop destination for easy shopping, trusted services, and quality products.</Text>
                    <Text style={styles.introtext}>Everything you need, just a click away.</Text>
                    <TouchableOpacity
                        style={styles.btn2}
                        onPress={() => navigation.navigate('Register')}
                    >
                        <Text style={styles.btn1}>Get Started</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.about}>
                    <Text style={styles.end}>
                        About Us
                    </Text>
                    <Text style={styles.endtext}>
                        Welcome to our platform, where technology meets simplicity. We are focused on building smart digital solutions that help users save time and work more efficiently. Our mission is to create seamless and intuitive experiences that solve real-world problems using modern technology.
                    </Text>
                </View>

            </View>
        </ScrollView>
    )
}