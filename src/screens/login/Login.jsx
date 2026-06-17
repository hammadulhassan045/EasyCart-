import { View, Image, Text, TextInput, TouchableOpacity } from "react-native";
import React from 'react'
import styles from "./Login.styles";
import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native'


export default function Login() {
    const navigation = useNavigation();
    return (
        <View style={styles.background}>
            <View style = {styles.card}>
                <Image source={require('../../../assets/1.png')}
                    style={styles.img} />
                <View style={styles.form}>
                    <Text style={styles.text}>Log In</Text>

                    <TextInput style={styles.input}
                        placeholder='Enter your email'
                    ></TextInput>

                    <TextInput style={styles.input}
                        placeholder='Password'
                        secureTextEntry={true}
                    ></TextInput>

                    <TouchableOpacity
                        style={styles.btn2}
                        onPress={() => navigation.navigate('Welcome')}
                    >
                        <Text style={styles.btn1}>Log In</Text>
                    </TouchableOpacity>
                    <View style={{
                        flexDirection: 'row',
                        marginTop: 15,
                    }}>

                        <Text>Did not have account? </Text>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Register')}
                        >
                            <Text style={styles.login}>SignUp Here</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}
