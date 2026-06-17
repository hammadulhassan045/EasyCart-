import { View, Image, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import styles from '../register/Register.styles'
import { TextInput } from 'react-native'
import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native'

export default function Register() {
    const navigation = useNavigation();
    return (
        <View style={styles.background}>
            <View style={styles.card}>
                <Image source={require('../../../assets/1.png')}
                    style={styles.img}></Image>

                <View style={styles.form}>
                    <Text style={styles.text}>Sign Up </Text>

                    <TextInput style={styles.input}

                        placeholder='Enter your name'
                    ></TextInput>

                    <TextInput style={styles.input}
                        placeholder='Enter your email'
                    ></TextInput>

                    <TextInput style={styles.input}
                        placeholder='Password'
                        secureTextEntry={true}
                    ></TextInput>

                    <TextInput style={styles.input}
                        placeholder='Confirm Password'
                        secureTextEntry={true}
                    ></TextInput>
                    <TouchableOpacity
                        style={styles.btn2}
                        onPress={() => navigation.navigate('Welcome')}
                    >
                        
                        <Text style={styles.btn1}>Sign Up</Text>

                    </TouchableOpacity>
                    <View style={{
                        flexDirection: 'row',
                        marginTop: 15,
                    }}>

                        <Text>Already have account? </Text>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Login')}>

                            <Text style={styles.login}>Login Here</Text>
                        </TouchableOpacity>
                    </View>

                </View>
            </View>
        </View>
    )
}