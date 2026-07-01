import { View, Image, Text, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import styles from '../register/Register.styles'
import { TextInput } from 'react-native'
import { Button } from '@react-navigation/elements';
import { useNavigation } from '@react-navigation/native'

export default function Register() {
    const [name, setname] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [cpassword, setcpassword] = useState("");
    const [errors, seterror] = useState("");

    

    const handleSignUp = () => {
        let errors = {};

        if (email.trim() === "") {
            errors.email = "Email is required";
        }
        else if (!email.includes('@')) {
            errors.email = "Please Put valid Email";
        }
        if (password.trim() === "") {
            errors.password = "password is required";
        }
        else if (password.length < 9) {
            errors.password = "Password must be more than 9 digits";
        }
        else if (!(password.trim() === cpassword.trim())) {
            errors.cpassword = "Password and confirm password must match"

        }


        seterror(errors);

        if (Object.keys(errors).length === 0) {
            Alert.alert("Congrats You Sucessfully Sign Up");
            navigation.navigate('Welcome')
        }




    }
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
                        value={name}
                        onChangeText={setname}
                    ></TextInput>

                    {errors.name &&
                        <Text style={{ color: "red" }}>{errors.name}</Text>
                    }

                    <TextInput style={styles.input}
                        placeholder='Enter your email'
                        value={email}
                        onChangeText={setemail}
                    ></TextInput>
                    {errors.email &&
                        <Text style={{ color: "red" }}>{errors.email}</Text>
                    }

                    <TextInput style={styles.input}
                        placeholder='Password'
                        secureTextEntry={true}
                        value={password}
                        onChangeText={setpassword}
                    ></TextInput>
                    {errors.password &&
                        <Text style={{ color: "red" }}>{errors.password}</Text>
                    }

                    <TextInput style={styles.input}
                        placeholder='Confirm Password'
                        secureTextEntry={true}
                        value={cpassword}
                        onChangeText={setcpassword}
                    ></TextInput>
                    {errors.cpassword &&
                        <Text style={{ color: "red" }}>{errors.cpassword}</Text>
                    }
                    <TouchableOpacity
                        style={styles.btn2}
                        onPress={handleSignUp}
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

// assignment of lecture 12 : 

// make a universal button to be used in multiple screens and on press should show different colored confetti